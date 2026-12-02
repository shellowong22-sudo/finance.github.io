"""Build the course word bank from ECDICT's MIT-licensed CSV.

Use ecdict.csv at 39cfb9672c0906b63569e0453c2e6abfb9ab182a.
Run with Python 3 and opencc-python-reimplemented==0.1.7:
    python tools/build-course-lexicon.py path/to/ecdict.csv
"""

import argparse
import csv
import json
import re
from pathlib import Path

from opencc import OpenCC


COUNT = 10_000
SOURCE = "39cfb9672c0906b63569e0453c2e6abfb9ab182a"
LETTERS = re.compile(r"^[a-z]+$")
HAN = re.compile(r"[\u3400-\u9fff]")
PART_OF_SPEECH = re.compile(
    r"^(?:n|a|adj|adv|ab|v|vi|vt|prep|conj|interj|int|pron|num|art|aux|det|modal|pl)\."
)

# Shared spellings usually point to the British form. Keep licence/license
# and practice/practise because British usage distinguishes them by function.
SPELLINGS = {
    "airplane": "aeroplane", "aluminum": "aluminium", "analyze": "analyse",
    "apologize": "apologise", "armor": "armour", "behavior": "behaviour",
    "canceled": "cancelled",
    "catalog": "catalogue", "center": "centre", "checkbook": "chequebook",
    "color": "colour", "defense": "defence", "dialing": "dialling",
    "endeavor": "endeavour", "enrollment": "enrolment",
    "favor": "favour", "favorite": "favourite", "flavor": "flavour",
    "fulfill": "fulfil", "fulfillment": "fulfilment", "gray": "grey",
    "harbor": "harbour", "honor": "honour", "jewelry": "jewellery",
    "labeled": "labelled", "labor": "labour", "luster": "lustre",
    "maneuver": "manoeuvre", "modeling": "modelling",
    "neighbor": "neighbour", "neighborhood": "neighbourhood",
    "odor": "odour", "offense": "offence", "organization": "organisation",
    "organize": "organise", "paralyze": "paralyse", "plow": "plough",
    "pediatric": "paediatric", "programing": "programming",
    "recognize": "recognise",
    "rumor": "rumour", "savior": "saviour", "skeptical": "sceptical",
    "skepticism": "scepticism", "splendor": "splendour",
    "theater": "theatre", "toward": "towards",
    "traveling": "travelling", "traveler": "traveller", "vapor": "vapour",
}
HOMOGRAPHS = {"bound", "fell", "found", "left", "saw", "wound"}
EXCLUDED = {
    "allah", "christ", "constructor", "fucker", "fucking", "goddamn", "motherfucker",
    "negro", "nigga", "nigger", "slut", "traveling", "travelling", "whore",
}

# Correct or clarify high-use meanings before converting the source to
# Traditional Chinese. The priority terms keep relevant finance distinct.
OVERRIDES = {
    "a": "art. 一个；一位（用于不特指的单数可数名词）",
    "account": "n. 户口；账户；描述；账目 / v. 解释；占（与 for 搭配）",
    "affordable": "adj. 负担得起的；价格合理的",
    "amortisation": "n. 摊销；分期偿还",
    "an": "art. 一个；一位（用于以元音开头的单数可数名词前）",
    "underwriting": "n. 承保；证券承销",
    "underwrite": "v. 承保；承销；为资金提供保证",
    "capitalisation": "n. 市值；资本化；使用大写字母",
    "claim": "v. 声称；提出索偿 / n. 主张；索偿",
    "can": "modal. 能；可以 / n. 罐；罐头 / v. 把食品装罐",
    "counterparty": "n. 金融交易或协议的对手方",
    "fiduciary": "adj. 信义义务相关的 / n. 负有信义义务的人",
    "float": "v. 漂浮；提议；使公司上市 / n. 浮动资金；可流通股",
    "for": "prep. 为；给；为了；持续一段时间 / conj. 因为（较正式）",
    "he": "pron. 他；雄性动物可用 he",
    "in": "prep. 在；在……范围内；在……期间 / adv. 在里面；进入",
    "on": "prep. 在……上；在某天；关于 / adv. 继续；处于工作状态",
    "that": "det. 那；那个 / conj. 引出内容从句 / pron. 那个；那件事",
    "liquidity": "n. 流动性；变现能力",
    "obligor": "n. 承担付款或履约义务的一方",
    "prepayment": "n. 预付；提前还款",
    "reconciliation": "n. 对账；调节差异；和解",
    "receivable": "adj. 应收的 / n. 应收款项",
    "repurchase": "v. 回购 / n. 回购",
    "rollover": "n. 展期；将到期的款项续作；翻滚",
    "securitisation": "n. 证券化；把金融资产组合转化为可发行证券",
    "the": "art. 定冠词，指双方能辨认的人或事物",
    "with": "prep. 和……一起；用；带有；具有",
    "underperform": "v. 表现低于预期；跑输基准",
    "I": "pron. 我（主语）",
}
FINANCE = {
    "accrual", "amortisation", "annuity", "arrears", "beneficiary",
    "brokerage", "capitalisation", "collateral", "counterparty",
    "coupon", "custodian", "delinquency", "derivative", "disbursement",
    "dividend", "divestment", "escrow", "fiduciary", "foreclosure",
    "guarantor", "impairment", "indemnity", "insolvency", "issuer",
    "leverage", "liquidity", "maturity", "obligor", "outperform",
    "prepayment", "prospectus", "receivable", "reconciliation",
    "redemption", "repurchase", "rollover", "securitisation",
    "slippage", "solvency", "underperform", "underwrite", "underwriter",
    "underwriting", "valuation", "volatility",
}


def ordinary_meanings(raw):
    lines = raw.replace("\\n", "\n").splitlines()
    plain = []
    for line in lines:
        line = line.strip()
        if not HAN.search(line) or line.startswith(("[", "【", "参见", "见[")):
            continue
        if not PART_OF_SPEECH.match(line) or re.search(
            r"的(?:过去式|过去分词|现在分词|复数|比较级|最高级|第三人称)"
            r"|(?:男子名|女子名|男性名|女性名|[（(\[]人名|英格兰城市|美国城市|苏格兰城市|[（(\[]地名)", line
        ):
            continue
        senses = re.split(r"[,，;；]\s*", line)
        plain.append("；".join(senses[:4]).strip("；"))
    return " / ".join(plain[:3])


def word_rank(row):
    bnc, frq = (int(row[field] or 0) for field in ("bnc", "frq"))
    if bnc and frq:
        # More frequent in both corpora beats a one-corpus spike at similar rank.
        low, high = sorted((bnc, frq))
        return (3 * low + high) / 4
    return 1.2 * (bnc or frq) if bnc or frq else float("inf")


def pronunciation(raw):
    raw = raw.strip().replace("ә", "ə").replace(":", "ː")
    # Some older entries contain multiple pronunciations or ASCII placeholders.
    if not re.fullmatch(r"[a-zɐ-ʯæþðŋˈˌːɡ\-.' ,]+", raw, re.IGNORECASE):
        return ""
    return raw.replace("'", "ˈ").replace(",", "ˌ").replace(".", "ˌ")


def select_rows(source):
    candidates = {}
    aliases = {}
    with source.open(encoding="utf-8-sig", newline="") as file:
        for row in csv.DictReader(file):
            word = row["word"].strip()
            if not LETTERS.fullmatch(word) or (len(word) == 1 and word != "a"):
                continue
            if word in EXCLUDED:
                continue
            root = next((part[2:] for part in row["exchange"].split("/") if part.startswith("0:")), "")
            if root and root != word and word not in HOMOGRAPHS and word not in FINANCE:
                continue
            rank = word_rank(row)
            definition = OVERRIDES.get(word) or ordinary_meanings(row["translation"])
            if not definition or (rank == float("inf") and word not in FINANCE):
                continue
            candidates[word] = (rank, definition, row["phonetic"])

    for word, british in SPELLINGS.items():
        if word == british or word not in candidates or british not in candidates:
            continue
        rank, zh, ipa = candidates[british]
        candidates[british] = (min(rank, candidates[word][0]), zh, ipa)
        del candidates[word]
        aliases[british] = word

    candidates["I"] = (10, OVERRIDES["I"], "aɪ")
    for word in FINANCE - candidates.keys():
        if word in OVERRIDES:
            candidates[word] = (15_000, OVERRIDES[word], "")
    if FINANCE - candidates.keys():
        raise ValueError(f"Missing finance terms: {sorted(FINANCE - candidates.keys())}")
    ordered = sorted(candidates, key=lambda word: (candidates[word][0], word.casefold()))
    required = FINANCE | {"I", "a", "an", "the"}
    selected = set(ordered[: COUNT - len(required)]) | required
    for word in ordered:
        if len(selected) == COUNT:
            break
        selected.add(word)
    if len(selected) != COUNT:
        raise ValueError(f"Expected {COUNT} headwords, found {len(selected)}")

    for word in ordered:
        if word in selected:
            _, zh, ipa = candidates[word]
            yield word, zh, pronunciation(ipa), aliases.get(word)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    args = parser.parse_args()
    target = Path(__file__).resolve().parents[1] / "e90-k9udgvwtys/course/lexicon-data.js"
    rows = list(select_rows(args.source))
    convert = OpenCC("s2hk").convert
    han = set(HAN.findall("".join(zh for _, zh, _, _ in rows)))
    search_chars = {char: convert(char) for char in sorted(han) if convert(char) != char}
    with target.open("w", encoding="utf-8", newline="\n") as file:
        file.write(f"// ECDICT {SOURCE} · MIT · see lexicon-LICENSE.txt\n")
        file.write("const COURSE_LEXICON_DATA = [\n")
        for index, (word, zh, ipa, alias) in enumerate(rows):
            record = [word, convert(zh), ipa]
            if alias:
                record.append(alias)
            line = json.dumps(record, ensure_ascii=False, separators=(",", ":"))
            file.write("  " + line + ("," if index + 1 < len(rows) else "") + "\n")
        file.write("];\n")
        chars = json.dumps(search_chars, ensure_ascii=False, separators=(",", ":"))
        file.write(f"const COURSE_LEXICON_SEARCH_CHARS = {chars};\n")
    print(f"Wrote {len(rows):,} headwords to {target.name}")


if __name__ == "__main__":
    main()
