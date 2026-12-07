// Deep chapter: Reading Financial Statements (replaces the short version of chapter c4).
// One fictional Hong Kong retailer, Harbour Retail Ltd, is used throughout so every ratio can be checked.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  var m = function (v) { return (Math.round(v * 10) / 10) + 'm'; };

  FIG['d4-is'] = { t: 'Harbour Retail: from revenue to net profit',
    cap: 'Fictional Hong Kong retailer, HK$ million, one financial year. Each step down the income statement removes a different kind of cost. Profits tax at 16.5%.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return Math.round(v * 10) / 10; }, steps: [{ n: 'Revenue', v: 2000, t: 'total' }, { n: 'Cost of\nsales', v: -1200 }, { n: 'Operating\nexpenses', v: -520 }, { n: 'Finance\ncosts', v: -40 }, { n: 'Profits\ntax', v: -39.6 }, { n: 'Net\nprofit', t: 'total' }] }); } };

  FIG['d4-bs'] = { t: 'Harbour Retail: the balance sheet balances',
    cap: 'HK$ million at the year end. Total assets of 1,700 are funded by 1,000 of liabilities and 700 of shareholders\' equity. Right-of-use assets and lease liabilities come from HKFRS 16: shop leases are now on the balance sheet.',
    r: function () { return vzCols({ vfmt: function (v) { return v + 'm'; }, sign: ['='], cols: [
      { n: 'Assets 1,700', segs: [{ n: 'Cash', v: 300, c: 3 }, { n: 'Receivables', v: 150, c: 6 }, { n: 'Inventory', v: 250, c: 5 }, { n: 'Property & equipment', v: 600, c: 1 }, { n: 'Right-of-use assets', v: 400, c: 2 }] },
      { n: 'Liabilities + equity', segs: [{ n: 'Payables', v: 200, c: 5 }, { n: 'Bank debt', v: 400, c: 4 }, { n: 'Lease liabilities', v: 400, c: 6 }, { n: 'Equity', v: 700, c: 2 }] }] }); } };

  FIG['d4-cfo'] = { t: 'From net profit to free cash flow',
    cap: 'Harbour Retail, HK$ million. Depreciation is added back because it is not a cash cost; money tied up in more inventory and receivables is deducted. Under HKFRS 16 the principal part of lease payments is shown under financing, so free cash flow after leases is the fairer number.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return Math.round(v * 10) / 10; }, steps: [{ n: 'Net\nprofit', v: 200.4, t: 'total' }, { n: 'Depreciation\n& amortisation', v: 130 }, { n: 'Working\ncapital', v: -40 }, { n: 'Operating\ncash flow', t: 'total' }, { n: 'Capex', v: -120 }, { n: 'Lease\nprincipal', v: -110 }, { n: 'FCF after\nleases', t: 'total' }] }); } };

  FIG['d4-ccc'] = { t: 'The cash conversion cycle',
    cap: 'How many days Harbour Retail\'s cash is tied up. Inventory sits for 76 days, customers pay in 27, and the company pays suppliers after 61, so each dollar is tied up for about 43 days.',
    r: function () { return vzHBars({ pl: 150, pr: 70, vfmt: function (v) { return v.toFixed(1) + ' days'; }, rows: [{ n: 'Inventory days (DIO)', v: 76.0, c: 5 }, { n: 'Receivable days (DSO)', v: 27.4, c: 6 }, { n: 'Payable days (DPO)', v: 60.8, c: 4 }, { n: 'Cash cycle', v: 42.6, c: 1 }] }); } };

  FIG['d4-dupont'] = { t: 'DuPont: three drivers of return on equity',
    cap: 'ROE = net margin × asset turnover × financial leverage. Two companies with the same ROE can have very different businesses: one earns high margins, another turns assets quickly, a third borrows heavily.',
    r: function () { return vzFlow({ id: 'dp', h: 200, nodes: [
      { id: 'a', x: 0, y: 8, w: 118, h: 62, t: 'Net margin', s: '200.4 ÷ 2,000\n= 10.0%' },
      { id: 'b', x: 141, y: 8, w: 118, h: 62, t: 'Asset turnover', s: '2,000 ÷ 1,700\n= 1.18×', c: 3 },
      { id: 'c', x: 282, y: 8, w: 118, h: 62, t: 'Leverage', s: '1,700 ÷ 700\n= 2.43×', c: 4 },
      { id: 'r', x: 121, y: 128, w: 158, h: 62, t: 'Return on equity', s: '10.0% × 1.18 × 2.43\n= 28.6%', c: 2 }],
      edges: [{ a: 'a', b: 'r', t: 'profitability' }, { a: 'b', b: 'r', t: 'efficiency', tx: 0 }, { a: 'c', b: 'r', t: 'gearing' }] }); } };

  FIG['d4-ratios'] = { t: 'Ratio sheet: Harbour Retail',
    cap: 'Compare ratios with the company\'s own history and with peers in the same industry; a single number on its own means little.',
    r: function () { return vzTable({ head: ['Ratio', 'Formula', 'Value', 'What it tells you'], rows: [
      ['Gross margin', 'gross profit ÷ revenue', '40.0%', 'pricing power, buying'],
      ['Operating margin', 'EBIT ÷ revenue', '14.0%', 'cost control'],
      ['Net margin', 'net profit ÷ revenue', '10.0%', 'profit kept per dollar sold'],
      ['ROE', 'net profit ÷ equity', '28.6%', 'return to shareholders'],
      ['Current ratio', 'current assets ÷ current liabilities', '1.67×', 'short-term liquidity'],
      ['Quick ratio', '(current assets − inventory) ÷ CL', '1.07×', 'liquidity without selling stock'],
      ['Interest cover', 'EBIT ÷ finance costs', '7.0×', 'ability to pay interest'],
      ['Net debt ÷ EBITDA', '(debt + leases − cash) ÷ EBITDA', '1.22×', 'how many years to repay'] ] }); } };

  FIG['d4-flags'] = { t: 'Earnings quality: warning signs',
    cap: 'Questions an analyst, auditor or credit officer asks when profits look better than the cash.',
    r: function () { return vzTable({ head: ['Signal', 'Why it matters'], rows: [
      ['Profit grows but operating cash flow does not', 'revenue may be booked before cash is collected'],
      ['Receivable days rising fast', 'customers paying later, or sales pushed to distributors'],
      ['Large fair-value gains in profit', 'investment property revaluations are not cash'],
      ['Frequent “one-off” items', 'recurring costs presented as exceptional'],
      ['Capitalising costs that used to be expensed', 'moves costs from the income statement to the balance sheet'],
      ['Auditor change, late results, qualified opinion', 'governance risk; check HKEX announcements'] ] }); } };

  var DEEP = {
    t: 'Reading Financial Statements', zh: '閱讀財務報表', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 8'], roles: ['Research', 'Banking & wealth', 'Risk', 'Markets'],
    sum: '深度版：用一間虛構香港零售公司（Harbour Retail）貫穿全章，講收益表、資產負債表、現金流量表點樣互相連繫，香港財務報告準則（HKFRS 15、16、9）對數字嘅影響，再逐個計算毛利率、ROE、杜邦分析、流動比率、利息覆蓋、淨債務／EBITDA、現金周轉周期同自由現金流，最後講盈利質素警號、上市公司披露時間同實際工作任務。',
    s: [
      ['h', 'Three statements, one business'],
      ['p', 'Financial statements are the common language of every finance job. An equity analyst uses them to forecast profits, a credit officer to decide whether a company can repay a loan, a relationship manager to understand a business owner client, and a compliance officer to spot transactions that do not make sense. The three main statements describe the same business from three angles: the income statement shows performance over a period, the balance sheet shows the position at one date, and the cash flow statement shows where cash actually came from and went.'],
      ['f', 'three-statements'],
      ['p', 'Hong Kong companies report under Hong Kong Financial Reporting Standards (HKFRS), issued by the Hong Kong Institute of Certified Public Accountants and fully converged with International Financial Reporting Standards. Mainland companies listed in Hong Kong may use HKFRS, IFRS or, in some cases, China Accounting Standards for Business Enterprises. Listed companies on the Main Board must publish preliminary annual results within three months of the year end and the annual report within four months; interim results follow within two months of the half-year. The Accounting and Financial Reporting Council (AFRC) regulates the auditors of listed companies.'],
      ['h', 'The income statement: measuring performance'],
      ['p', 'The income statement, also called the statement of profit or loss, starts with revenue and subtracts costs in layers. Revenue minus the cost of sales gives gross profit. Subtracting operating expenses such as staff, rent, marketing and depreciation gives operating profit, often called EBIT (earnings before interest and tax). Finance costs and tax then lead to net profit, the profit attributable to shareholders. EBITDA adds depreciation and amortisation back to EBIT and is widely used by lenders and in valuation, but it is not defined by accounting standards, so always check how a company calculates it.'],
      ['p', 'Under HKFRS 15, revenue is recognised when control of goods or services passes to the customer, not when cash is received. A retailer recognises revenue at the till; a construction company recognises it over time as work progresses; a software company may spread a licence fee over the contract. Understanding when revenue is recognised is the first step in judging the quality of earnings.'],
      ['f', 'd4-is'],
      ['w', 'Margins for Harbour Retail', ['Revenue HK$2,000m; cost of sales HK$1,200m; gross profit HK$800m → gross margin 40.0%.', 'Operating expenses HK$520m (staff 250, depreciation including right-of-use assets 130, other 140) → EBIT HK$280m → operating margin 14.0%.', 'Finance costs HK$40m → profit before tax HK$240m.', 'Profits tax 16.5% × 240 = HK$39.6m → net profit HK$200.4m → net margin 10.0%.', 'EBITDA = EBIT 280 + D&A 130 = HK$410m.'], 'Hong Kong\'s profits tax rate is 16.5% for corporations, with a lower 8.25% rate on the first HK$2 million of assessable profits under the two-tiered regime.'],
      ['h', 'The balance sheet: what the company owns and owes'],
      ['p', 'The balance sheet, or statement of financial position, always obeys one equation: assets equal liabilities plus equity. Assets are split into current assets, expected to turn into cash within a year (cash, receivables, inventory), and non-current assets (property, plant and equipment, intangible assets, long-term investments). Liabilities are split the same way. Equity is what belongs to shareholders: the capital they put in plus profits retained over the years.'],
      ['m', 'Assets = Liabilities + Equity', 'Every transaction keeps this equation in balance. Borrowing HK$100m raises cash and debt by the same amount; paying a dividend reduces cash and equity together.'],
      ['f', 'd4-bs'],
      ['p', 'Since 2019, HKFRS 16 requires almost all leases to be shown on the balance sheet. A company that rents shops records a right-of-use asset and a matching lease liability. For Hong Kong retailers, restaurant groups and airlines, whose rents are large, this changed reported debt, EBITDA and cash flow significantly. Analysts must be clear whether a ratio includes lease liabilities or not, because peers may be compared on different bases.'],
      ['b', 'Hong Kong property companies', 'Under HKAS 40, investment property such as a shopping mall or office tower can be carried at fair value, with revaluation gains or losses going through profit. A developer may report a large profit in a year when rents were flat simply because valuers raised the value of its malls. Analysts therefore focus on “underlying profit”, which excludes revaluation movements, and on rental income and occupancy.'],
      ['h', 'The cash flow statement: following the money'],
      ['p', 'Profit is an opinion; cash is a fact. The cash flow statement reconciles net profit to the actual change in cash, in three sections. Operating cash flow adds back non-cash costs such as depreciation and adjusts for changes in working capital. Investing cash flow shows spending on equipment and acquisitions, and proceeds from selling assets. Financing cash flow shows borrowing, repayments, lease principal, share issues and dividends.'],
      ['f', 'cf-sections'],
      ['w', 'Operating and free cash flow', ['Net profit HK$200.4m + depreciation and amortisation HK$130m.', 'Working capital: inventory up HK$30m, receivables up HK$20m, payables up HK$10m → cash absorbed HK$40m.', 'Operating cash flow = 200.4 + 130 − 40 = HK$290.4m.', 'Capital expenditure HK$120m → free cash flow HK$170.4m.', 'Lease principal paid HK$110m → free cash flow after leases HK$60.4m.'], 'Harbour Retail paid dividends of HK$100m, which is more than its free cash flow after leases. A credit analyst would ask how the gap was financed and whether the payout is sustainable.'],
      ['f', 'd4-cfo'],
      ['f', 'profit-cash'],
      ['h', 'Ratio analysis: turning numbers into judgements'],
      ['p', 'Ratios let you compare companies of different sizes and track one company over time. They fall into four families: profitability (margins, return on equity, return on assets), liquidity (current and quick ratios), leverage and coverage (debt to equity, net debt to EBITDA, interest cover) and efficiency (asset turnover and working-capital days). A ratio is only meaningful against a benchmark: the company\'s own history, its competitors, or the limits in a loan agreement.'],
      ['f', 'd4-ratios'],
      ['m', 'ROE = (net profit ÷ revenue) × (revenue ÷ total assets) × (total assets ÷ equity)', 'This is the DuPont identity. It shows whether a high ROE comes from strong margins, efficient use of assets or borrowing.'],
      ['f', 'd4-dupont'],
      ['m', 'DSO = receivables ÷ revenue × 365;  DIO = inventory ÷ cost of sales × 365;  DPO = payables ÷ cost of sales × 365;  cash conversion cycle = DSO + DIO − DPO', 'A shorter cycle means less cash is tied up in running the business. Supermarkets often have negative cycles because they sell goods before paying suppliers.'],
      ['w', 'Working-capital days for Harbour Retail', ['DSO = 150 ÷ 2,000 × 365 = 27.4 days.', 'DIO = 250 ÷ 1,200 × 365 = 76.0 days.', 'DPO = 200 ÷ 1,200 × 365 = 60.8 days.', 'Cash conversion cycle = 27.4 + 76.0 − 60.8 = 42.6 days.'], 'If inventory days rise to 100 because tourist spending in Hong Kong slows, the company needs about HK$80m more cash to run the same business, a point a banker reviewing its trade facilities would raise.'],
      ['f', 'd4-ccc'],
      ['f', 'liq-ratios'],
      ['h', 'Earnings quality and red flags'],
      ['p', 'Accounting standards leave room for judgement: how quickly to depreciate assets, how much of a receivable will be collected, whether a cost is an expense or an asset. Under HKFRS 9, companies and banks must provide for expected credit losses on receivables and loans before any default happens, so changes in these provisions can move profit sharply. Good analysts read the notes to the accounts, not just the headline numbers, and always compare profit with operating cash flow.'],
      ['f', 'd4-flags'],
      ['h', 'From history to forecast'],
      ['p', 'Analysis looks backwards; investment and lending decisions look forwards. A forecast turns the statements into a set of assumptions: revenue growth, gross margin, cost growth, capital expenditure, working-capital days and the dividend policy. Each assumption should be explained by something you can observe, such as store openings, tourist arrivals, rent reversions or management guidance. Analysts then test what happens to profit and cash flow if the key assumptions are wrong.'],
      ['w', 'A one-year forecast for Harbour Retail', ['Assumptions: revenue +6%, gross margin slips to 39.5% because of discounting, operating expenses +4%, finance costs unchanged, tax 16.5%.', 'Revenue = 2,000 × 1.06 = HK$2,120m; gross profit = 2,120 × 39.5% = HK$837.4m.', 'Operating expenses = 520 × 1.04 = HK$540.8m → EBIT = HK$296.6m.', 'Profit before tax = 296.6 − 40 = HK$256.6m; tax HK$42.3m; net profit HK$214.3m.', 'With 500 million shares, earnings per share rise from HK$0.401 to HK$0.429, up 6.9%.'], 'Notice the operating leverage: revenue grows 6%, but EBIT grows 5.9% only because the gross margin fell. If the margin had held at 40%, EBIT would have been HK$307.2m, up almost 10%. Small margin changes move profit more than most people expect.'],
      ['p', 'Read the segment note as well as the totals. Many Hong Kong groups report by business line and by region: retail in Hong Kong, retail in mainland China, property rental, logistics. A healthy group total can hide a segment that is losing money, and lenders and analysts value different segments differently.'],
      ['h', 'In practice: using statements at work'],
      ['p', 'In equity research you will build a three-statement model, forecasting revenue and margins and letting the balance sheet and cash flow follow. In corporate banking you will spread a client\'s accounts into the bank\'s credit template, calculate leverage and coverage, and test them against covenants. In wealth management you may review the accounts of a business owner\'s company to understand where their wealth comes from, which is also a key anti-money-laundering check. In audit or compliance you will trace numbers back to source documents.'],
      ['b', 'Workplace task', 'A credit officer asks you to summarise Harbour Retail in three lines for a loan review. A good answer: “Revenue HK$2.0bn, EBITDA HK$410m, net margin 10%. Net debt including leases is 1.2× EBITDA and interest cover is 7×, comfortably within typical covenants. Watch inventory days (76) and the dividend, which exceeds free cash flow after leases.”'],
      ['b', 'HKSI exam focus', 'Know the structure of the three statements, the accounting equation, the difference between profit and cash flow, and how to calculate and interpret the main profitability, liquidity, leverage and efficiency ratios. Be ready to explain what a change in a ratio means, for example why a falling current ratio or rising receivable days may be a warning sign.']
    ],
    kw: [
      ['income statement', '收益表'], ['balance sheet', '資產負債表'], ['cash flow statement', '現金流量表'], ['revenue', '收入'], ['cost of sales', '銷售成本'], ['gross profit', '毛利'],
      ['operating expenses', '經營開支'], ['EBIT', '息稅前利潤'], ['EBITDA', '息稅折舊攤銷前利潤'], ['net profit', '純利'], ['depreciation', '折舊'], ['amortisation', '攤銷'],
      ['assets', '資產'], ['liabilities', '負債'], ['equity', '股東權益'], ['current assets', '流動資產'], ['receivables', '應收賬款'], ['inventory', '存貨'], ['payables', '應付賬款'],
      ['right-of-use asset', '使用權資產'], ['lease liability', '租賃負債'], ['investment property', '投資物業'], ['fair value', '公允價值'], ['revaluation', '重估'], ['underlying profit', '基礎溢利'],
      ['operating cash flow', '經營現金流'], ['capital expenditure', '資本開支'], ['free cash flow', '自由現金流'], ['working capital', '營運資金'], ['dividend', '股息'],
      ['gross margin', '毛利率'], ['return on equity', '股東權益回報率'], ['current ratio', '流動比率'], ['quick ratio', '速動比率'], ['interest cover', '利息覆蓋率'], ['net debt', '淨債務'],
      ['DuPont analysis', '杜邦分析'], ['asset turnover', '資產周轉率'], ['cash conversion cycle', '現金周轉周期'], ['expected credit loss', '預期信貸損失'],
      ['HKFRS', '香港財務報告準則'], ['profits tax', '利得稅'], ['earnings quality', '盈利質素'], ['covenant', '貸款契約條款'], ['notes to the accounts', '財務報表附註'], ['forecast', '預測'], ['earnings per share', '每股盈利'], ['operating leverage', '經營槓桿'], ['segment', '業務分部']
    ],
    kp: [
      'The income statement shows performance over a period, the balance sheet the position at a date, and the cash flow statement the movement of cash.',
      'Assets = liabilities + equity, and every transaction keeps the equation in balance.',
      'HKFRS 15 decides when revenue is recognised; HKFRS 16 puts leases on the balance sheet; HKFRS 9 requires expected credit loss provisions.',
      'Operating cash flow = net profit + non-cash costs − increase in working capital; free cash flow deducts capex (and, fairly, lease principal).',
      'DuPont: ROE = net margin × asset turnover × leverage.',
      'Cash conversion cycle = DSO + DIO − DPO; a longer cycle ties up more cash.',
      'Hong Kong property companies\' profits can be driven by fair-value revaluations; analysts use underlying profit.',
      'Always compare profit with cash flow and read the notes; ratios need a benchmark.'
    ],
    q: [
      ['Which statement shows a company\'s position at a single date?', 'Income statement', 'Balance sheet', 'Cash flow statement', 1],
      ['Revenue is HK$2,000m and cost of sales HK$1,200m. Gross margin is:', '40%', '60%', '14%', 0],
      ['Under HKFRS 16, a retailer\'s shop leases appear as:', 'Only a rent expense', 'A right-of-use asset and a lease liability', 'Off-balance-sheet items', 1],
      ['Net profit is 200, depreciation 130, and working capital rises by 40. Operating cash flow is:', '290', '370', '210', 0],
      ['ROE can be broken into net margin, asset turnover and:', 'Interest cover', 'Financial leverage', 'Dividend yield', 1],
      ['DSO 27 days, DIO 76 days, DPO 61 days. The cash conversion cycle is about:', '42 days', '110 days', '164 days', 0],
      ['A current ratio falling from 1.7 to 0.9 suggests:', 'Better liquidity', 'Weaker short-term liquidity', 'Higher profitability', 1],
      ['A Hong Kong landlord\'s profit jumps but rents were flat. The likely cause is:', 'Investment property revaluation gains', 'Lower tax rates', 'Higher depreciation', 0],
      ['Profit rises every year but operating cash flow falls. An analyst should first check:', 'The share price', 'Receivables and revenue recognition', 'The dividend yield', 1],
      ['The standard Hong Kong profits tax rate for corporations is:', '15%', '16.5%', '25%', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c4'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
