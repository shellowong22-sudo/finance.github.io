// Deep chapter: Central Banks, Interest Rates and the Hong Kong Dollar (replaces the short version of chapter c3).
// Monetary policy and transmission, the Linked Exchange Rate System in depth, Aggregate Balance, HIBOR, Base Rate, carry trades, FX quoting and cross rates.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  FIG['d3-cb'] = { t: 'Central banks that move Hong Kong markets',
    cap: 'Hong Kong has no independent interest-rate policy because of the peg, but it feels the decisions of all three.',
    r: function () { return vzTable({ head: ['Central bank', 'Main policy rate', 'Other tools', 'Why it matters for HK'], rows: [
      ['US Federal Reserve', 'federal funds target range', 'balance sheet (QE/QT), forward guidance', 'HKD rates follow USD rates through the peg'],
      ['People\'s Bank of China', '7-day reverse repo rate; loan prime rate', 'reserve requirement ratio, lending facilities, CNY fixing', 'mainland growth, CNH liquidity, HK-listed China stocks'],
      ['Hong Kong Monetary Authority', 'Base Rate (set by formula)', 'Convertibility Undertakings, Exchange Fund paper, Discount Window', 'keeps USD/HKD between 7.75 and 7.85'] ] }); } };

  FIG['d3-monbase'] = { t: 'Hong Kong\'s Monetary Base',
    cap: 'Under the currency board, every part of the Monetary Base is fully backed by US dollar reserves at about 7.80. The Aggregate Balance, the banks\' clearing balances at the HKMA, is the small part that changes when the Convertibility Undertakings are triggered. Shares are illustrative.',
    r: function () { return vzDonut({ center: 'Monetary Base', parts: [{ n: 'Certificates of Indebtedness (banknotes)', v: 34, c: 1 }, { n: 'Exchange Fund Bills and Notes', v: 60, c: 2 }, { n: 'Aggregate Balance', v: 3, c: 4 }, { n: 'Government notes and coins', v: 3, c: 5 }] }); } };

  FIG['d3-weak'] = { t: 'When the weak-side Convertibility Undertaking is triggered',
    cap: 'If USD/HKD reaches 7.85, banks can sell HKD to the HKMA for US dollars at that rate. Hong Kong dollar liquidity shrinks and HIBOR rises until holding HKD becomes attractive again. The strong side works the other way at 7.75.',
    r: function () { return vzFlow({ id: 'wk', h: 210, nodes: [
      { id: 'a', x: 0, y: 6, w: 124, h: 66, t: 'HIBOR < USD rates', s: 'investors sell HKD\nfor USD (carry trade)' },
      { id: 'b', x: 138, y: 6, w: 124, h: 66, t: 'USD/HKD hits 7.85', s: 'banks sell HKD\nto the HKMA', c: 4 },
      { id: 'c', x: 276, y: 6, w: 124, h: 66, t: 'Aggregate Balance falls', s: 'less HKD in\nthe banking system', c: 5 },
      { id: 'd', x: 138, y: 134, w: 124, h: 66, t: 'HIBOR rises', s: 'carry trade less\nattractive', c: 2 }],
      edges: [{ a: 'a', b: 'b', t: 'pressure' }, { a: 'b', b: 'c', t: 'US$ paid out' }, { a: 'c', b: 'd', t: 'tighter liquidity' }, { a: 'd', b: 'a', t: 'gap narrows' }] }); } };

  FIG['d3-ab'] = { t: 'Liquidity and HIBOR: the basic relationship',
    cap: 'Stylised. When the Aggregate Balance is large, banks have plenty of HKD and one-month HIBOR sits well below USD rates; when it shrinks, HIBOR rises towards USD rates. Other factors (IPO subscriptions, dividend season, quarter-ends) cause short spikes.',
    r: function () { var pts = [[10, 4.8], [25, 4.6], [45, 4.3], [80, 3.6], [120, 2.8], [180, 1.8], [250, 1.0], [350, 0.5], [450, 0.3]];
      return vzScatter({ xlab: 'Aggregate Balance (HK$ billion)', ylab: 'One-month HIBOR (%)', pts: pts.map(function (p, i) { return { n: i === 0 ? 'very tight' : (i === pts.length - 1 ? 'flush' : ''), x: p[0], y: p[1], c: i < 3 ? 4 : (i > 5 ? 3 : 1) }; }), curve: pts.map(function (p) { return [p[0], p[1]]; }) }); } };

  FIG['d3-base'] = { t: 'How the HKMA sets the Base Rate',
    cap: 'The Base Rate is the rate for borrowing overnight HKD from the HKMA\'s Discount Window. It is the higher of (a) the lower end of the US federal funds target range plus 50 basis points, and (b) the average of the five-day moving averages of overnight and one-month HIBOR. Move the sliders.',
    ctl: [{ k: 'f', t: 'Fed funds target, lower end', min: 0, max: 5.5, step: 0.25, v: 4.25, f: function (v) { return v.toFixed(2) + '%'; } }, { k: 'h', t: 'Average HIBOR (overnight & 1-month)', min: 0, max: 6, step: 0.1, v: 3.9, f: function (v) { return v.toFixed(1) + '%'; } }],
    r: function (p) { var a = p.f + 0.5, b = p.h; return vzBars({ cats: ['Fed lower end + 0.5%', 'HIBOR average', 'Base Rate'], series: [{ n: 'Rate (%)', v: [a, b, Math.max(a, b)] }], vfmt: function (v) { return v.toFixed(2) + '%'; }, yfmt: function (v) { return v.toFixed(1) + '%'; } }); },
    out: function (p) { var a = p.f + 0.5, b = p.h; return 'Base Rate = max(' + a.toFixed(2) + '%, ' + b.toFixed(2) + '%) = <b>' + Math.max(a, b).toFixed(2) + '%</b>' + (a >= b ? ', set by the Fed formula.' : ', set by HIBOR.'); } };

  FIG['d3-fxq'] = { t: 'Reading FX quotes',
    cap: 'In a quote such as USD/HKD 7.8010/7.8020, the first currency is the base and the second the quote currency. The bank buys the base currency at the bid (left) and sells it at the ask (right). Illustrative rates.',
    r: function () { return vzTable({ head: ['Pair', 'Bid / Ask', 'Meaning', 'Pip'], rows: [
      ['USD/HKD', '7.8010 / 7.8020', 'HK$ per US$1', '0.0001'],
      ['EUR/USD', '1.0798 / 1.0802', 'US$ per €1', '0.0001'],
      ['USD/JPY', '149.95 / 150.05', '¥ per US$1', '0.01'],
      ['USD/CNH', '7.2490 / 7.2510', 'offshore yuan per US$1', '0.0001'],
      ['EUR/HKD (cross)', '8.4235 / 8.4277', 'HK$ per €1, derived from the two USD pairs', '0.0001'] ] }); } };

  var DEEP = {
    t: 'Central Banks, Interest Rates and the Hong Kong Dollar', zh: '中央銀行、利率與港元', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 1'], roles: ['Markets', 'Banking & wealth', 'Risk', 'Research'],
    sum: '深度版：中央銀行目標同工具（政策利率、公開市場操作、量化寬鬆／緊縮）、利率傳導，聯繫匯率制度詳解（貨幣發行局、負債證明書、強方同弱方兌換保證、貨幣基礎、總結餘、貼現窗、基本利率公式），HIBOR 同最優惠利率點樣影響按揭同銀行息差，套息交易同 2022–23 年弱方、2025 年強方觸發，外匯報價、點子、交叉匯率、離岸人民幣，以及交易室同銀行工作任務。',
    s: [
      ['h', 'What central banks do'],
      ['p', 'Most central banks aim for low and stable inflation, and many also care about employment and financial stability. Their main tool is a short-term policy interest rate: by changing the rate at which banks can borrow or deposit overnight, they influence all other rates in the economy. Open market operations, buying or selling government securities or lending through repurchase agreements, keep market rates close to the policy rate. In crises, central banks have also bought large amounts of bonds, quantitative easing, to push down long-term rates, and later reduced their holdings, quantitative tightening.'],
      ['f', 'd3-cb'],
      ['p', 'Policy works through several channels. Lower rates make borrowing cheaper and saving less attractive, lift asset prices, and usually weaken the currency, which helps exporters. The effect on inflation takes a year or more. Markets try to anticipate every move: traders watch inflation data, employment reports and central bankers\' speeches, and price the expected path of rates into futures and the yield curve.'],
      ['f', 'rate-chain'],
      ['h', 'Hong Kong\'s choice: the Linked Exchange Rate System'],
      ['p', 'Since 17 October 1983, the Hong Kong dollar has been linked to the US dollar at about 7.80. The system is a currency board: the Monetary Base is fully backed by US dollar assets held in the Exchange Fund. The three note-issuing banks, HSBC, Standard Chartered and Bank of China (Hong Kong), may issue banknotes only by paying US dollars to the HKMA at 7.80 in exchange for Certificates of Indebtedness. The price of this stability is that Hong Kong cannot set its own interest rates: they must broadly follow US rates, whatever the local economy needs.'],
      ['f', 'peg-band'],
      ['p', 'Since 2005 the HKMA has given two Convertibility Undertakings. At the strong side, 7.75, it will buy US dollars and sell Hong Kong dollars to banks; at the weak side, 7.85, it will sell US dollars and buy Hong Kong dollars. Between 7.75 and 7.85 the rate moves freely with market forces. Because the HKMA always stands ready at the edges, and the Exchange Fund holds several times the Monetary Base in foreign reserves, attacks on the peg are very expensive.'],
      ['m', 'Change in Aggregate Balance = ± US dollar amount × 7.75 or 7.85', 'When the weak side is triggered, the HKMA buys HKD and the Aggregate Balance falls; when the strong side is triggered, the HKMA sells HKD and it rises. The interest-rate effect is automatic.'],
      ['f', 'd3-monbase'],
      ['h', 'How the automatic adjustment works'],
      ['p', 'Suppose Hong Kong dollar interest rates are well below US rates. Investors borrow Hong Kong dollars cheaply and buy US dollars to earn the higher yield, a carry trade. Selling HKD pushes USD/HKD up to 7.85. Banks then sell HKD to the HKMA, the Aggregate Balance, the money banks hold at the HKMA for interbank settlement, shrinks, and Hong Kong dollar liquidity tightens. HIBOR rises until the interest gap is small enough to stop the outflow. No one decides to raise rates; the currency board does it automatically.'],
      ['f', 'd3-weak'],
      ['w', 'A weak-side trigger', ['USD/HKD reaches 7.85. Banks sell HK$785 million to the HKMA in exchange for US$100 million.', 'The Aggregate Balance falls by HK$785 million.', 'Repeated over many weeks, as in 2022–23 when US rates rose quickly, the Aggregate Balance fell from over HK$300 billion to under HK$50 billion.', 'One-month HIBOR, which had been far below US rates, rose to around 4–5%, much closer to SOFR.'], 'For Hong Kong households this meant higher mortgage payments on HIBOR-linked loans, up to the prime-rate cap. For banks it meant wider net interest margins on loans priced off HIBOR and prime.'],
      ['p', 'The strong side works in reverse. In May 2025, strong demand for Hong Kong dollars, linked to equity inflows and dividend payments, pushed USD/HKD to 7.75. The HKMA sold Hong Kong dollars repeatedly, adding well over HK$100 billion to the Aggregate Balance, and short-term HIBOR fell close to zero, before the carry trade pushed the currency back towards the weak side.'],
      ['f', 'd3-ab'],
      ['h', 'HIBOR, the Base Rate and prime'],
      ['p', 'HIBOR, the Hong Kong Interbank Offered Rate, is the benchmark for short-term HKD rates, fixed every business day for tenors from overnight to twelve months. Its main drivers are US rates and HKD liquidity, but it also moves with seasonal demand for cash: large IPO subscriptions, dividend season in the summer, quarter-ends and the run-up to Lunar New Year can all push short-term HIBOR up for days. The HKMA\'s Base Rate is set by a formula and serves as the rate for the Discount Window, where banks can borrow overnight against Exchange Fund paper.'],
      ['m', 'Base Rate = higher of (lower end of the Fed funds target range + 0.5%) and (average of the five-day moving averages of overnight and one-month HIBOR)', 'When the Fed moves, the HKMA\'s Base Rate usually moves the same day.'],
      ['w', 'Set the Base Rate', ['The Fed\'s target range is 4.25–4.50%; the lower end is 4.25%.', 'Formula (a): 4.25% + 0.50% = 4.75%.', 'Formula (b): the five-day moving averages of overnight and one-month HIBOR average 3.90%.', 'Base Rate = higher of 4.75% and 3.90% = 4.75%.'], 'Banks\' prime rates, also called best lending rates, are set by each bank and change much less often than HIBOR. When the Fed cuts, analysts watch whether the large banks also cut prime, because millions of mortgages are linked to it.'],
      ['f', 'd3-base'],
      ['f', 'h-plan'],
      ['f', 'rate-winners'],
      ['h', 'How rates move Hong Kong assets'],
      ['p', 'Because Hong Kong imports US monetary policy, a change in the Fed\'s outlook ripples through every local asset class. Higher rates lower bond prices and raise the discount rate used to value shares, and they hit sectors whose value depends on long, stable cash flows hardest: REITs, utilities and property developers. Banks usually benefit, at least at first, because loans reprice faster than deposits. Property prices are particularly sensitive, since most buyers borrow and mortgage rates are tied to HIBOR or prime. Analysts therefore talk about the “rate cycle” as one of the main drivers of the Hang Seng Index.'],
      ['w', 'What a lower HIBOR means for a borrower', ['A family has a HK$4 million H-plan mortgage with 25 years left, at one-month HIBOR + 1.3%.', 'With HIBOR at 2.8%, the rate is 4.1% and the instalment is HK$21,335 a month.', 'If HIBOR falls to 2.05%, the rate is 3.35% and the instalment falls to HK$19,705.', 'Saving: HK$1,630 a month, about HK$19,600 a year.'], 'If HIBOR rose instead, the cap at prime minus 1.75% would limit how far the rate could go. Explaining both the floating rate and the cap is the core of a mortgage officer\'s conversation with customers.'],
      ['h', 'The foreign exchange market'],
      ['p', 'The FX market is the largest financial market in the world, and Hong Kong is one of its main centres, especially for US dollar, Hong Kong dollar and offshore renminbi trading. A currency pair is quoted as base/quote: USD/HKD 7.8010/7.8020 means the bank buys one US dollar for HK$7.8010 and sells one for HK$7.8020. The smallest standard price step is the pip, 0.0001 for most pairs and 0.01 for yen pairs. Spot trades settle two business days after the trade date (T+2) for most pairs.'],
      ['f', 'd3-fxq'],
      ['m', 'Cross rate: EUR/HKD = EUR/USD × USD/HKD;  bid = bid × bid, ask = ask × ask', 'When the two pairs share USD as quote and base respectively, multiply. When USD is the base of both pairs, divide: HKD/JPY = USD/JPY ÷ USD/HKD.'],
      ['w', 'Price a cross rate for a client', ['A client wants to buy €1 million and pay in Hong Kong dollars.', 'EUR/USD 1.0798/1.0802; USD/HKD 7.8010/7.8020.', 'The bank sells EUR (client buys), so use the ask side: 1.0802 × 7.8020 = 8.4277.', 'Cost to the client: €1,000,000 × 8.4277 = HK$8,427,700.', 'At mid-rates (1.0800 × 7.8015 = 8.4256) the cost would be HK$8,425,600; the spread is about HK$2,100.'], 'Retail clients pay wider spreads than this. A private-bank RM who explains the spread transparently, rather than calling the trade “free of commission”, meets the disclosure standards regulators expect.'],
      ['p', 'The renminbi trades in two markets. CNY is the onshore currency, managed by the People\'s Bank of China around a daily central parity fixing within a trading band. CNH is the offshore renminbi traded freely in Hong Kong and other centres. The two usually trade close together, but CNH can move away from CNY when offshore liquidity is tight or when markets expect a policy change. Hong Kong is the largest offshore renminbi centre, with large RMB deposits, dim sum bonds and RMB-traded shares.'],
      ['p', 'Exchange rates in floating markets are driven by interest-rate differences, growth, trade balances, capital flows, risk appetite and central bank action. No model predicts them reliably in the short run, so corporate clients usually hedge rather than speculate: forwards and FX swaps, explained in the futures and forwards chapter, let them fix rates for future payments.'],
      ['h', 'In practice: rates and FX at work'],
      ['p', 'A treasury dealer at a Hong Kong bank manages the bank\'s HKD liquidity each day, watching the Aggregate Balance, HIBOR fixings and large expected flows such as IPO refunds. An FX salesperson quotes rates to corporate clients and explains hedging. An economist writes about the peg and the outlook for HIBOR. A mortgage officer explains to customers how a Fed decision will change their instalments. Each of them must be able to explain the peg clearly, because clients ask about it whenever markets are nervous.'],
      ['b', 'Workplace task', 'A client asks: “The Fed has cut rates by 0.25%. Will my H-plan mortgage payment fall?” Answer: “Probably, but not automatically. Your rate is one-month HIBOR plus 1.3%, capped at prime minus 1.75%. HIBOR usually follows US rates, but it also depends on HKD liquidity, so it may fall less, or more, than 0.25%. Your cap only changes if the bank cuts its prime rate.”'],
      ['b', 'HKSI exam focus', 'Know the roles of the HKMA and the Exchange Fund, how the Linked Exchange Rate System and the Convertibility Undertakings work, why HKD rates follow USD rates, and the meaning of HIBOR, the Base Rate and the prime rate. Be able to read FX quotes, calculate a cross rate, and explain how interest rates affect bond prices, mortgages and bank profits.']
    ],
    kw: [
      ['central bank', '中央銀行'], ['monetary policy', '貨幣政策'], ['policy rate', '政策利率'], ['open market operations', '公開市場操作'], ['repurchase agreement', '回購協議'], ['quantitative easing', '量化寬鬆'], ['quantitative tightening', '量化緊縮'], ['forward guidance', '前瞻指引'], ['transmission', '傳導'],
      ['Federal Reserve', '美國聯儲局'], ['federal funds rate', '聯邦基金利率'], ['People\'s Bank of China', '中國人民銀行'], ['loan prime rate', '貸款市場報價利率'], ['reserve requirement ratio', '存款準備金率'],
      ['Linked Exchange Rate System', '聯繫匯率制度'], ['currency board', '貨幣發行局制度'], ['Exchange Fund', '外匯基金'], ['note-issuing bank', '發鈔銀行'], ['Certificate of Indebtedness', '負債證明書'], ['Convertibility Undertaking', '兌換保證'], ['strong side', '強方'], ['weak side', '弱方'],
      ['Monetary Base', '貨幣基礎'], ['Aggregate Balance', '總結餘'], ['Discount Window', '貼現窗'], ['Base Rate', '基本利率'], ['HIBOR', '香港銀行同業拆息'], ['SOFR', '有擔保隔夜融資利率'], ['prime rate', '最優惠利率'], ['liquidity', '流動性'], ['carry trade', '套息交易'],
      ['foreign exchange', '外匯'], ['currency pair', '貨幣對'], ['base currency', '基礎貨幣'], ['quote currency', '報價貨幣'], ['bid', '買入價'], ['ask', '賣出價'], ['spread', '差價'], ['pip', '點子'], ['cross rate', '交叉匯率'], ['spot', '即期'],
      ['CNY', '在岸人民幣'], ['CNH', '離岸人民幣'], ['central parity', '中間價'], ['offshore renminbi centre', '離岸人民幣中心'], ['net interest margin', '淨息差']
    ],
    kp: [
      'Central banks steer short-term rates with a policy rate and open market operations; QE and QT work on long-term rates.',
      'The HKD has been linked to the USD since 1983 under a currency board; the Monetary Base is fully backed by USD.',
      'Convertibility Undertakings at 7.75 (strong side) and 7.85 (weak side) keep USD/HKD in the band.',
      'Weak-side triggers shrink the Aggregate Balance and push HIBOR up; strong-side triggers do the reverse.',
      'Base Rate = higher of Fed lower end + 0.5% and the HIBOR average; prime rates are set by each bank.',
      'HIBOR also spikes with IPOs, dividend season, quarter-ends and Lunar New Year; it drives H-plan mortgages and bank margins.',
      'FX quotes are base/quote, bid/ask; cross rates multiply or divide the USD pairs; spreads are a cost to disclose.',
      'CNY is onshore and managed; CNH is offshore and traded freely, with Hong Kong as the largest centre.'
    ],
    q: [
      ['Under the Linked Exchange Rate System, the HKD is linked to:', 'The renminbi', 'The US dollar', 'A basket of currencies', 1],
      ['The HKMA\'s weak-side Convertibility Undertaking is at:', '7.75', '7.80', '7.85', 2],
      ['When the weak side is triggered, the Aggregate Balance:', 'Rises', 'Falls', 'Is unchanged', 1],
      ['Banks sell HKD for US$100 million at 7.85. The Aggregate Balance changes by:', '−HK$785 million', '+HK$785 million', '−HK$100 million', 0],
      ['A carry trade that sells HKD for USD happens mainly when:', 'HIBOR is well below US rates', 'HIBOR is above US rates', 'USD/HKD is at 7.75', 0],
      ['The Fed\'s target range is 4.25–4.50% and the HIBOR average is 3.9%. The Base Rate is:', '3.90%', '4.50%', '4.75%', 2],
      ['Which banks issue Hong Kong banknotes?', 'All licensed banks', 'HSBC, Standard Chartered and Bank of China (Hong Kong)', 'Only the HKMA', 1],
      ['In the quote USD/HKD 7.8010/7.8020, a client buying US dollars pays:', '7.8010', '7.8015', '7.8020', 2],
      ['EUR/USD ask 1.0802 and USD/HKD ask 7.8020. The EUR/HKD ask is about:', '8.4277', '7.2230', '0.1384', 0],
      ['CNH refers to:', 'Renminbi traded onshore in mainland China', 'Renminbi traded offshore, for example in Hong Kong', 'A Hong Kong dollar index', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c3'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
