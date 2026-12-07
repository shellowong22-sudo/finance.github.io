// Deep chapter: Futures and Forwards (replaces the short version of chapter c10).
// Pricing by cost of carry, margin and mark-to-market, hedging with index futures, FX forwards, HKEX contracts, HKSI Paper 9.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  var hk = function (v) { return (v < 0 ? '−' : '') + 'HK$' + Math.abs(Math.round(v)).toLocaleString('en-US'); };

  FIG['d10-compare'] = { t: 'Forwards and futures compared',
    cap: 'Both lock in a price today for a trade in the future. The differences are in how they are traded, cleared and settled.',
    r: function () { return vzTable({ head: ['', 'Forward', 'Futures'], rows: [
      ['Where traded', 'over the counter (OTC), bank to client', 'on an exchange such as HKEX'],
      ['Terms', 'tailored: any amount, any date', 'standard contract size and expiry months'],
      ['Counterparty risk', 'on each other (reduced by collateral)', 'on the clearing house (HKCC for HKEX futures)'],
      ['Cash flows', 'usually settled at maturity', 'marked to market and settled every day'],
      ['Closing out', 'agree with the same bank', 'take the opposite position at any time'],
      ['Typical users', 'corporates hedging FX, banks', 'investors, traders, hedgers of indices and commodities'] ] }); } };

  FIG['d10-hkex'] = { t: 'Key HKEX futures contracts',
    cap: 'Contract sizes as set by HKEX; check the latest specifications and margin levels, which change with market volatility. Index futures are cash settled.',
    r: function () { return vzTable({ head: ['Contract', 'Size', 'One index point / tick worth'], rows: [
      ['Hang Seng Index futures', 'HK$50 × index', 'HK$50 per point'],
      ['Mini-Hang Seng Index futures', 'HK$10 × index', 'HK$10 per point'],
      ['Hang Seng China Enterprises Index futures', 'HK$50 × index', 'HK$50 per point'],
      ['Hang Seng TECH Index futures', 'HK$50 × index', 'HK$50 per point'],
      ['USD/CNH futures', 'US$100,000', 'RMB 10 per 0.0001'],
      ['Stock futures', 'a set number of shares, e.g. one board lot', 'depends on the stock'] ] }); } };

  FIG['d10-mtm'] = { t: 'Daily mark-to-market and a margin call',
    cap: 'Long 2 Hang Seng Index futures at 20,000 (HK$50 per point). Illustrative initial margin HK$100,000 and maintenance margin HK$80,000 per contract. When the account falls below maintenance (HK$160,000), the trader must top it back up to the initial level.',
    r: function () { var d = ['Open', 'Day 1', 'Day 2', 'Top-up', 'Day 3'], bal = [200000, 180000, 150000, 200000, 240000];
      return vzLine({ x: [0, 1, 2, 3, 4], xticks: [0, 1, 2, 3, 4], xfmt: function (i) { return d[i]; }, xlab: 'Settlement days', ylab: 'Margin account (HK$)', ymin: 120000, ymax: 260000,
        yfmt: function (v) { return Math.round(v / 1000) + 'k'; }, hfmt: hk, hx: function (i) { return d[i]; },
        series: [{ n: 'Margin balance', c: 1, v: bal }], hlines: [{ y: 160000, t: 'maintenance level', c: 4, left: true, below: true }, { y: 200000, t: 'initial margin', c: 5, left: true }],
        marks: [{ x: 2, y: 150000, t: 'margin call: pay HK$50,000', c: 4, dx: 6, dy: 16 }] }); } };

  FIG['d10-carry'] = { t: 'Fair value of an index future',
    cap: 'Theoretical futures price by days to expiry, for an index at 20,000. Move the sliders: when the interest rate is above the dividend yield the future trades above spot (contango); when dividends are higher it trades below (backwardation). The basis converges to zero at expiry.',
    ctl: [{ k: 'r', t: 'Interest rate', min: 0, max: 6, step: 0.25, v: 4, f: function (v) { return v + '%'; } }, { k: 'q', t: 'Dividend yield', min: 0, max: 6, step: 0.25, v: 3.5, f: function (v) { return v + '%'; } }],
    r: function (p) { var x = vrange(0, 360, 10); return vzLine({ x: x, xlab: 'Days to expiry', ylab: 'Futures price', xticks: [0, 90, 180, 270, 360], yfmt: function (v) { return Math.round(v).toLocaleString('en-US'); }, hfmt: function (v) { return v.toFixed(0); }, hx: function (d) { return d + ' days'; },
      series: [{ n: 'Spot index', c: 5, v: x.map(function () { return 20000; }) }, { n: 'Futures fair value', c: 1, v: x.map(function (d) { return 20000 * Math.exp((p.r - p.q) / 100 * d / 365); }) }] }); },
    out: function (p) { var F = 20000 * Math.exp((p.r - p.q) / 100 * 0.25);
      return 'Three months to expiry: fair value <b>' + F.toFixed(0) + '</b>, basis (spot − futures) <b>' + (20000 - F).toFixed(0) + '</b> points, worth <b>' + hk((F - 20000) * 50) + '</b> per contract.'; } };

  FIG['d10-hedge'] = { t: 'A beta hedge in a falling market',
    cap: 'HK$30 million portfolio, beta 1.2, hedged by selling 36 HSI futures at 20,000. If the index falls 5%, the futures gain offsets the portfolio loss, apart from basis risk and the portfolio not tracking its beta exactly.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return (v / 1e6).toFixed(1) + 'm'; }, steps: [{ n: 'Portfolio\nbefore', v: 30e6, t: 'total' }, { n: 'Stock loss\n(1.2 × −5%)', v: -1.8e6 }, { n: 'Futures gain\n36 × 1,000 × 50', v: 1.8e6 }, { n: 'Hedged\nvalue', t: 'total' }] }); } };

  FIG['d10-fx'] = { t: 'FX forward points: USD/HKD',
    cap: 'Spot USD/HKD 7.8000. When US dollar interest rates are above Hong Kong dollar rates, the forward rate is below spot (negative forward points): the higher-yielding currency trades at a forward discount. Illustrative rates: USD 4.3%, HKD 3.5%.',
    r: function () { var t = [1, 3, 6, 12]; return vzBars({ cats: t.map(function (m) { return m + 'M'; }), series: [{ n: 'Forward points (pips)', v: t.map(function (m) { var T = m / 12; return Math.round((7.8 * (1 + 0.035 * T) / (1 + 0.043 * T) - 7.8) * 10000); }) }], signColor: true, vfmt: function (v) { return String(v); } }); } };

  var DEEP = {
    t: 'Futures and Forwards', zh: '期貨與遠期合約', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 9', 'HKSI Paper 7'], roles: ['Markets', 'Risk', 'Banking & wealth', 'Operations'],
    sum: '深度版：遠期同期貨嘅分別、持有成本定價、基差、升水同貼水、保證金同每日按市值計價、追收保證金、用恒指期貨按 beta 對沖股票組合、外匯遠期點子（利率平價）、企業對沖例子、港交所主要合約（恒指、小型恒指、國指、科指、美元兌人民幣（香港）期貨）、結算所同風險，以及 SFC 第 2 類牌照、持倉限額同 HKSI Paper 9 考試重點。',
    s: [
      ['h', 'Locking in a price today'],
      ['p', 'A forward contract is an agreement to buy or sell an asset on a future date at a price fixed today. A futures contract does the same thing, but in a standard form traded on an exchange. The buyer is said to be long and gains if the price rises; the seller is short and gains if it falls. No money changes hands for the asset itself when the deal is struck, which is why derivatives give leverage: a small amount of margin controls a large exposure.'],
      ['p', 'People use futures and forwards for three reasons. Hedgers want to remove a risk they already have: an airline buying jet fuel, an exporter receiving US dollars, a fund manager worried about a market fall. Speculators take a view on prices. Arbitrageurs trade when the futures price moves away from its fair value relative to the underlying asset, and in doing so keep the two prices in line.'],
      ['f', 'futures-pay'],
      ['f', 'd10-compare'],
      ['h', 'Theory: the cost-of-carry model'],
      ['p', 'Why should a futures price differ from today\'s spot price? Consider two ways of owning an index portfolio in three months. You can buy the shares now, borrowing the money, and receive dividends along the way. Or you can buy a future now and pay at expiry. If both give the same position, they must cost the same, otherwise someone could buy the cheap one, sell the expensive one and lock in a riskless profit. The futures price must therefore equal the spot price plus the cost of financing minus the income you give up.'],
      ['m', 'F = S × e^((r − q) × T)   or, with simple rates, F ≈ S × (1 + (r − q) × T)', 'S = spot price, r = interest rate, q = dividend yield (or other income, such as a bond coupon), T = time to expiry in years. For commodities, storage costs are added and the “convenience yield” of holding the physical asset is subtracted.'],
      ['w', 'Fair value of an HSI future', ['The Hang Seng Index is at 20,000. The three-month interest rate is 4.0% and the expected dividend yield 3.5%.', 'F = 20,000 × e^((0.040 − 0.035) × 0.25) = 20,000 × 1.00125 = 20,025.', 'The basis, spot minus futures, is −25 points; one HSI contract is worth HK$50 per point, so the carry is worth HK$1,250 per contract.', 'If the future traded at 20,100, an arbitrageur could sell futures and buy the shares, earning about 75 points less trading costs.'], 'In practice, Hong Kong index futures often trade below fair value around the dividend season (May to September), when many large companies pay dividends. Traders adjust for the exact dividends expected before expiry.'],
      ['f', 'd10-carry'],
      ['p', 'When the futures price is above spot, the market is in contango; when it is below, it is in backwardation. As expiry approaches, the time left falls to zero and the futures price converges with the spot price. Basis risk is the risk that the basis moves unexpectedly, so that a hedge does not offset the original exposure exactly.'],
      ['h', 'Margin and daily mark-to-market'],
      ['p', 'Futures are guaranteed by a clearing house. For HKEX futures this is HKFE Clearing Corporation (HKCC). The clearing house becomes the buyer to every seller and the seller to every buyer, so traders do not need to worry about each other\'s credit. To protect itself, it requires initial margin when a position is opened and settles gains and losses every day, a process called mark-to-market. If losses take the account below the maintenance margin, the broker issues a margin call and the client must pay in more cash, usually back up to the initial level, or the position may be closed out.'],
      ['w', 'Following a margin account', ['A client buys 2 HSI futures at 20,000. Illustrative initial margin is HK$100,000 per contract, so the account holds HK$200,000. Maintenance margin is HK$80,000 per contract, or HK$160,000.', 'Day 1 settlement price 19,800: loss = 200 points × HK$50 × 2 = HK$20,000; balance HK$180,000.', 'Day 2 settlement price 19,500: loss = 300 × 50 × 2 = HK$30,000; balance HK$150,000, below HK$160,000.', 'Margin call: the client pays HK$50,000 to restore HK$200,000.', 'Day 3 settlement price 19,900: gain = 400 × 50 × 2 = HK$40,000; balance HK$240,000, and the excess can be withdrawn.'], 'Each contract controls 20,000 × HK$50 = HK$1 million of index exposure for HK$100,000 of margin, leverage of 10 times. A 10% fall would wipe out the entire initial margin.'],
      ['f', 'd10-mtm'],
      ['f', 'margin'],
      ['f', 'leverage-play'],
      ['h', 'Hong Kong futures in practice'],
      ['p', 'HKEX lists futures on the Hang Seng Index, the Hang Seng China Enterprises Index, the Hang Seng TECH Index, individual stocks, interest rates, currencies such as USD/CNH, and commodities. Index futures trade in a day session and an after-hours session, are cash settled, and expire on the business day before the last business day of the contract month. The final settlement price is based on the average of index quotations taken at regular intervals on the last trading day, which reduces the risk of manipulation at the close.'],
      ['f', 'd10-hkex'],
      ['h', 'Hedging an equity portfolio'],
      ['p', 'A fund manager who expects a short-term fall but does not want to sell shares, perhaps because of trading costs or tax in other markets, can sell index futures instead. Because a portfolio may be more or less volatile than the index, the number of contracts is adjusted by the portfolio\'s beta.'],
      ['m', 'Number of contracts = β × portfolio value ÷ (futures price × contract multiplier)', 'To reduce beta from β₁ to a target β₂, sell (β₁ − β₂) × V ÷ (F × multiplier) contracts.'],
      ['w', 'Hedge a Hong Kong equity portfolio', ['Portfolio HK$30 million with beta 1.2; HSI futures at 20,000; multiplier HK$50.', 'Contracts = 1.2 × 30,000,000 ÷ (20,000 × 50) = 36,000,000 ÷ 1,000,000 = 36 contracts. Sell 36.', 'The index falls 5% (1,000 points). Expected portfolio loss = 1.2 × 5% × 30m = HK$1.8 million.', 'Futures gain = 36 × 1,000 × 50 = HK$1.8 million.'], 'The hedge removes market risk but keeps stock-specific risk: if the manager\'s shares fall more than beta predicts, the hedge will not cover all of the loss. To halve the beta to 0.6, the manager would sell 18 contracts.'],
      ['f', 'd10-hedge'],
      ['p', 'Most liquidity sits in the nearest contract month, so a hedge that must last longer than a month is rolled: shortly before expiry the hedger buys back the expiring contract and sells the next one. The price difference between the two months, the calendar spread, is a cost or a gain of the roll and depends on interest rates and dividends expected between the two dates. Operations and risk teams keep a roll calendar so that no position expires by accident and no hedge disappears overnight.'],
      ['p', 'Speculators use the same contracts in the other direction. A trader who expects the index to fall after weak economic data can sell one Mini-HSI future (HK$10 per point) instead of an HSI future, to keep the position small. If the index falls 300 points, the gain is HK$3,000; if it rises 300 points, the loss is the same. Good traders decide the stop-loss level and the position size before entering the trade, not after.'],
      ['f', 'hedge-oil'],
      ['h', 'FX forwards: interest rate parity'],
      ['p', 'Currency forwards are the most widely used derivatives in Hong Kong\'s corporate world. Importers, exporters and investors use them to fix an exchange rate for a future payment. The forward rate is set by the interest rates of the two currencies, not by anyone\'s forecast: if one currency pays higher interest, it must trade at a discount in the forward market, otherwise investors could earn a riskless profit by borrowing one currency and depositing the other. This is covered interest rate parity.'],
      ['m', 'Forward = spot × (1 + r_quote × T) ÷ (1 + r_base × T)', 'For USD/HKD, USD is the base currency and HKD the quote currency. The difference between forward and spot, in units of 0.0001 (pips), is quoted as forward points.'],
      ['w', 'A Hong Kong importer hedges a US dollar payment', ['A Hong Kong trading company must pay US$1 million in three months. Spot USD/HKD is 7.8000; three-month USD rate 4.3%, HKD rate 3.5%.', 'Forward = 7.8000 × (1 + 0.035 × 0.25) ÷ (1 + 0.043 × 0.25) = 7.7846, forward points −154.', 'The company buys US$1 million forward at 7.7846 and knows its cost now: HK$7,784,600.', 'If HIBOR rises above US rates, the points turn positive and the forward would be above spot.'], 'Because the Hong Kong dollar is linked to the US dollar between 7.75 and 7.85, USD/HKD forward points mainly reflect the HIBOR–SOFR gap. For currencies without a peg, such as the renminbi or the yen, hedging removes real exchange-rate risk, and a treasurer must explain any gain or loss on the hedge to management.'],
      ['f', 'd10-fx'],
      ['h', 'Risks, controls and regulation'],
      ['p', 'Leverage cuts both ways: losses can exceed the margin deposited, and clients must be told this clearly. Liquidity risk arises when markets gap, as they did in Hong Kong in several sharp sell-offs, and stop-loss orders cannot be executed at the planned price. Operational risk includes trading the wrong contract month or failing to roll a hedge before expiry. Firms monitor positions against limits, stress test client accounts and follow up margin calls the same day.'],
      ['p', 'Dealing in futures contracts for clients in Hong Kong requires an SFC Type 2 licence, and advising on them a Type 5 licence. HKEX and the SFC impose position limits and large open position reporting so that no single trader can dominate a contract. Futures are derivative products, so intermediaries must check that a client has knowledge of derivatives before a transaction, under the SFC\'s rules on complex and derivative products.'],
      ['b', 'Workplace task', 'A corporate client asks: “Why is your 12-month USD/HKD forward 7.7402 when spot is 7.8000? Are you predicting the HKD will strengthen?” Answer: “No. The forward reflects the interest rate difference: USD rates are about 0.8% above HKD rates, worth about 598 pips over a year. Locking in 7.7402 fixes your cost; it is not a forecast.”'],
      ['b', 'HKSI exam focus', 'Paper 9 tests the features of futures and forwards, the role of the clearing house, initial and maintenance margin, mark-to-market calculations, cost-of-carry pricing, basis, hedging with index futures, and the SFC licensing and conduct rules for derivatives. Practise calculating daily profit and loss in index points and dollars.']
    ],
    kw: [
      ['forward contract', '遠期合約'], ['futures contract', '期貨合約'], ['long position', '好倉'], ['short position', '淡倉'], ['underlying asset', '相關資產'], ['leverage', '槓桿'],
      ['hedger', '對沖者'], ['speculator', '投機者'], ['arbitrageur', '套戥者'], ['over the counter', '場外交易'],
      ['cost of carry', '持有成本'], ['fair value', '理論價'], ['basis', '基差'], ['basis risk', '基差風險'], ['contango', '期貨升水'], ['backwardation', '期貨貼水'], ['convergence', '收斂'], ['convenience yield', '便利收益'],
      ['clearing house', '結算所'], ['initial margin', '按金（初始保證金）'], ['maintenance margin', '維持保證金'], ['mark-to-market', '按市值計價'], ['margin call', '追收保證金'], ['settlement price', '結算價'], ['close out', '平倉'],
      ['Hang Seng Index futures', '恒生指數期貨'], ['contract multiplier', '合約乘數'], ['index point', '指數點'], ['cash settled', '現金結算'], ['contract month', '合約月份'], ['after-hours trading', '收市後交易時段'], ['roll', '轉倉'], ['calendar spread', '跨月價差'], ['stop-loss', '止蝕'],
      ['beta hedge', 'Beta 對沖'], ['hedge ratio', '對沖比率'], ['FX forward', '外匯遠期'], ['forward points', '遠期點子'], ['interest rate parity', '利率平價'], ['pip', '點子'],
      ['position limit', '持倉限額'], ['large open position', '大額未平倉合約'], ['derivative product', '衍生產品']
    ],
    kp: [
      'Forwards are OTC and tailored; futures are exchange-traded, standardised, cleared and marked to market daily.',
      'Cost of carry: F = S × e^((r − q)T); arbitrage keeps futures close to fair value.',
      'Contango: futures above spot; backwardation: below; the basis converges to zero at expiry.',
      'The clearing house (HKCC) guarantees trades; initial margin, maintenance margin and margin calls control risk.',
      'One HSI future = HK$50 per point; leverage magnifies gains and losses.',
      'Contracts to hedge = β × V ÷ (F × multiplier); the hedge removes market risk, not stock-specific risk.',
      'FX forwards follow interest rate parity; forward points reflect rate differences, not forecasts.',
      'Type 2 licence for dealing in futures; position limits, reporting and derivative-knowledge checks apply.'
    ],
    q: [
      ['Which statement about futures is correct?', 'They are tailored contracts between two banks', 'They are standardised, exchange-traded and marked to market daily', 'They have no counterparty protection', 1],
      ['Index 20,000; r = 4%; dividend yield 3.5%; three months. Fair value is closest to:', '19,975', '20,025', '20,800', 1],
      ['Futures priced above spot describe:', 'Backwardation', 'Contango', 'Convergence', 1],
      ['A trader is long 2 HSI futures. The settlement price falls 200 points. The loss is:', 'HK$10,000', 'HK$20,000', 'HK$400', 1],
      ['When a margin account falls below the maintenance level, the client must usually:', 'Top it up to the initial margin', 'Top it up to the maintenance margin only', 'Do nothing until expiry', 0],
      ['Portfolio HK$30m, beta 1.2, HSI futures at 20,000 (HK$50 per point). Contracts to sell for a full hedge:', '30', '36', '60', 1],
      ['A beta hedge with index futures removes mainly:', 'Stock-specific risk', 'Market risk', 'Currency risk', 1],
      ['USD interest rates are above HKD rates. The USD/HKD forward rate is:', 'Above spot', 'Below spot', 'Equal to spot', 1],
      ['Who guarantees HKEX futures trades?', 'The SFC', 'HKFE Clearing Corporation', 'The client\'s bank', 1],
      ['Dealing in futures contracts for clients in Hong Kong requires an SFC licence for:', 'Type 1', 'Type 2', 'Type 9', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c10'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
