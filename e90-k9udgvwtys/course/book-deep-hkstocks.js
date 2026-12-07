// Deep chapter: Trading Hong Kong Stocks in Practice (replaces the short version of chapter c38).
// Aligned with HKSI LE Paper 8: market structure, sessions, orders, costs, settlement, margin, short selling, IPOs, Stock Connect.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  var hk = function (v) { return 'HK$' + Math.round(v).toLocaleString('en-US'); };

  FIG['d38-sessions'] = { t: 'A trading day on the Hong Kong stock exchange',
    cap: 'Hong Kong time, on a normal full trading day. Half-day sessions apply on some holiday eves. Check HKEX for the latest arrangements.',
    r: function () { return vzSteps({ steps: [['9:00 – 9:30 Pre-opening session', 'orders entered and an opening price set by auction; random matching shortly after 9:20'], ['9:30 – 12:00 Morning continuous trading', 'orders match automatically by price, then time priority'], ['12:00 – 13:00 Lunch break', 'no continuous trading'], ['13:00 – 16:00 Afternoon continuous trading', 'the busiest hour is usually the last'], ['16:00 – about 16:10 Closing auction session', 'closing price set by auction; random close between 16:08 and 16:10'], ['After the close', 'trades confirmed, then settled in CCASS on T+2']] }); } };

  FIG['d38-book'] = { t: 'Reading the order book',
    cap: 'Illustrative queue for a stock trading in HK$0.05 steps. The best bid is the highest price a buyer will pay; the best ask the lowest price a seller will accept; the gap between them is the spread. A large buy order would “walk up” the ask queue.',
    r: function () { return vzOrderBook({ asks: [{ p: 50.20, q: 30000 }, { p: 50.15, q: 18000 }, { p: 50.10, q: 9000 }, { p: 50.05, q: 4000 }], bids: [{ p: 50.00, q: 6000 }, { p: 49.95, q: 12000 }, { p: 49.90, q: 21000 }, { p: 49.85, q: 26000 }] }); } };

  FIG['d38-costs'] = { t: 'The cost of buying HK$100,000 of shares',
    cap: 'Illustrative brokerage of 0.1% with a HK$100 minimum; statutory charges at current rates (stamp duty 0.1%, SFC levy 0.0027%, AFRC levy 0.00015%, HKEX trading fee 0.00565%). A small CCASS settlement fee also applies. Selling costs about the same again.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return v.toFixed(2); }, steps: [{ n: 'Brokerage', v: 100, t: 'total' }, { n: 'Stamp\nduty', v: 100 }, { n: 'HKEX\ntrading fee', v: 5.65 }, { n: 'SFC\nlevy', v: 2.70 }, { n: 'AFRC\nlevy', v: 0.15 }, { n: 'Total\n(HK$)', t: 'total' }] }); } };

  FIG['d38-margin'] = { t: 'How far can the price fall before a margin call?',
    cap: 'Client buys HK$1 million of a stock with HK$500,000 of their own money and a HK$500,000 margin loan. The broker allows a maximum loan of 60% of the stock\'s value (the margin ratio for this stock). Move the slider to see the loan-to-value as the price changes.',
    ctl: [{ k: 'd', t: 'Price change', min: -40, max: 20, step: 2, v: -10, f: function (v) { return (v > 0 ? '+' : '') + v + '%'; } }],
    r: function (p) { var x = vrange(-40, 20, 1); return vzLine({ x: x, xlab: 'Price change (%)', ylab: 'Loan ÷ market value', xticks: [-40, -30, -20, -10, 0, 10, 20], xfmt: function (v) { return v + '%'; }, ymin: 30, ymax: 90, yfmt: function (v) { return v + '%'; }, hfmt: function (v) { return v.toFixed(1) + '%'; }, hx: function (d) { return 'Price ' + d + '%'; },
      series: [{ n: 'Loan-to-value', c: 1, v: x.map(function (d) { return 500000 / (1e6 * (1 + d / 100)) * 100; }) }], hlines: [{ y: 60, t: 'maximum 60%: margin call', c: 4, left: true }], vlines: [{ x: p.d, t: (p.d > 0 ? '+' : '') + p.d + '%' }] }); },
    out: function (p) { var mv = 1e6 * (1 + p.d / 100), ltv = 500000 / mv, need = Math.max(0, 500000 - 0.6 * mv);
      return 'Market value <b>' + hk(mv) + '</b>, LTV <b>' + (ltv * 100).toFixed(1) + '%</b>. ' + (need > 0 ? 'Margin call: repay or deposit about <b>' + hk(need) + '</b> (or sell shares).' : 'Within the 60% limit. A margin call starts at a fall of about 16.7%.'); } };

  FIG['d38-ipo'] = { t: 'IPO allotment when the public tranche is oversubscribed',
    cap: 'Illustrative. Retail applications are balloted: smaller applications have a higher chance of receiving one board lot, large ones receive a smaller percentage. Heavy oversubscription also triggers a clawback that moves shares from the institutional placing to the public tranche.',
    r: function () { return vzTable({ head: ['Shares applied for', 'Applicants', 'Allocation'], rows: [
      ['1 lot (500 shares)', '120,000', '30% balloted to receive 500 shares'],
      ['10 lots (5,000 shares)', '25,000', '500 shares each'],
      ['100 lots (50,000 shares)', '3,000', '1,500 shares each (3.0%)'],
      ['1,000 lots (500,000 shares)', '200', '9,000 shares each (1.8%)'] ] }); } };

  FIG['d38-connect'] = { t: 'Stock Connect at a glance',
    cap: 'Links between the Hong Kong exchange and the Shanghai and Shenzhen exchanges. Daily quotas are set by the regulators; trades settle through HKSCC and its mainland counterpart.',
    r: function () { return vzTable({ head: ['', 'Northbound', 'Southbound'], rows: [
      ['Who trades', 'Hong Kong and international investors', 'mainland investors'],
      ['What', 'eligible Shanghai and Shenzhen A shares and ETFs', 'eligible Hong Kong shares and ETFs'],
      ['Daily quota', 'RMB 52 billion per link', 'RMB 42 billion per link'],
      ['Currency', 'RMB (CNH)', 'HKD, settled in RMB by mainland investors'],
      ['Note', 'A-share rules apply: daily price limits, no day trading', 'Southbound flows often move HK stock prices'] ] }); } };

  var DEEP = {
    t: 'Trading Hong Kong Stocks in Practice: Margin, Short Selling and IPOs', zh: '香港股票實戰：孖展、沽空與新股', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 8', 'HKSI Paper 1'], roles: ['Markets', 'Banking & wealth', 'Operations', 'IB & corporate finance'],
    sum: '深度版（對應 HKSI 卷八）：港交所市場結構、交易時段（開市前時段、持續交易、收市競價）、買賣盤種類、價位同市況調節機制、交易成本計算（佣金、印花稅、證監會徵費、會財局徵費、交易費）、中央結算系統 T+2 交收、孖展融資同追孖展計算、沽空規則（指定證券、須有借貨、提價規則、淡倉申報）、新股流程（保薦人、招股書、建立認購冊、基石投資者、回撥、抽籤分配、暗盤、穩定價格）、滬深港通，以及經紀行工作同考試重點。',
    s: [
      ['h', 'The market and its plumbing'],
      ['p', 'Hong Kong Exchanges and Clearing (HKEX) runs the Stock Exchange of Hong Kong (SEHK), with a Main Board for established companies and GEM for smaller ones. Trading is fully electronic: brokers, known as exchange participants, enter orders into the exchange\'s trading system, which matches them by price and then by time. After a trade, Hong Kong Securities Clearing Company (HKSCC) acts as central counterparty and settles trades through CCASS, the Central Clearing and Settlement System, two business days after the trade (T+2). Most investors\' shares are held in CCASS in the name of HKSCC Nominees, with their broker or custodian keeping the record of who owns what.'],
      ['p', 'Shares trade in board lots set by each company, for example 100, 500 or 1,000 shares, and orders in the main market must be in whole lots. Odd lots trade separately and usually at a discount. Prices move in steps that depend on the price level, as set out in HKEX\'s spread table. Many companies also have a separate RMB counter under the dual-counter model.'],
      ['f', 'd38-sessions'],
      ['h', 'Orders and price formation'],
      ['p', 'In the pre-opening and closing auction sessions, buyers and sellers enter at-auction and at-auction limit orders, and the system finds the single price at which the most shares can trade. In continuous trading, the main order type is the enhanced limit order, which can match against up to ten price queues at once; any unfilled quantity stays in the book as a limit order. A special limit order can match up to ten queues and then cancels any remainder. There are no market orders in continuous trading, so a buyer who wants immediate execution must enter a limit price high enough to cross the queue.'],
      ['f', 'd38-book'],
      ['w', 'Walking the book', ['The best ask is HK$50.05 for 4,000 shares, then HK$50.10 for 9,000 and HK$50.15 for 18,000.', 'A client enters an enhanced limit order to buy 20,000 shares at HK$50.15.', 'Fills: 4,000 at 50.05, 9,000 at 50.10 and 7,000 at 50.15; the remaining 11,000 shares offered at 50.15 stay on the ask side.', 'Average price = (4,000 × 50.05 + 9,000 × 50.10 + 7,000 × 50.15) ÷ 20,000 = HK$50.11.'], 'The client paid 11 cents more than the mid-price of HK$50.025, a market impact cost of about 0.17%. For large orders, dealers split execution over time or use algorithms to reduce this cost.'],
      ['p', 'To limit extreme moves, HKEX runs a volatility control mechanism (VCM) on eligible stocks and index futures: if a trade would be more than a set percentage away from the price five minutes earlier, a five-minute cooling-off period starts, during which trading continues only within a price band. Trading can also be halted at a company\'s request pending an announcement of inside information.'],
      ['h', 'What a trade really costs'],
      ['p', 'Every trade carries brokerage, which is negotiable, and statutory charges. Stamp duty is charged on each side of a Hong Kong stock trade at 0.1% of the value, rounded up to the nearest dollar; it was reduced from 0.13% in November 2023. The SFC transaction levy, the AFRC transaction levy and the HKEX trading fee are much smaller. ETFs are exempt from stamp duty. Investors who trade often must earn enough to cover these costs.'],
      ['m', 'Total cost ≈ brokerage + stamp duty 0.1% + trading fee 0.00565% + SFC levy 0.0027% + AFRC levy 0.00015% (+ settlement fee)', 'A round trip, buying and then selling, costs about twice the one-way amount.'],
      ['w', 'Break-even on a short-term trade', ['Buy 2,000 shares at HK$50 = HK$100,000. Brokerage HK$100, stamp duty HK$100, trading fee HK$5.65, SFC levy HK$2.70, AFRC levy HK$0.15: total HK$208.50 (0.21%).', 'Selling at a similar price costs about the same: round trip ≈ HK$417, or 0.42%.', 'The share must rise at least 0.42%, from HK$50.00 to about HK$50.21, just to break even.'], 'For a stock that trades in HK$0.05 steps, that is more than four ticks. Day traders who ignore costs and the spread usually lose money.'],
      ['f', 'd38-costs'],
      ['h', 'Margin financing'],
      ['p', 'A margin account lets a client borrow from the broker to buy shares, using the shares as collateral. Brokers that lend must hold an SFC Type 8 licence for securities margin financing. Each stock is given a margin ratio, the maximum percentage of its value the broker will lend, from zero for speculative stocks to around 70% or more for the largest and most liquid. Interest is charged daily, typically at a spread over the broker\'s prime rate. If prices fall and the loan exceeds what the collateral supports, the broker makes a margin call; if the client cannot pay, the broker may sell the shares without further notice, often at the worst time.'],
      ['m', 'Loan-to-value = margin loan ÷ market value of collateral;  margin call when LTV > the allowed margin ratio', 'Price fall that triggers a call = 1 − loan ÷ (margin ratio × starting market value).'],
      ['w', 'When does the margin call come?', ['A client buys HK$1,000,000 of shares, paying HK$500,000 and borrowing HK$500,000. The stock\'s margin ratio is 60%.', 'Margin call when 500,000 ÷ market value > 60%, so when market value < 500,000 ÷ 0.6 = HK$833,333.', 'That is a fall of 16.7%.', 'If the price falls 25% to HK$750,000, the maximum loan is 60% × 750,000 = HK$450,000, so the client must deposit about HK$50,000 or sell shares.'], 'With 2× leverage, a 25% fall in the share price wipes out half of the client\'s own money. Brokers must explain the risk of forced sale in the margin client agreement.'],
      ['f', 'd38-margin'],
      ['f', 'margin-play'],
      ['h', 'Short selling'],
      ['p', 'Short selling, selling shares you do not own in the hope of buying them back cheaper, is allowed in Hong Kong only for designated securities, generally larger and more liquid stocks and ETFs. All short sales must be covered: the seller must have borrowed the shares, or have an arrangement to borrow them, before selling. Naked short selling is a criminal offence. Short sell orders must be flagged as such, and the tick rule prohibits short selling below the best current ask price, except for certain market makers. Investors whose net short position in a stock reaches the reporting threshold must report it to the SFC weekly, and the SFC publishes aggregated short positions.'],
      ['b', 'Securities borrowing and lending', 'Short sellers borrow shares from lenders such as pension funds and custodians, paying a borrowing fee and providing collateral. The lender keeps the economic benefit of dividends through manufactured payments but loses the vote while the shares are on loan. Hard-to-borrow stocks carry high fees and the risk that the lender recalls them.'],
      ['h', 'IPOs: from application to first trading day'],
      ['p', 'Hong Kong is regularly one of the world\'s largest IPO markets. A company that wants to list appoints a sponsor, which must be licensed for Type 6 corporate finance advice and is responsible for due diligence, and files an application with HKEX, which reviews it under the Listing Rules with the SFC. After approval the company publishes a prospectus and offers shares through an institutional placing, built by bookbuilding, and a smaller public offer for retail investors. Cornerstone investors may agree before launch to buy a fixed amount and hold it for at least six months.'],
      ['f', 'ipo-timeline'],
      ['p', 'If the public offer is heavily oversubscribed, a clawback moves shares from the placing to the public tranche under a scale set by the Listing Rules. Retail allotment follows a published basis: small applications are balloted, larger ones receive a smaller percentage. Banks and brokers offer IPO financing, so popular deals can be hundreds of times oversubscribed. On the day before listing, some brokers run a grey market. After listing, a stabilising manager may support the price for up to 30 days using an over-allotment option, the greenshoe, of up to 15% of the offer. HKEX\'s FINI platform has shortened the time between pricing and trading to two business days.'],
      ['f', 'd38-ipo'],
      ['w', 'Is the IPO financing worth it?', ['A client applies for 100 lots (50,000 shares) at HK$10, HK$500,000, using 10% of her own money and a HK$450,000 IPO loan at 4% for 7 days.', 'Interest = 450,000 × 4% × 7 ÷ 365 ≈ HK$345, plus a handling fee, say HK$100.', 'She is allotted 1,500 shares (3%). The shares open 20% higher, at HK$12.', 'Profit = 1,500 × HK$2 = HK$3,000, less HK$445 financing and about HK$60 of selling costs ≈ HK$2,500.'], 'If the shares had opened 20% lower, she would lose about HK$3,500. A broker must explain that IPO returns are not guaranteed and that financing costs are payable however few shares are allotted.'],
      ['h', 'Stock Connect and the mainland link'],
      ['p', 'Since 2014, Stock Connect has allowed Hong Kong and international investors to trade eligible mainland A shares (Northbound) and mainland investors to trade eligible Hong Kong shares (Southbound) through their local brokers. Southbound buying is now a major source of demand for Hong Kong stocks, especially high-dividend and technology names, and its daily net flow is watched closely by traders.'],
      ['f', 'd38-connect'],
      ['f', 'li-decay'],
      ['h', 'In practice: working at a broker'],
      ['p', 'A dealer takes client orders by phone or through the electronic platform, checks the client\'s buying power and any restrictions, enters the order, confirms executions and handles corrections. Every phone order must be recorded. A settlement officer reconciles trades with CCASS and the client ledger and chases failed settlements. A credit or margin controller monitors margin accounts each day and issues margin calls. Compliance watches for unusual trading, front running and wash trades.'],
      ['b', 'Workplace task', 'A client calls at 3:58 p.m.: “Buy 10,000 Tencent at market before the close.” Explain that there are no market orders in continuous trading; offer to enter an enhanced limit order a few ticks above the best ask, or an at-auction order for the closing auction. Confirm the price limit, quantity, stock code and account, read the order back, and record the call.'],
      ['b', 'HKSI exam focus', 'Paper 8 tests the structure of HKEX and its markets, trading sessions and order types, board lots and the spread table, trading costs, CCASS and T+2 settlement, margin financing, short selling rules, IPO procedures including clawback and stabilisation, Stock Connect, and the rules on client orders, contract notes and statements. Practise cost and margin calculations.']
    ],
    kw: [
      ['Hong Kong Exchanges and Clearing', '香港交易及結算所'], ['Main Board', '主板'], ['GEM', '創業板'], ['exchange participant', '交易所參與者'], ['central counterparty', '中央對手方'], ['CCASS', '中央結算及交收系統'], ['HKSCC Nominees', '香港中央結算（代理人）'], ['T+2 settlement', 'T+2 交收'],
      ['board lot', '每手股數'], ['odd lot', '碎股'], ['spread table', '價位表'], ['tick', '價位'], ['dual counter', '雙櫃台'],
      ['pre-opening session', '開市前時段'], ['continuous trading', '持續交易時段'], ['closing auction session', '收市競價交易時段'], ['at-auction order', '競價盤'], ['enhanced limit order', '增強限價盤'], ['special limit order', '特別限價盤'], ['best bid', '最佳買入價'], ['best ask', '最佳賣出價'], ['market impact', '市場衝擊'], ['volatility control mechanism', '市場波動調節機制'], ['trading halt', '短暫停牌'],
      ['brokerage', '佣金'], ['stamp duty', '印花稅'], ['transaction levy', '交易徵費'], ['trading fee', '交易費'], ['round trip', '一買一賣'],
      ['margin account', '孖展賬戶'], ['margin financing', '證券保證金融資'], ['margin ratio', '按倉比率'], ['loan-to-value', '貸款價值比率'], ['forced sale', '強制平倉'],
      ['short selling', '沽空'], ['designated securities', '指定證券'], ['covered short selling', '有擔保沽空'], ['naked short selling', '無擔保沽空'], ['tick rule', '提價規則'], ['short position reporting', '淡倉申報'], ['securities borrowing and lending', '證券借貸'],
      ['sponsor', '保薦人'], ['prospectus', '招股章程'], ['bookbuilding', '建立認購冊'], ['cornerstone investor', '基石投資者'], ['public offer', '公開發售'], ['placing', '配售'], ['oversubscription', '超額認購'], ['clawback', '回撥'], ['allotment', '分配'], ['ballot', '抽籤'], ['grey market', '暗盤'], ['stabilisation', '穩定價格'], ['over-allotment option', '超額配股權'], ['IPO financing', '新股孖展'],
      ['Stock Connect', '滬深港通'], ['Northbound', '北向'], ['Southbound', '南向'], ['front running', '搶先交易']
    ],
    kp: [
      'HKEX runs SEHK; HKSCC is the central counterparty; trades settle in CCASS on T+2; shares trade in board lots and spread-table ticks.',
      'Sessions: pre-opening auction, continuous trading (morning and afternoon), closing auction.',
      'Continuous trading uses enhanced and special limit orders; there are no market orders.',
      'Costs: brokerage + 0.1% stamp duty each side + small exchange, SFC and AFRC charges; a round trip is about 0.4% for a small retail trade.',
      'Margin call when loan ÷ market value exceeds the margin ratio; forced sale can follow; Type 8 licence for margin lending.',
      'Short selling: designated securities only, must be covered, tick rule, flag orders, report large positions.',
      'IPO: sponsor, prospectus, bookbuilding, cornerstones, clawback, ballot, stabilisation with a greenshoe of up to 15%.',
      'Stock Connect links Hong Kong with Shanghai and Shenzhen; Southbound flows matter for HK prices.'
    ],
    q: [
      ['Hong Kong stock trades normally settle:', 'On the trade day', 'Two business days after the trade (T+2)', 'One week after the trade', 1],
      ['Which order type is used in continuous trading on SEHK?', 'Market order', 'Enhanced limit order', 'At-auction order', 1],
      ['Stamp duty on a HK$100,000 Hong Kong stock purchase is:', 'HK$100', 'HK$130', 'HK$1,000', 0],
      ['Loan HK$500,000; margin ratio 60%. A margin call happens if market value falls below about:', 'HK$600,000', 'HK$833,333', 'HK$1,000,000', 1],
      ['Which licence does a broker need to provide securities margin financing?', 'Type 4', 'Type 8', 'Type 9', 1],
      ['Naked short selling in Hong Kong is:', 'Allowed for designated securities', 'A criminal offence', 'Allowed in the closing auction', 1],
      ['The tick rule prohibits short selling:', 'Below the best current ask price', 'Above the best bid', 'In the morning session', 0],
      ['When an IPO\'s public tranche is heavily oversubscribed, shares move from the placing to the public offer through:', 'A greenshoe', 'A clawback', 'Stabilisation', 1],
      ['The over-allotment option in a Hong Kong IPO is normally up to:', '5%', '15%', '30%', 1],
      ['Southbound Stock Connect lets:', 'HK investors buy A shares', 'Mainland investors buy eligible HK shares', 'HK investors buy US shares', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c38'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
