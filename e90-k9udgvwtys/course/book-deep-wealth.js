// Deep chapter: Wealth Management, Insurance and Retirement (replaces the short version of chapter c19).
// Planning process, protection needs, insurance products and IA rules, MPF in depth, retirement gap, fees, tax, private banking, conduct.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  var mm = function (v) { return 'HK$' + (v / 1e6).toFixed(2) + 'm'; };

  FIG['d19-gap'] = { t: 'Mrs Lee\'s retirement gap',
    cap: 'Illustrative plan for a 35-year-old who wants HK$25,000 a month (in today\'s money) for 25 years from age 65. Present value of the need at a 3% real return, against projected MPF savings.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return (v / 1e6).toFixed(2) + 'm'; }, steps: [{ n: 'Capital needed\nat 65', v: 5.27e6, t: 'total' }, { n: 'Projected\nMPF', v: -2.08e6 }, { n: 'Gap to\nfill', t: 'total' }] }); } };

  FIG['d19-fees'] = { t: 'What fees do over 30 years',
    cap: 'HK$1 million invested for 30 years at a 6% gross return, after different annual fees. Move the slider to compare a fee level with a low-cost 0.5% option.',
    ctl: [{ k: 'f', t: 'Annual fee', min: 0.25, max: 2.5, step: 0.25, v: 1.5, f: function (v) { return v + '%'; } }],
    r: function (p) { var x = vrange(0, 30, 1); return vzLine({ x: x, xlab: 'Years', ylab: 'Value (HK$)', xticks: [0, 10, 20, 30], yfmt: function (v) { return (v / 1e6).toFixed(1) + 'm'; }, hfmt: mm, hx: function (y) { return 'Year ' + y; },
      series: [{ n: 'Fee 0.5%', c: 3, v: x.map(function (t) { return 1e6 * Math.pow(1.055, t); }) }, { n: 'Fee ' + p.f + '%', c: 4, v: x.map(function (t) { return 1e6 * Math.pow(1 + (6 - p.f) / 100, t); }) }] }); },
    out: function (p) { var a = 1e6 * Math.pow(1.055, 30), b = 1e6 * Math.pow(1 + (6 - p.f) / 100, 30); return 'After 30 years: <b>' + mm(a) + '</b> at 0.5% vs <b>' + mm(b) + '</b> at ' + p.f + '%. The fee difference costs <b>' + mm(a - b) + '</b>.'; } };

  FIG['d19-protect'] = { t: 'How much life cover does a family need?',
    cap: 'Needs-based estimate for a parent earning HK$600,000 a year. Replace ten years of income (present value at 3%), repay the mortgage, fund education, then subtract assets already available.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return (v / 1e6).toFixed(2) + 'm'; }, steps: [{ n: 'Income\nreplacement', v: 5.12e6, t: 'total' }, { n: 'Mortgage', v: 3e6 }, { n: 'Education', v: 0.5e6 }, { n: 'Existing\nassets', v: -1e6 }, { n: 'Cover\nneeded', t: 'total' }] }); } };

  FIG['d19-ins'] = { t: 'Main types of personal insurance',
    cap: 'The first question is always: what risk is the client trying to cover? Products that mix protection and saving are harder to compare and must be explained carefully.',
    r: function () { return vzTable({ head: ['Product', 'What it does', 'Watch out for'], rows: [
      ['Term life', 'pays a sum if the insured dies within the term', 'no value at the end; cheapest protection'],
      ['Whole life', 'lifelong cover with a cash value', 'high premiums; low surrender value in early years'],
      ['Savings / participating plans', 'guaranteed plus non-guaranteed bonuses', 'illustrated returns are not guaranteed'],
      ['Investment-linked (ILAS)', 'premiums invested in funds; life cover on top', 'layers of fees; investment risk on the client'],
      ['Annuity', 'turns a lump sum into income for life or a term', 'inflation; insurer credit risk'],
      ['Medical / VHIS', 'hospital and surgical costs', 'pre-existing conditions, limits, renewals'],
      ['Critical illness', 'lump sum on diagnosis of listed illnesses', 'definitions of covered illnesses'] ] }); } };

  FIG['d19-mpfrules'] = { t: 'MPF mandatory contributions',
    cap: 'Employer and employee each contribute 5% of relevant income, subject to minimum and maximum levels. Figures as currently set by the MPFA; levels are reviewed from time to time.',
    r: function () { return vzTable({ head: ['Monthly relevant income', 'Employee pays', 'Employer pays'], rows: [
      ['Below HK$7,100', 'nothing', '5%'],
      ['HK$7,100 to HK$30,000', '5%', '5%'],
      ['Above HK$30,000', 'HK$1,500 (capped)', 'HK$1,500 (capped)'],
      ['Example: HK$25,000', 'HK$1,250', 'HK$1,250'],
      ['Example: HK$40,000', 'HK$1,500', 'HK$1,500'] ] }); } };

  FIG['d19-dis'] = { t: 'The MPF Default Investment Strategy',
    cap: 'If a member makes no fund choice, contributions go to the DIS. Until 50 it holds the Core Accumulation Fund (about 60% higher-risk assets such as shares); from 50 to 64 it de-risks automatically each year to the Age 65 Plus Fund (about 20%).',
    r: function () { var x = vrange(20, 70, 1); return vzLine({ x: x, xlab: 'Member\'s age', ylab: 'Share in higher-risk assets', xticks: [20, 30, 40, 50, 60, 65, 70], ymin: 0, ymax: 80, yfmt: function (v) { return v + '%'; }, hfmt: function (v) { return Math.round(v) + '%'; }, hx: function (a) { return 'Age ' + a; },
      series: [{ n: 'DIS equity weight', c: 1, v: x.map(function (a) { return a < 50 ? 60 : (a >= 64 ? 20 : 60 - (a - 50) * 40 / 14); }) }], vlines: [{ x: 50, t: 'de-risking starts' }, { x: 64, t: '64' }] }); } };

  var DEEP = {
    t: 'Wealth Management, Insurance and Retirement', zh: '財富管理、保險與退休', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 8', 'IIQE'], roles: ['Banking & wealth', 'Operations', 'Risk'],
    sum: '深度版：財富管理流程（認識客戶、風險評估、目標、資產配置、檢討），保障需要計算、各類保險產品同保險業監管局規則（財務需要分析、冷靜期）、強積金詳解（供款上下限、預設投資策略、扣稅、取消對沖）、退休缺口計算、收費對長期回報嘅影響、香港稅務要點、私人銀行同家族辦公室、信託同遺產規劃，以及銷售操守、弱勢客戶同工作任務。',
    s: [
      ['h', 'What wealth management really is'],
      ['p', 'Wealth management is helping clients reach their financial goals: buying a home, educating children, protecting their family, retiring comfortably and passing on wealth. It covers far more than picking investments. A good adviser looks at the whole balance sheet of a household: income, spending, debts, insurance, retirement savings, tax and estate arrangements. In Hong Kong, this work is done by bank relationship managers, insurance agents and brokers, independent financial advisers, private bankers and family offices, each under a different regulator.'],
      ['f', 'wm-process'],
      ['p', 'The process is the same for every client. First, know the client: identity, financial situation, investment experience, objectives, time horizon and risk tolerance. Second, analyse needs and identify gaps. Third, recommend a plan and products that are suitable. Fourth, implement it with clear disclosure. Fifth, review regularly and whenever the client\'s situation changes. Regulators in Hong Kong expect each step to be documented.'],
      ['h', 'Protection first'],
      ['p', 'Before investing, a household should have an emergency fund, typically three to six months of expenses in cash, and enough insurance to cover risks it could not survive financially: the death or disability of an earner, serious illness and large medical bills. Investing without protection means that one bad event can force the sale of investments at the worst time.'],
      ['f', 'protect-first'],
      ['m', 'Life cover needed ≈ PV of income to replace + debts to repay + future goals − existing assets and cover', 'This needs-based approach is more reliable than rules of thumb such as “ten times salary”.'],
      ['w', 'Estimate life cover for a young family', ['Earner aged 38, income HK$600,000 a year; wants ten years of income replaced.', 'PV at 3% = 600,000 × [1 − 1.03⁻¹⁰] ÷ 0.03 = 600,000 × 8.530 = HK$5.12 million.', 'Add the mortgage balance HK$3.0 million and an education fund HK$0.5 million.', 'Subtract savings and existing group life cover of HK$1.0 million.', 'Cover needed ≈ 5.12 + 3.0 + 0.5 − 1.0 = HK$7.62 million.'], 'Term life cover of this size costs far less than a whole-life or savings plan with the same sum assured, which is why many planners recommend buying protection and investing separately.'],
      ['f', 'd19-protect'],
      ['h', 'Insurance products and regulation'],
      ['p', 'Hong Kong is one of Asia\'s largest insurance markets, partly because mainland visitors buy policies here. The Insurance Authority (IA) regulates insurers and licenses insurance agents, technical representatives and brokers, who must pass the Insurance Intermediaries Qualifying Examination (IIQE). Banks that sell insurance do so as licensed insurance agencies and are also supervised by the HKMA for this business.'],
      ['f', 'd19-ins'],
      ['f', 'life'],
      ['p', 'Before recommending a life policy, intermediaries must complete a Financial Needs Analysis with the client, and for investment-linked policies a risk profile questionnaire, and must explain the key features, fees, surrender values and whether returns are guaranteed. Policyholders have a cooling-off period, normally 21 days after the policy or a notice is delivered, during which they can cancel and get a refund, subject to any fall in the value of investment-linked funds. For long-term savings plans, the illustrated non-guaranteed bonuses must be explained as not guaranteed, and insurers must publish their fulfilment ratios, which show how much of past illustrated bonuses were actually paid.'],
      ['b', 'Common mis-selling risk', 'A client who wants a savings product with access to cash in three years is sold a 20-year whole-life plan because it pays a higher commission. Early surrender returns far less than the premiums paid. This is unsuitable and is exactly the kind of case regulators and the Financial Dispute Resolution Centre see. Always match the product\'s term and liquidity with the client\'s needs.'],
      ['h', 'The MPF system in depth'],
      ['p', 'The Mandatory Provident Fund is Hong Kong\'s compulsory retirement savings system, regulated by the Mandatory Provident Fund Schemes Authority (MPFA). Employees aged 18 to 64 and their employers each contribute 5% of relevant income, subject to a minimum income level, below which the employee does not contribute, and a maximum income level, above which contributions are capped. Self-employed persons contribute too. Benefits are preserved until age 65, with early withdrawal only on limited grounds such as early retirement at 60, permanent departure from Hong Kong, total incapacity, terminal illness or small balances on death.'],
      ['f', 'd19-mpfrules'],
      ['f', 'mpf'],
      ['p', 'Members choose funds within their scheme: equity, mixed-asset, bond, guaranteed and conservative funds. Those who make no choice are invested in the Default Investment Strategy, which reduces risk automatically between ages 50 and 64 and has its fees capped. Members can move their employee contributions from a current job to a scheme of their own choice once a year. Tax-deductible voluntary contributions (TVC), together with qualifying deferred annuity premiums, can be deducted from salaries tax up to HK$60,000 a year. The eMPF platform is moving schemes onto one central system, and from 1 May 2025 employers can no longer use MPF from their own contributions to offset severance or long service payments for employment after that date.'],
      ['f', 'd19-dis'],
      ['f', 'mpf-grow'],
      ['h', 'Planning for retirement'],
      ['p', 'Hong Kong has one of the highest life expectancies in the world, so retirement savings may need to last 25 years or more. A retirement plan works in three steps: estimate the income needed in today\'s money, convert it into the capital required at retirement, and compare that with projected savings. The difference is the gap, which can be closed by saving more, retiring later, taking more investment risk or spending less in retirement.'],
      ['m', 'Capital needed at retirement = monthly need × [1 − (1 + i)⁻ᴺ] ÷ i  (with i = real monthly return)', 'Working in real terms (after inflation) keeps the income in today\'s purchasing power.'],
      ['w', 'Close a retirement gap', ['Mrs Lee, 35, wants HK$25,000 a month in today\'s money from 65 to 90 (300 months). Real return in retirement 3% a year.', 'Capital needed = 25,000 × [1 − (1 + 0.0025)⁻³⁰⁰] ÷ 0.0025 = HK$5.27 million.', 'Her MPF, at HK$3,000 a month for 30 years with a 4% real return, is projected to reach HK$2.08 million.', 'Gap = HK$3.19 million.', 'Extra monthly saving at a 4% real return for 30 years = 3,189,763 × 0.00333 ÷ [(1.00333)³⁶⁰ − 1] ≈ HK$4,600.'], 'Saving HK$4,600 a month through TVC would also reduce her salaries tax, because up to HK$60,000 a year is deductible. Annuities, including the HKMC Annuity Plan, can turn part of the capital into guaranteed lifetime income and remove the risk of outliving savings.'],
      ['f', 'd19-gap'],
      ['h', 'Investing for clients: allocation, costs and tax'],
      ['p', 'Asset allocation, the split between shares, bonds, cash and alternatives, explains most of the variation in long-term returns, and should follow from the client\'s goals and risk profile. Costs matter almost as much: a fee difference of one percentage point a year compounds into a very large sum. Platform fees, fund management fees, insurance charges and switching costs should all be shown to the client.'],
      ['f', 'd19-fees'],
      ['p', 'Hong Kong\'s tax system is simple and favourable to investors. There is no capital gains tax, no tax on dividends or bank interest for individuals, and no estate duty, which was abolished in 2006. Salaries tax is charged at progressive rates on net chargeable income, or at the standard rate on net income if that is lower. Clients with links to other places, such as the mainland, the United States or the United Kingdom, may be taxed there, so advisers should recommend specialist tax advice and must handle CRS and FATCA reporting correctly.'],
      ['h', 'Private banking, trusts and family offices'],
      ['p', 'Private banks serve high-net-worth clients, usually with at least US$1 million to invest, many of whom qualify as Professional Investors. Services include advisory and discretionary portfolio management, Lombard lending against portfolios, structured products, access to private markets, and wealth planning. Hong Kong also promotes itself as a hub for family offices, with tax concessions for eligible family-owned investment holding vehicles and a capital investment entrant scheme for new residents.'],
      ['p', 'Wealth planning includes how assets pass to the next generation. A will directs how assets are distributed; a trust separates legal ownership, held by trustees, from the benefit, enjoyed by beneficiaries, and can provide for children, protect assets and avoid delays in probate. Life insurance is often used to provide cash to pay for succession needs. Advisers must understand these tools, but drafting wills and trusts is legal work for lawyers and trust professionals.'],
      ['f', 'estate-flow'],
      ['h', 'Conduct, suitability and vulnerable clients'],
      ['p', 'Wealth management is where most customer complaints arise, so conduct rules are detailed. Licensed persons must give recommendations that are suitable, disclose fees and conflicts of interest, including commissions, and give clients enough time to decide. Banks must take extra care with vulnerable customers, such as elderly clients, those with limited education or little investment experience, and record the sales process for certain investment products. The HKMA and SFC use thematic reviews and mystery shopping to check practice.'],
      ['b', 'Workplace task', 'A 62-year-old client with HK$2 million in deposits asks for “something with better returns”. Do not jump to a product. Ask about her income needs, health, other assets and family, and when she may need the money. Check whether she is a vulnerable customer. A suitable answer might combine a deposit ladder, a short-duration bond fund and an annuity for part of her savings, with each risk explained in plain language.'],
      ['b', 'HKSI exam focus', 'Know the know-your-client and suitability requirements, the main features and risks of insurance-linked and collective investment products, MPF basics, and the roles of the SFC, HKMA, IA and MPFA. Those who sell insurance also need the IIQE; the exam tests the IA\'s conduct requirements, cooling-off rights and the duties of agents and brokers.']
    ],
    kw: [
      ['wealth management', '財富管理'], ['relationship manager', '客戶經理'], ['financial planning', '理財規劃'], ['time horizon', '投資年期'], ['risk tolerance', '風險承受能力'], ['risk profile', '風險取向'],
      ['emergency fund', '應急錢'], ['protection gap', '保障缺口'], ['sum assured', '保額'], ['term life', '定期壽險'], ['whole life', '終身壽險'], ['participating policy', '分紅保單'], ['non-guaranteed bonus', '非保證紅利'], ['fulfilment ratio', '紅利實現率'],
      ['investment-linked assurance scheme', '投資相連壽險計劃'], ['annuity', '年金'], ['critical illness', '危疾'], ['Voluntary Health Insurance Scheme', '自願醫保計劃'], ['surrender value', '退保價值'], ['cooling-off period', '冷靜期'], ['Financial Needs Analysis', '財務需要分析'],
      ['Insurance Authority', '保險業監管局'], ['insurance intermediary', '保險中介人'], ['IIQE', '保險中介人資格考試'],
      ['Mandatory Provident Fund', '強制性公積金'], ['MPFA', '積金局'], ['relevant income', '有關入息'], ['mandatory contribution', '強制性供款'], ['Default Investment Strategy', '預設投資策略'], ['Core Accumulation Fund', '核心累積基金'], ['Age 65 Plus Fund', '65 歲後基金'],
      ['tax-deductible voluntary contributions', '可扣稅自願性供款'], ['preservation', '保存（提取限制）'], ['offsetting arrangement', '對沖安排'], ['eMPF platform', '積金易平台'],
      ['retirement gap', '退休缺口'], ['real return', '實質回報'], ['asset allocation', '資產配置'], ['management fee', '管理費'], ['salaries tax', '薪俸稅'], ['estate duty', '遺產稅'],
      ['private banking', '私人銀行'], ['discretionary mandate', '全權委託'], ['Lombard lending', '證券抵押貸款'], ['family office', '家族辦公室'], ['trust', '信託'], ['trustee', '受託人'], ['beneficiary', '受益人'], ['probate', '遺產承辦'],
      ['vulnerable customer', '弱勢客戶'], ['mis-selling', '不當銷售'], ['Financial Dispute Resolution Centre', '金融糾紛調解中心']
    ],
    kp: [
      'Wealth management follows a process: know the client, analyse needs, recommend, implement, review.',
      'Protection comes before investment; estimate cover by needs, not rules of thumb.',
      'The IA regulates insurance; FNA, clear explanation of non-guaranteed returns and a 21-day cooling-off period protect clients.',
      'MPF: 5% + 5% of relevant income within minimum and maximum levels; preserved to 65; DIS de-risks from 50 to 64.',
      'TVC and deferred annuity premiums are deductible up to HK$60,000 a year.',
      'Retirement plan: need in today\'s money → capital at retirement → compare with projected savings → close the gap.',
      'Fees compound: 1% a year can cost over 20% of final wealth in 30 years.',
      'Hong Kong has no capital gains, dividend or estate tax; cross-border clients need specialist advice; vulnerable clients need extra care.'
    ],
    q: [
      ['What should usually come before investing for a young family?', 'Buying growth stocks', 'An emergency fund and adequate protection', 'A Lombard loan', 1],
      ['Which product gives the most life cover per dollar of premium?', 'Whole life', 'Term life', 'A participating savings plan', 1],
      ['Non-guaranteed bonuses in a savings insurance plan:', 'Must be paid in full', 'May be lower than illustrated', 'Are guaranteed by the IA', 1],
      ['The cooling-off period for life insurance in Hong Kong is normally:', '7 days', '14 days', '21 days', 2],
      ['An employee earns HK$40,000 a month. The employee\'s mandatory MPF contribution is:', 'HK$1,500', 'HK$2,000', 'HK$1,250', 0],
      ['In the MPF Default Investment Strategy, automatic de-risking runs from age:', '40 to 54', '50 to 64', '60 to 65', 1],
      ['The maximum annual tax deduction for TVC and qualifying deferred annuity premiums combined is:', 'HK$18,000', 'HK$60,000', 'HK$100,000', 1],
      ['Which tax does Hong Kong NOT charge on individuals?', 'Salaries tax', 'Capital gains tax', 'Stamp duty on property', 1],
      ['Who regulates insurance intermediaries in Hong Kong?', 'The Insurance Authority', 'The MPFA', 'The AFRC', 0],
      ['A 20-year whole-life plan sold to a client who needs cash in three years is an example of:', 'Good diversification', 'Unsuitable selling', 'Tax planning', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c19'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
