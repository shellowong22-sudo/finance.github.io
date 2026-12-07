// Deep chapter: Loans, Credit and Trade Finance (replaces the short version of chapter c24).
// Bank lending economics, credit analysis, covenants, loan pricing and RAROC, HKFRS 9 ECL and HKMA classification, retail credit, trade finance.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  FIG['d24-nim'] = { t: 'How a loan makes money',
    cap: 'Illustrative HK$100 million corporate loan priced at HIBOR + 1.8%. Per year, as a percentage of the loan. What is left must give an acceptable return on the capital the bank holds against the loan.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return v.toFixed(2) + '%'; }, steps: [{ n: 'Loan\nmargin', v: 1.8, t: 'total' }, { n: 'Operating\ncost', v: -0.5 }, { n: 'Expected\nloss', v: -0.4 }, { n: 'Profit before\ntax', t: 'total' }] }); } };

  FIG['d24-price'] = { t: 'Risk-based loan pricing',
    cap: 'Minimum margin over funding cost = operating cost (0.5%) + expected loss (PD × LGD) + a charge for the capital the bank must hold (8% of the loan × 12% target return). Move the sliders to see how credit quality changes the price.',
    ctl: [{ k: 'pd', t: 'Probability of default (PD)', min: 0.1, max: 5, step: 0.1, v: 1.5, f: function (v) { return v.toFixed(1) + '%'; } }, { k: 'lgd', t: 'Loss given default (LGD)', min: 20, max: 80, step: 5, v: 45, f: function (v) { return v + '%'; } }],
    r: function (p) { var el = p.pd * p.lgd / 100; return vzWaterfall({ vfmt: function (v) { return v.toFixed(2) + '%'; }, steps: [{ n: 'Operating\ncost', v: 0.5, t: 'total' }, { n: 'Expected\nloss', v: el }, { n: 'Capital\ncharge', v: 0.96 }, { n: 'Minimum\nmargin', t: 'total' }] }); },
    out: function (p) { var el = p.pd * p.lgd / 100; return 'Expected loss <b>' + el.toFixed(2) + '%</b> a year; minimum margin <b>' + (0.5 + el + 0.96).toFixed(2) + '%</b> over funding. On HK$20m, expected loss is <b>HK$' + Math.round(20e6 * el / 100).toLocaleString('en-US') + '</b>.'; } };

  FIG['d24-ecl'] = { t: 'HKFRS 9: three stages of expected credit loss',
    cap: 'Banks must provide for losses before they happen. A loan moves to stage 2 when its credit risk has increased significantly (30 days past due is a backstop), and to stage 3 when it is credit-impaired (90 days past due is a common indicator).',
    r: function () { return vzSteps({ steps: [['Stage 1: performing', 'provision = 12-month expected credit loss; interest on gross amount'], ['Stage 2: significant increase in credit risk', 'provision = lifetime expected credit loss; still earning interest on gross amount'], ['Stage 3: credit-impaired', 'lifetime loss; interest only on the net amount; workout or recovery'], ['Write-off', 'no reasonable expectation of recovery; continue legal recovery where possible']] }); } };

  FIG['d24-class'] = { t: 'HKMA loan classification',
    cap: 'Hong Kong banks also grade loans under the HKMA\'s five-grade system for supervisory reporting. Substandard, doubtful and loss together are “classified” loans.',
    r: function () { return vzTable({ head: ['Grade', 'Meaning', 'Typical sign'], rows: [
      ['Pass', 'borrower meeting commitments; full repayment not in doubt', 'current'],
      ['Special mention', 'borrower experiencing difficulties that may threaten repayment', 'weakening cash flow, covenant breach'],
      ['Substandard', 'borrower displays a definable weakness; some loss possible', 'overdue more than 3 months'],
      ['Doubtful', 'collection in full improbable; loss expected', 'overdue more than 6 months'],
      ['Loss', 'uncollectable after all recovery efforts', 'recovery options exhausted'] ] }); } };

  FIG['d24-cov'] = { t: 'Covenant headroom',
    cap: 'Harbour Retail against typical covenants in its bank facility. Headroom is how far EBITDA could fall before the leverage covenant is breached (here about 65%). Credit officers test this under stress.',
    r: function () { return vzHBars({ pl: 190, pr: 80, vfmt: function (v) { return v.toFixed(2) + '×'; }, rows: [{ n: 'Net debt ÷ EBITDA (actual)', v: 1.22, c: 3 }, { n: 'Net debt ÷ EBITDA (stress, −25%)', v: 1.63, c: 5 }, { n: 'Covenant maximum', v: 3.5, c: 4 }, { n: 'Interest cover (actual)', v: 7.0, c: 3 }, { n: 'Covenant minimum', v: 3.0, c: 4 }] }); } };

  FIG['d24-trade'] = { t: 'Trade payment methods: who carries the risk',
    cap: 'From the exporter\'s point of view, from the most secure to the least. The importer\'s preference runs the other way, so the choice depends on bargaining power, trust and country risk.',
    r: function () { return vzHBars({ pl: 170, pr: 110, vfmt: function (v) { return ['', 'lowest risk', 'low', 'medium', 'high', 'highest risk'][v] || ''; }, rows: [{ n: 'Cash in advance', v: 1, c: 3 }, { n: 'Confirmed letter of credit', v: 2, c: 3 }, { n: 'Letter of credit', v: 3, c: 1 }, { n: 'Documentary collection (D/P, D/A)', v: 4, c: 5 }, { n: 'Open account', v: 5, c: 4 }] }); } };

  FIG['d24-ib'] = { t: 'Receivable financing: how an invoice becomes cash',
    cap: 'Illustrative invoice financing for a Hong Kong SME exporter. The bank advances part of the invoice now and collects from the buyer at maturity.',
    r: function () { return vzFlow({ id: 'if', h: 200, nodes: [
      { id: 'x', x: 0, y: 70, w: 118, h: 62, t: 'HK exporter', s: 'invoice US$500k\n90-day terms' },
      { id: 'b', x: 141, y: 4, w: 118, h: 62, t: 'Bank', s: 'advances 80%\n= US$400k', c: 2 },
      { id: 'm', x: 282, y: 70, w: 118, h: 62, t: 'Overseas buyer', s: 'pays at day 90', c: 5 }],
      edges: [{ a: 'x', b: 'm', t: 'goods + invoice' }, { a: 'x', b: 'b', t: 'assigns invoice' }, { a: 'b', b: 'x', t: 'cash today', o: 9, ty: 14 }, { a: 'm', b: 'b', t: 'payment' }] }); } };

  var DEEP = {
    t: 'Loans, Credit and Trade Finance', zh: '貸款、信貸與貿易融資', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 1'], roles: ['Banking & wealth', 'Risk', 'Operations', 'IB & corporate finance'],
    sum: '深度版：銀行點樣靠貸款賺錢（淨息差、風險定價、RAROC），信貸分析（5C、償債能力、償債覆蓋率、貸款契約）、預期損失 PD × LGD × EAD、HKFRS 9 三階段預期信貸損失同金管局五級貸款分類，零售信貸（DSR、按揭成數、信貸資料庫），以及貿易融資：信用證（UCP 600）、跟單託收、發票融資、供應鏈融資同貿易洗錢警號。有完整計算例子、香港實務同工作任務。',
    s: [
      ['h', 'Lending: the core of banking'],
      ['p', 'Banks take deposits and lend them out at a higher rate. The difference between the interest earned on assets and the interest paid on funding, divided by interest-earning assets, is the net interest margin (NIM), the single most watched number in a bank\'s results. In Hong Kong, lending ranges from residential mortgages and credit cards to SME working-capital lines, corporate term loans, syndicated loans for large companies and property developers, and trade finance for the city\'s import and export businesses.'],
      ['m', 'Net interest margin = (interest income − interest expense) ÷ average interest-earning assets', 'Hong Kong banks\' NIMs rise when HIBOR rises faster than deposit rates and fall when rates drop or competition for deposits increases.'],
      ['p', 'Every loan is a bet that the borrower will repay. The bank must be paid for the funding it uses, its costs, the losses it expects on average, and the capital it must hold against unexpected losses. Credit analysis is the work of deciding whether, and on what terms, that bet is worth taking.'],
      ['f', 'd24-nim'],
      ['h', 'Credit analysis: the five Cs and repayment capacity'],
      ['p', 'Credit officers organise their judgement around the five Cs. Character is the borrower\'s record and integrity. Capacity is the ability to repay from cash flow. Capital is the borrower\'s own money in the business, a cushion against losses. Collateral is the security the bank can sell if things go wrong. Conditions are the purpose of the loan, the industry and the economy. The first way out of a loan should always be the borrower\'s cash flow; collateral is the second way out, not the reason to lend.'],
      ['f', 'five-cs'],
      ['m', 'Debt service coverage ratio (DSCR) = cash flow available for debt service ÷ (interest + scheduled principal)', 'A DSCR of 1.0× means every dollar of cash flow goes to the lender. Banks usually want 1.2× to 1.5× or more for property and project loans.'],
      ['w', 'Can the borrower service the loan?', ['A logistics company generates HK$12 million a year of cash flow available for debt service.', 'Its proposed loan requires HK$9 million a year of interest and principal.', 'DSCR = 12 ÷ 9 = 1.33×.', 'If cash flow falls 20% to HK$9.6 million, DSCR drops to 1.07×, barely covering the payments.'], 'A 1.33× DSCR may be acceptable for a stable business with good collateral but too thin for a cyclical one. The credit paper should show this stress case and explain what would protect the bank.'],
      ['h', 'Covenants and monitoring'],
      ['p', 'Loan agreements include covenants, promises that let the bank act early if the borrower\'s position weakens. Financial covenants set limits such as maximum net debt to EBITDA, minimum interest cover or minimum tangible net worth, tested every half-year or quarter. Other covenants restrict extra borrowing, asset sales or changes of control, and require regular financial information. A breach is usually an event of default, which gives the bank the right to demand repayment, although in practice it leads to a negotiation: a waiver, a fee or a higher margin.'],
      ['f', 'd24-cov'],
      ['h', 'Expected loss and risk-based pricing'],
      ['p', 'Banks estimate three parameters for each loan. Probability of default (PD) is the chance the borrower defaults within a year, usually derived from an internal rating. Loss given default (LGD) is the share of the exposure lost after recoveries, which depends on collateral and seniority. Exposure at default (EAD) is how much will be owed at default, including likely drawings on undrawn facilities. Together they give expected loss, which is priced into the loan like an insurance premium.'],
      ['m', 'Expected loss = PD × LGD × EAD;   RAROC = (revenue − costs − expected loss) ÷ economic capital', 'Risk-adjusted return on capital (RAROC) compares a loan\'s risk-adjusted profit with the capital it consumes. If RAROC is below the bank\'s hurdle rate, the loan destroys value unless the client brings other business.'],
      ['w', 'Price a corporate loan', ['A HK$20 million loan to a mid-sized trading company: PD 1.5%, LGD 45%, EAD HK$20 million.', 'Expected loss = 1.5% × 45% × 20,000,000 = HK$135,000 a year, or 0.675% of the loan.', 'Add operating cost 0.5% and a capital charge of 8% × 12% = 0.96%: minimum margin ≈ 2.14% over funding.', 'For a HK$100 million loan to a stronger client at HIBOR + 1.8%, with costs 0.5%, EL 0.4% and HK$8 million of capital: RAROC = (1.8 − 0.5 − 0.4)% × 100m ÷ 8m = 11.25%.'], 'If the bank\'s hurdle rate is 12%, the second loan falls short on its own. A relationship manager might still recommend it if the client also uses the bank\'s cash management, FX and trade services, which is why banks look at total relationship profitability.'],
      ['f', 'd24-price'],
      ['h', 'When loans go wrong: provisions and classification'],
      ['p', 'Under HKFRS 9, banks recognise expected credit losses from the first day a loan is made. Most loans sit in stage 1 with a provision for twelve months of expected loss. If credit risk increases significantly, the loan moves to stage 2 and the provision covers lifetime expected loss, which can be many times larger. Credit-impaired loans are in stage 3. Because forward-looking economic scenarios feed into these models, provisions rise quickly when the outlook worsens, as Hong Kong banks\' results showed during the pandemic and the mainland property downturn.'],
      ['f', 'd24-ecl'],
      ['f', 'd24-class'],
      ['p', 'When a borrower cannot pay, the bank\'s special assets or workout team decides between restructuring the loan, for example by extending the tenor or reducing interest, enforcing on collateral, or selling the loan. The goal is to maximise recovery, and the decision has to be documented carefully, because restructurings can hide problems if they are used only to avoid recognising losses.'],
      ['h', 'Retail credit in Hong Kong'],
      ['p', 'For individuals, banks use credit scores, income documents and the borrower\'s record held by credit reference agencies. Hong Kong introduced a multiple credit reference agency model so that banks can use more than one agency. Mortgage lending is governed by HKMA prudential measures on maximum loan-to-value and debt servicing ratios, which the HKMA has tightened and relaxed over time as the property cycle changed. The HKMC Insurance mortgage insurance programme lets eligible buyers borrow at higher loan-to-value ratios, with the insurer covering the bank against part of the loss.'],
      ['f', 'ltv'],
      ['f', 'amort'],
      ['h', 'Trade finance: financing Hong Kong\'s trade'],
      ['p', 'Hong Kong is one of the world\'s largest trading hubs, and its banks finance goods moving between mainland China, Southeast Asia and the rest of the world. An exporter wants to be paid before giving up control of the goods; an importer wants the goods before paying. Trade finance solves this mismatch with documents and bank undertakings.'],
      ['f', 'd24-trade'],
      ['p', 'Under a letter of credit (LC), the importer\'s bank promises to pay the exporter when the exporter presents documents that comply exactly with the LC\'s terms: usually a commercial invoice, a bill of lading, a packing list, an insurance certificate and a certificate of origin. LCs follow the ICC\'s Uniform Customs and Practice for Documentary Credits (UCP 600). Banks deal in documents, not goods: they check that the documents match the LC, not whether the goods are what the buyer wanted. A confirmed LC adds a second bank\'s promise, usually in the exporter\'s country, to cover the risk of the issuing bank or its country.'],
      ['f', 'lc'],
      ['w', 'A discrepancy in an LC', ['A Hong Kong electronics exporter ships goods under an LC for US$500,000 that requires shipment by 15 March.', 'The bill of lading shows shipment on 17 March.', 'The issuing bank finds a discrepancy and is no longer bound to pay; it asks the importer whether to waive it.', 'The importer, now facing falling prices, refuses unless the price is cut by 5%.'], 'Document checkers in trade operations spend their day on exactly these details: dates, amounts, descriptions and names must match. A single discrepancy can turn a bank-guaranteed payment into a commercial dispute.'],
      ['p', 'In a documentary collection, banks pass the documents but do not guarantee payment: under documents against payment (D/P) the importer pays to receive them; under documents against acceptance (D/A) the importer accepts a bill of exchange to pay later. Most trade today is on open account, with the exporter simply invoicing, so banks offer receivable financing, invoice discounting, factoring and supply chain finance, where a large buyer\'s bank pays its suppliers early at a rate based on the buyer\'s credit.'],
      ['f', 'd24-ib'],
      ['b', 'Trade-based money laundering', 'Trade can be used to move illicit money by over- or under-invoicing, shipping goods that do not exist, or routing trades through shell companies. Red flags include prices far from market levels, goods that do not fit the customer\'s business, unexplained third-party payments, frequent amendments, and transhipment through high-risk places. Trade operations staff must escalate suspicions to the bank\'s money laundering reporting officer, who decides whether to file a suspicious transaction report with the JFIU.'],
      ['h', 'In practice: a day in credit'],
      ['p', 'A corporate banking analyst prepares the credit paper: business description, financial spreading, ratio analysis, cash-flow projections, stress tests, risk rating, proposed structure and covenants, and the recommendation. The credit risk team challenges it independently. After approval, loan administration checks that all conditions precedent are met before the first drawdown, and the relationship team monitors covenants, reviews the account each year and reports early warning signs, such as late financial statements, rising overdrafts or a change in key management.'],
      ['b', 'Workplace task', 'Write a two-sentence recommendation: “We recommend a HK$20 million three-year term loan at HIBOR + 2.2% to ABC Trading, rated 6 (PD 1.5%), secured by a first charge over its Kwun Tong warehouse at 60% LTV. DSCR is 1.33× base case and 1.07× under a 20% cash-flow stress; covenants of net debt to EBITDA below 3.0× and DSCR above 1.2× give early warning.”'],
      ['b', 'HKSI exam focus', 'Expect questions on the roles of banks and the HKMA, types of loans and facilities, secured and unsecured lending, the meaning of credit ratings and credit risk, letters of credit and other trade payment methods, and anti-money-laundering obligations in lending and trade.']
    ],
    kw: [
      ['net interest margin', '淨息差'], ['term loan', '有期貸款'], ['revolving credit facility', '循環信貸'], ['syndicated loan', '銀團貸款'], ['working capital', '營運資金'], ['facility', '信貸額度'],
      ['five Cs of credit', '信貸 5C'], ['character', '品格'], ['capacity', '還款能力'], ['collateral', '抵押品'], ['credit paper', '信貸報告'], ['financial spreading', '財務數據整理'],
      ['debt service coverage ratio', '償債覆蓋率'], ['covenant', '貸款契約條款'], ['event of default', '違約事件'], ['waiver', '豁免'], ['headroom', '緩衝空間'],
      ['probability of default', '違約概率'], ['loss given default', '違約損失率'], ['exposure at default', '違約風險承擔'], ['expected loss', '預期損失'], ['risk-based pricing', '風險定價'], ['RAROC', '風險調整資本回報率'], ['economic capital', '經濟資本'], ['hurdle rate', '最低回報率'],
      ['expected credit loss', '預期信貸損失'], ['significant increase in credit risk', '信貸風險顯著增加'], ['credit-impaired', '已出現信貸減值'], ['provision', '撥備'], ['write-off', '撇賬'], ['special mention', '需要關注'], ['substandard', '次級'], ['doubtful', '呆滯'], ['restructuring', '重組'],
      ['credit reference agency', '信貸資料服務機構'], ['mortgage insurance programme', '按揭保險計劃'],
      ['trade finance', '貿易融資'], ['letter of credit', '信用證'], ['confirmed letter of credit', '保兌信用證'], ['UCP 600', '跟單信用證統一慣例（UCP 600）'], ['bill of lading', '提單'], ['discrepancy', '不符點'],
      ['documentary collection', '跟單託收'], ['documents against payment', '付款交單'], ['documents against acceptance', '承兌交單'], ['open account', '記賬交易'], ['invoice financing', '發票融資'], ['factoring', '保理'], ['supply chain finance', '供應鏈融資'],
      ['trade-based money laundering', '貿易洗錢'], ['conditions precedent', '先決條件'], ['drawdown', '提款']
    ],
    kp: [
      'Banks earn a net interest margin; a loan must cover funding, costs, expected loss and a return on capital.',
      'Credit analysis: five Cs; cash flow is the first way out, collateral the second.',
      'DSCR = cash flow for debt service ÷ debt service; covenants give the bank early warning.',
      'Expected loss = PD × LGD × EAD; RAROC compares risk-adjusted profit with capital.',
      'HKFRS 9: stage 1 (12-month ECL), stage 2 (lifetime ECL), stage 3 (credit-impaired).',
      'HKMA grades: pass, special mention, substandard, doubtful, loss.',
      'LCs under UCP 600 pay against complying documents; banks deal in documents, not goods.',
      'Most trade is on open account; watch for trade-based money laundering red flags.'
    ],
    q: [
      ['Net interest margin measures:', 'Fee income as a share of revenue', 'Net interest income relative to interest-earning assets', 'Loan losses relative to capital', 1],
      ['Which is the first way out of a loan?', 'Collateral', 'The borrower\'s cash flow', 'A guarantee from the HKMA', 1],
      ['Cash flow available for debt service is HK$12m and debt service HK$9m. DSCR is:', '0.75×', '1.33×', '3.00×', 1],
      ['PD 1.5%, LGD 45%, EAD HK$20m. Expected loss is:', 'HK$90,000', 'HK$135,000', 'HK$300,000', 1],
      ['Under HKFRS 9, a loan whose credit risk has increased significantly but is not impaired is in:', 'Stage 1', 'Stage 2', 'Stage 3', 1],
      ['In the HKMA classification, which grade comes directly after “pass”?', 'Substandard', 'Special mention', 'Doubtful', 1],
      ['Under a letter of credit, the issuing bank pays when:', 'The goods arrive in good condition', 'Complying documents are presented', 'The importer agrees', 1],
      ['Which payment method carries the most risk for the exporter?', 'Confirmed LC', 'Documentary collection', 'Open account', 2],
      ['Under D/A, the importer receives the documents by:', 'Paying immediately', 'Accepting a bill of exchange to pay later', 'Providing a letter of credit', 1],
      ['An invoice price far above market levels in a trade transaction may indicate:', 'Good negotiation', 'Trade-based money laundering', 'A confirmed LC', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c24'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
