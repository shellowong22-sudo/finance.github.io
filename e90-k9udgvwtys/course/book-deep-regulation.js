// Deep chapter: Regulation, Compliance and Ethics in Hong Kong (replaces the short version of chapter c22).
// Aligned with HKSI LE Paper 1: regulators, licensing, fit and proper, Code of Conduct, client assets, market misconduct, disclosure of interests, AML/CFT, ethics.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  FIG['d22-map'] = { t: 'Who regulates what in Hong Kong',
    cap: 'Hong Kong uses an institution-based system with several regulators. A bank selling securities is supervised by the HKMA for that business but registered with the SFC as a “registered institution”.',
    r: function () { return vzTable({ head: ['Regulator', 'Main law', 'Regulates'], rows: [
      ['Securities and Futures Commission (SFC)', 'Securities and Futures Ordinance (Cap. 571)', 'licensed corporations, markets, listed company conduct, funds, virtual-asset platforms'],
      ['Hong Kong Monetary Authority (HKMA)', 'Banking Ordinance; Exchange Fund Ordinance', 'banks, stored value facilities, the HKD peg, payment systems'],
      ['Insurance Authority (IA)', 'Insurance Ordinance', 'insurers and insurance intermediaries'],
      ['Mandatory Provident Fund Schemes Authority (MPFA)', 'MPF Schemes Ordinance', 'MPF trustees and intermediaries'],
      ['Accounting and Financial Reporting Council (AFRC)', 'AFRC Ordinance', 'accountants and auditors of listed entities'],
      ['HKEX (Stock Exchange of Hong Kong)', 'Listing Rules, under SFC oversight', 'listings, issuers\' continuing obligations, trading rules'] ] }); } };

  FIG['d22-types'] = { t: 'SFC regulated activities',
    cap: 'Anyone carrying on a regulated activity as a business in Hong Kong must be licensed or registered for it. The most common for new joiners are Types 1, 4 and 9.',
    r: function () { return vzTable({ head: ['Type', 'Regulated activity', 'Typical role'], rows: [
      ['1', 'Dealing in securities', 'broker, equity sales, private banker'],
      ['2', 'Dealing in futures contracts', 'futures broker'],
      ['3', 'Leveraged foreign exchange trading', 'retail FX margin dealer'],
      ['4', 'Advising on securities', 'research analyst, investment adviser'],
      ['5', 'Advising on futures contracts', 'derivatives adviser'],
      ['6', 'Advising on corporate finance', 'IPO sponsor, M&A adviser'],
      ['7', 'Providing automated trading services', 'electronic trading venues'],
      ['8', 'Securities margin financing', 'margin lending'],
      ['9', 'Asset management', 'fund manager, discretionary mandates'],
      ['10', 'Providing credit rating services', 'rating agency analyst'],
      ['13', 'Depositary services for public funds', 'fund depositary'] ] }); } };

  FIG['d22-misconduct'] = { t: 'The six types of market misconduct',
    cap: 'Under the SFO each can be pursued civilly before the Market Misconduct Tribunal or criminally in court. Criminal penalties reach 10 years\' imprisonment and a HK$10 million fine.',
    r: function () { return vzTable({ head: ['Misconduct', 'Example'], rows: [
      ['Insider dealing', 'buying shares after learning of an unannounced takeover'],
      ['False trading', 'wash trades that create a false appearance of active trading'],
      ['Price rigging', 'matched orders to move the closing price'],
      ['Disclosure of information about prohibited transactions', 'spreading word that a stock is being manipulated, to profit'],
      ['Disclosure of false or misleading information', 'a fake “takeover” rumour posted online'],
      ['Stock market manipulation', 'a series of trades to push up a price and induce others to buy'] ] }); } };

  FIG['d22-cdd'] = { t: 'Customer due diligence to suspicious transaction report',
    cap: 'Under the Anti-Money Laundering and Counter-Terrorist Financing Ordinance (AMLO) and the regulators\' guidelines. Records must normally be kept for at least five years.',
    r: function () { return vzSteps({ steps: [['Identify and verify', 'customer, beneficial owners (generally over 25%), purpose of the account'], ['Assess risk', 'country, product, channel, PEP status; simplified or enhanced due diligence'], ['Enhanced due diligence', 'source of wealth and funds; senior management approval for PEPs'], ['Ongoing monitoring', 'transactions consistent with the profile; periodic review'], ['Suspicion', 'report internally to the MLRO without delay; never tip off the customer'], ['STR to JFIU', 'the MLRO files a suspicious transaction report; follow JFIU guidance on the account']] }); } };

  FIG['d22-sdi'] = { t: 'Disclosure of interests: when to file',
    cap: 'Part XV of the SFO. Substantial shareholders of a Hong Kong-listed company must notify the company and HKEX within three business days when they cross a threshold. Directors and chief executives must disclose all their interests.',
    r: function () { return vzLine({ x: [0, 1, 2, 3, 4, 5], xticks: [0, 1, 2, 3, 4, 5], xfmt: function (i) { return ['Start', 'Buy', 'Buy', 'Buy', 'Sell', 'Sell'][i]; }, xlab: 'Trades by one investor', ylab: 'Holding (%)', ymin: 3, ymax: 7, yfmt: function (v) { return v + '%'; }, hfmt: function (v) { return v.toFixed(1) + '%'; }, hx: function (i) { return 'Step ' + i; },
      series: [{ n: 'Holding', c: 1, v: [4.8, 5.3, 5.8, 6.1, 5.6, 4.9] }], hlines: [{ y: 5, t: '5% threshold', c: 4, left: true, below: true }, { y: 6, t: '6%', c: 5, left: true }],
      marks: [{ x: 1, y: 5.3, t: 'file: crossed 5%', c: 4, dy: -10 }, { x: 3, y: 6.1, t: 'file: crossed 6%', c: 4, dy: -10 }, { x: 4, y: 5.6, t: 'file: back below 6%', c: 4, dy: 18 }, { x: 5, y: 4.9, t: 'file: below 5%', c: 4, dy: 18 }] }); } };

  FIG['d22-safety'] = { t: 'Investor and depositor safety nets',
    cap: 'What protects clients if a firm fails. These schemes cover default, not investment losses.',
    r: function () { return vzTable({ head: ['Scheme', 'Covers', 'Limit'], rows: [
      ['Deposit Protection Scheme', 'eligible deposits at a failed bank', 'HK$800,000 per depositor per bank'],
      ['Investor Compensation Fund', 'losses from default of an intermediary in exchange-traded products', 'HK$500,000 per claimant per default'],
      ['Client asset rules', 'client money and securities held by licensed corporations', 'segregation; client money paid into trust accounts within one business day'],
      ['Financial Dispute Resolution Centre', 'monetary disputes with financial institutions', 'mediation and arbitration up to set claim limits'] ] }); } };

  var DEEP = {
    t: 'Regulation, Compliance and Ethics in Hong Kong', zh: '香港金融監管、合規與操守', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 1'], roles: ['Risk', 'Operations', 'Banking & wealth', 'Markets', 'IB & corporate finance'],
    sum: '深度版（對應 HKSI 卷一）：香港監管架構（證監會、金管局、保監局、積金局、會財局、港交所），《證券及期貨條例》受規管活動同發牌（負責人員、持牌代表、勝任要求、持續培訓），適當人選準則，《操守準則》同適合性、客戶資產規則，六類市場失當行為，披露權益（5%、三個營業日）同收購守則（30%），打擊洗錢（客戶盡職審查、政治人物、可疑交易報告、通風報訊），職業道德同紀律處分，再加工作場景同考試重點。',
    s: [
      ['h', 'Why regulation matters for every job'],
      ['p', 'Hong Kong\'s position as an international financial centre depends on confidence that its markets are fair, its intermediaries honest and its clients protected. Regulation is therefore not only the compliance department\'s job: a salesperson who misdescribes a product, a trader who passes on a rumour, or an operations clerk who skips a check can each expose the firm and themselves to fines, bans or criminal charges. HKSI Paper 1, Fundamentals of Securities and Futures Regulation, is required for most licensed roles, and this chapter covers its core.'],
      ['f', 'd22-map'],
      ['f', 'regulators'],
      ['p', 'The SFC is an independent statutory body that administers the Securities and Futures Ordinance. Its objectives include maintaining fair, efficient and transparent markets, protecting investors, minimising crime and misconduct, and reducing systemic risk. HKEX operates the stock and futures exchanges and their clearing houses; it is the frontline regulator of listed companies under the Listing Rules, while the SFC supervises HKEX itself and can act directly against listed companies and their directors.'],
      ['h', 'Licensing: regulated activities and people'],
      ['p', 'Any business that carries on a regulated activity in Hong Kong, or actively markets such services to the Hong Kong public, must be licensed by the SFC, or, if it is a bank, registered as a registered institution. Individuals who perform the activity for the firm must also be licensed as licensed representatives, or for banks entered on the HKMA register as relevant individuals. Carrying on a regulated activity without a licence is a criminal offence.'],
      ['f', 'd22-types'],
      ['p', 'Each licensed corporation must have at least two responsible officers (ROs) for each regulated activity, at least one of whom is an executive director, and at least one RO must be available at all times to supervise the business. Senior management also includes managers-in-charge of core functions such as overall management oversight, key business lines, operational control and review, risk management, finance, information technology, compliance and anti-money laundering. They are accountable for failures in their areas.'],
      ['h', 'Fit and proper: the test that never ends'],
      ['p', 'To be licensed, and to stay licensed, a firm and each individual must be fit and proper. The SFC considers financial status and solvency; education, qualifications and experience; ability to perform the regulated activity competently, honestly and fairly; and reputation, character, reliability and financial integrity. A past conviction for dishonesty, a bankruptcy or a history of disciplinary action can all lead to a refusal. Individuals must meet competence requirements, typically by passing the relevant HKSI Licensing Examination papers, and complete continuous professional training (CPT) every year: at least 10 hours for licensed representatives and 12 for responsible officers, including training on ethics or compliance.'],
      ['b', 'Notification duties', 'Licensed persons must notify the SFC of certain changes within set periods, for example changes in personal particulars, in directors or substantial shareholders of the firm, or if they become subject to criminal or disciplinary proceedings. Forgetting to notify is a common, avoidable breach.'],
      ['h', 'The Code of Conduct and suitability'],
      ['p', 'The SFC\'s Code of Conduct sets out general principles: honesty and fairness, diligence, capabilities, information about clients, information for clients, avoidance of conflicts of interest and compliance with regulatory requirements. Breaching the Code is not itself a criminal offence, but it reflects on fitness and properness and can lead to disciplinary action.'],
      ['p', 'Suitability is the most important obligation for anyone who sells or recommends investments. When a licensed person makes a solicitation or recommendation, it must be reasonably suitable for the client, taking into account the client\'s financial situation, investment experience and objectives. For complex products, the firm must also ensure the transaction is suitable even without a recommendation, and must provide sufficient information on key features and risks, and warning statements. Firms must have a written client agreement containing the suitability clause, and must keep records of the rationale for each recommendation.'],
      ['f', 'suitability'],
      ['w', 'A suitability check', ['A 58-year-old client, risk profile 2 out of 5 (conservative), with HK$3 million of assets, asks about a high-yield bond fund rated risk 4 that she saw in an advertisement.', 'Mismatch: the product risk (4) is above the client risk profile (2), and it would be a sizeable part of her assets.', 'If she still wants it, the RM must explain the mismatch and the risks clearly, check her understanding, consider concentration, and document her decision and the discussion; many firms will not proceed at all for a vulnerable client.', 'If the RM recommends it to her, the recommendation must be suitable: a large mismatch is very hard to justify.'], 'Regulators judge suitability on the facts and the records. “The client insisted” protects the firm only when the client was properly informed, the decision was hers, and it was documented.'],
      ['f', 'kyc'],
      ['h', 'Client assets'],
      ['p', 'Client money and securities must be protected if a firm fails. Under the Securities and Futures (Client Money) Rules, a licensed corporation must pay client money into a segregated trust account, generally within one business day, and may pay it out only for permitted purposes. Under the Client Securities Rules, client securities must be kept in segregated accounts and may not be lent or used as collateral without the client\'s written standing authority. Firms must send contract notes after each trade and regular statements of account. Operations staff who handle reconciliations are a key part of this protection.'],
      ['f', 'd22-safety'],
      ['h', 'Market misconduct'],
      ['p', 'The SFO defines six types of market misconduct and provides two routes against them: civil proceedings before the Market Misconduct Tribunal, which can order disgorgement of profits and disqualification, and criminal prosecution, with penalties of up to 10 years\' imprisonment and a fine of HK$10 million. Insider dealing is the best known. A person connected with a listed company who has inside information, specific information not generally known that would be likely to materially affect the price, must not deal in the securities or tip off others who then deal.'],
      ['f', 'd22-misconduct'],
      ['w', 'Is this insider dealing?', ['An analyst at an investment bank works on a confidential takeover of ABC Holdings at a 40% premium.', 'At dinner she mentions to her brother that “ABC will be a good buy this month”.', 'Her brother buys ABC shares the next day; the offer is announced a week later and the price jumps.', 'She is connected with ABC through her bank\'s role; the information is specific, not generally known and price-sensitive; she disclosed it knowing or with reason to believe he would deal.'], 'Both the analyst (for tipping) and her brother (for dealing, if he knew the information came from a connected person) may be liable. Firms prevent this with information barriers, watch lists and restricted lists, and by monitoring staff personal account dealing.'],
      ['f', 'misconduct'],
      ['p', 'Listed companies themselves must disclose inside information to the public as soon as reasonably practicable after it comes to their knowledge, under Part XIVA of the SFO. Directors and officers can be personally liable if the company fails to do so. The safe harbours are narrow, for example while a confidential negotiation is still incomplete and confidentiality is preserved.'],
      ['h', 'Disclosure of interests and takeovers'],
      ['p', 'Part XV of the SFO makes ownership of listed companies transparent. A person who becomes interested in 5% or more of the voting shares of a listed company is a substantial shareholder and must notify the company and the Stock Exchange within three business days. Further notifications are required when the holding crosses a whole percentage level, up or down, or when the nature of the interest changes. Directors and chief executives must disclose all interests and short positions, however small.'],
      ['m', 'Substantial shareholder: interest ≥ 5% of voting shares → notify within 3 business days; notify again on crossing each whole percentage point', 'Interests of a spouse, children under 18 and controlled corporations are counted as your own. Short positions above 1% are also disclosed.'],
      ['f', 'd22-sdi'],
      ['p', 'The Codes on Takeovers and Mergers and Share Buy-backs, administered by the SFC\'s Takeovers Executive, ensure that shareholders are treated fairly in a change of control. A person who, alone or acting in concert, acquires 30% or more of the voting rights must normally make a general offer to all shareholders. Someone who already holds between 30% and 50% must make an offer if they acquire more than 2% in any 12-month period, the creeper rule.'],
      ['h', 'Anti-money laundering and counter-terrorist financing'],
      ['p', 'Money laundering turns the proceeds of crime into apparently legitimate funds through placement, layering and integration. Financial institutions are the main line of defence. Under the AMLO and the SFC and HKMA guidelines, firms must carry out customer due diligence, identify beneficial owners, assess risk, apply enhanced measures for high-risk customers including politically exposed persons (PEPs), monitor transactions and keep records. Under the Organized and Serious Crimes Ordinance and related laws, anyone who knows or suspects that property represents the proceeds of crime must report it to the Joint Financial Intelligence Unit (JFIU). Failing to report and tipping off the customer are both offences.'],
      ['f', 'aml-stages'],
      ['f', 'd22-cdd'],
      ['b', 'Red flags in a securities account', 'A newly opened account receives large third-party deposits; the client trades in illiquid small-cap shares at prices away from the market, often with the same counterparties; profits are withdrawn quickly to unrelated accounts; the client is reluctant to explain the source of funds. Each may have an innocent explanation; together they call for escalation to the MLRO.'],
      ['h', 'Ethics, conflicts and discipline'],
      ['p', 'Many breaches start with a conflict of interest that was not managed. Firms must identify conflicts, avoid them where possible, and otherwise manage and disclose them: between the firm and clients, between different clients, and between staff and clients. Personal account dealing policies require staff to get pre-clearance, trade only through approved accounts and hold investments for a minimum period. Gifts and entertainment above set values need approval, and offering or accepting an advantage can be a crime under the Prevention of Bribery Ordinance, enforced by the ICAC.'],
      ['p', 'The SFC can discipline regulated persons by public reprimand, fines of up to HK$10 million or three times the profit gained or loss avoided, suspension or revocation of licences, and prohibition from re-entering the industry. Enforcement news is published, and the reputational damage to individuals and firms often lasts far longer than the penalty itself.'],
      ['b', 'Workplace task', 'A client of yours, a director of a listed company, asks you to sell his shares urgently “before the results come out next week”. Do not execute without escalating. The company may be in a blackout period under the Listing Rules\' model code for directors\' dealings, and he may have inside information. Tell him politely that you must check with compliance, record the conversation, and escalate immediately.'],
      ['b', 'HKSI exam focus', 'Paper 1 tests the regulatory structure, the SFC\'s objectives and powers, licensing and registration (types of regulated activity, ROs, fit and proper, CPT, notifications), the Code of Conduct and suitability, client assets rules, market misconduct and insider dealing, disclosure of interests, takeovers, AML/CFT obligations, the Investor Compensation Fund and the SFC\'s disciplinary powers. Learn the numbers: 5%, three business days, 30%, 2%, HK$500,000, 10 years and HK$10 million.']
    ],
    kw: [
      ['Securities and Futures Commission', '證券及期貨事務監察委員會'], ['Securities and Futures Ordinance', '《證券及期貨條例》'], ['Hong Kong Monetary Authority', '香港金融管理局'], ['frontline regulator', '前線監管機構'], ['Listing Rules', '《上市規則》'],
      ['regulated activity', '受規管活動'], ['licensed corporation', '持牌法團'], ['registered institution', '註冊機構'], ['licensed representative', '持牌代表'], ['relevant individual', '有關人士'], ['responsible officer', '負責人員'], ['manager-in-charge', '核心職能主管'],
      ['fit and proper', '適當人選'], ['competence', '勝任能力'], ['continuous professional training', '持續專業培訓'], ['notification', '通知（申報）'],
      ['Code of Conduct', '《操守準則》'], ['suitability obligation', '適合性責任'], ['solicitation', '招攬'], ['recommendation', '建議'], ['complex product', '複雜產品'], ['client agreement', '客戶協議'], ['warning statement', '警告聲明'],
      ['client money', '客戶款項'], ['segregated account', '獨立賬戶'], ['standing authority', '常設授權'], ['contract note', '成交單據'], ['Investor Compensation Fund', '投資者賠償基金'], ['Deposit Protection Scheme', '存款保障計劃'],
      ['market misconduct', '市場失當行為'], ['Market Misconduct Tribunal', '市場失當行為審裁處'], ['insider dealing', '內幕交易'], ['inside information', '內幕消息'], ['false trading', '虛假交易'], ['price rigging', '操控價格'], ['stock market manipulation', '操縱證券市場'], ['information barrier', '資訊屏障'], ['restricted list', '限制名單'],
      ['disclosure of interests', '披露權益'], ['substantial shareholder', '主要股東'], ['acting in concert', '一致行動'], ['general offer', '全面收購要約'], ['creeper rule', '蠕動增持規則'], ['Takeovers Code', '《收購守則》'],
      ['money laundering', '洗錢'], ['customer due diligence', '客戶盡職審查'], ['beneficial owner', '實益擁有人'], ['politically exposed person', '政治人物'], ['enhanced due diligence', '加強盡職審查'], ['suspicious transaction report', '可疑交易報告'], ['JFIU', '聯合財富情報組'], ['tipping off', '通風報訊'], ['MLRO', '洗錢報告主任'],
      ['conflict of interest', '利益衝突'], ['personal account dealing', '個人賬戶交易'], ['Prevention of Bribery Ordinance', '《防止賄賂條例》'], ['disciplinary action', '紀律處分'], ['reprimand', '譴責'], ['blackout period', '禁售期']
    ],
    kp: [
      'Regulators: SFC (securities, futures), HKMA (banks), IA (insurance), MPFA (MPF), AFRC (auditors); HKEX is the frontline listing regulator.',
      'Carrying on a regulated activity needs a licence or registration; at least two ROs per activity.',
      'Fit and proper is continuous: competence, honesty, financial integrity; CPT every year.',
      'Code of Conduct and suitability: know the client, match the product, explain the risks, document the rationale.',
      'Client money goes into segregated trust accounts, generally within one business day.',
      'Six types of market misconduct; criminal penalties up to 10 years and HK$10 million.',
      'Substantial shareholders: 5%, notify within 3 business days; takeovers: 30% triggers a general offer; creeper 2% a year between 30% and 50%.',
      'AML: CDD, EDD for PEPs, monitor, report suspicion to the JFIU via the MLRO, never tip off.'
    ],
    q: [
      ['Which body is the frontline regulator of listed companies under the Listing Rules?', 'The SFC', 'HKEX', 'The HKMA', 1],
      ['A bank that deals in securities for clients is regulated by the SFC as a:', 'Licensed corporation', 'Registered institution', 'Exempt dealer', 1],
      ['Advising on corporate finance, such as acting as an IPO sponsor, is SFC regulated activity:', 'Type 1', 'Type 4', 'Type 6', 2],
      ['Each regulated activity of a licensed corporation needs at least:', 'One responsible officer', 'Two responsible officers', 'Three licensed representatives', 1],
      ['Which is NOT one of the six types of market misconduct?', 'False trading', 'Insider dealing', 'Short selling covered by borrowed stock', 2],
      ['The maximum criminal penalty for insider dealing is:', '2 years and HK$1m', '10 years and HK$10m', 'Life imprisonment', 1],
      ['An investor\'s holding in a listed company rises from 4.8% to 5.3%. He must notify within:', '1 business day', '3 business days', '10 business days', 1],
      ['Under the Takeovers Code, a mandatory general offer is normally triggered at:', '25%', '30%', '50%', 1],
      ['A staff member suspects a client\'s funds come from crime. She should:', 'Ask the client to explain and warn him', 'Report it internally to the MLRO without tipping off the client', 'Close the account and say nothing', 1],
      ['The Investor Compensation Fund pays up to:', 'HK$150,000 per claimant per default', 'HK$500,000 per claimant per default', 'HK$800,000 per claimant', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c22'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
