// Deep chapter: Option Pricing and the Greeks (replaces the short version of chapter c23).
// Binomial intuition, Black–Scholes, put–call parity, Greeks, delta hedging, implied volatility, HKEX options, warrants and CBBCs.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  function N(x) { return typeof vncdf === 'function' ? vncdf(x) : 0.5 * (1 + Math.tanh(Math.sqrt(Math.PI / 8) * x * 1.0)); }
  function d1(S, K, T, r, s) { return (Math.log(S / K) + (r + s * s / 2) * T) / (s * Math.sqrt(T)); }

  FIG['d23-binom'] = { t: 'One-step binomial model',
    cap: 'Stock at 100 can go to 120 or 80. A call with strike 100 pays 20 or 0. Holding 0.5 shares and borrowing 40 gives exactly the same payoff, so the call must cost 0.5 × 100 − 40 = 10 (interest rate zero for simplicity). No view on the probability of “up” is needed.',
    r: function () { return vzFlow({ id: 'bn', h: 200, nodes: [
      { id: 's', x: 0, y: 70, w: 120, h: 62, t: 'Today', s: 'stock 100\ncall = ?' },
      { id: 'u', x: 270, y: 4, w: 130, h: 62, t: 'Up', s: 'stock 120\ncall pays 20', c: 3 },
      { id: 'd', x: 270, y: 134, w: 130, h: 62, t: 'Down', s: 'stock 80\ncall pays 0', c: 4 }],
      edges: [{ a: 's', b: 'u', t: 'replicate: 0.5 share' }, { a: 's', b: 'd', t: 'minus 40 borrowed' }] }); } };

  FIG['d23-delta'] = { t: 'Call delta across stock prices',
    cap: 'Delta of a call with strike 100, volatility 25%, rate 4%. Far out of the money delta is near 0, deep in the money near 1. As expiry approaches the curve becomes steeper, so delta changes faster near the strike: this is gamma.',
    r: function () { var x = vrange(70, 130, 1), T = [0.05, 0.25, 1];
      return vzLine({ x: x, xlab: 'Stock price', ylab: 'Delta', xticks: [70, 85, 100, 115, 130], ymin: 0, ymax: 1, yfmt: function (v) { return v.toFixed(1); }, hfmt: function (v) { return v.toFixed(2); }, hx: function (s) { return 'Stock ' + s; },
        series: T.map(function (t, i) { return { n: (t < 0.1 ? '2½ weeks' : (t < 0.5 ? '3 months' : '1 year')) + ' to expiry', c: [4, 1, 5][i], v: x.map(function (s) { return N(d1(s, 100, t, 0.04, 0.25)); }) }; }), vlines: [{ x: 100, t: 'strike' }] }); } };

  FIG['d23-greeks'] = { t: 'The Greeks for our worked example',
    cap: 'At-the-money options: S = 100, K = 100, six months, r = 4%, volatility 25%. Black–Scholes values. Theta is per calendar day; vega per one volatility point.',
    r: function () { return vzTable({ head: ['Greek', 'Measures', 'Call', 'Put'], rows: [
      ['Price', 'premium', '8.01', '6.03'],
      ['Delta', 'change in value per +1 in the stock', '+0.58', '−0.42'],
      ['Gamma', 'change in delta per +1 in the stock', '0.022', '0.022'],
      ['Vega', 'change per +1 point of volatility', '+0.28', '+0.28'],
      ['Theta', 'change per day that passes', '−0.024', '−0.014'],
      ['Rho', 'change per +1% interest rate', '+0.25', '−0.24'] ] }); } };

  FIG['d23-gammapnl'] = { t: 'Gamma versus theta: the daily trade-off',
    cap: 'One-day profit on a delta-hedged long at-the-money call from the worked example. The hedged position gains ½ × gamma × (move)² but loses theta every day. It breaks even when the stock moves about 1.5 points, roughly the daily move implied by 24–25% volatility.',
    r: function () { var x = vrange(-4, 4, 0.25); return vzLine({ x: x, xlab: 'Stock move in one day', ylab: 'Profit per option', xticks: [-4, -2, 0, 2, 4], yfmt: function (v) { return v.toFixed(2); }, hfmt: function (v) { return v.toFixed(3); }, hx: function (m) { return 'Move ' + m; },
      series: [{ n: 'Hedged P&L', c: 1, v: x.map(function (m) { return 0.5 * 0.0221 * m * m - 0.0244; }) }], hlines: [{ y: 0, t: 'break-even', c: 5, left: true }], vlines: [{ x: -1.49, t: '−1.5' }, { x: 1.49, t: '+1.5' }] }); } };

  FIG['d23-hk'] = { t: 'Option-type products in Hong Kong',
    cap: 'Exchange-traded options are standard contracts cleared by HKEX. Derivative warrants and CBBCs are structured products issued by banks and listed on HKEX; the issuer, not a clearing house, stands behind them.',
    r: function () { return vzTable({ head: ['Product', 'Who writes it', 'Key feature'], rows: [
      ['Stock options', 'any market participant; cleared by SEOCH', 'calls and puts on major HK stocks'],
      ['Hang Seng Index options', 'market participants; cleared by HKCC', 'HK$50 per index point, cash settled'],
      ['Derivative warrants', 'an issuing bank', 'like a call or put; price driven by implied volatility'],
      ['CBBCs (callable bull/bear contracts)', 'an issuing bank', 'track the underlying closely; knocked out at the call price'],
      ['OTC options / accumulators', 'a bank, for professional investors', 'tailored; can carry large hidden risks'] ] }); } };

  FIG['d23-parity'] = { t: 'Put–call parity in one picture',
    cap: 'A long call plus cash equal to the present value of the strike has the same payoff at expiry as a long put plus the share. If prices break this link, arbitrage restores it.',
    r: function () { return vzPayoff({ smin: 70, smax: 130, fill: false, be: false, lines: [{ n: 'Call + cash of 100', c: 1, fn: function (S) { return Math.max(S - 100, 0) + 100; } }, { n: 'Put + share', c: 3, fn: function (S) { return Math.max(100 - S, 0) + S + 0.6; } }], strikes: [{ x: 100, t: 'strike 100' }], xlab: 'Stock price at expiry', notes: [{ x: 76, y: 112, t: 'both pay max(S, K): the lines overlap', c: 5 }] }); } };

  var DEEP = {
    t: 'Option Pricing and the Greeks', zh: '期權定價與希臘字母', lv: 'C1', deep: 1,
    ex: ['HKSI Paper 9', 'HKSI Paper 8'], roles: ['Markets', 'Risk', 'Banking & wealth', 'Research'],
    sum: '深度版：由期權價值嘅組成（內在價值同時間值）開始，用二項式模型解釋無套利定價，再講 Black-Scholes 公式、認購認沽平價、六個希臘字母（Delta、Gamma、Vega、Theta、Rho）、Delta 對沖同 Gamma／Theta 取捨、引伸波幅、波幅微笑同 VHSI，最後講港交所股票期權、恒指期權、衍生權證同牛熊證嘅分別、銷售合規同 HKSI Paper 9 考試重點。',
    s: [
      ['h', 'What an option price is made of'],
      ['p', 'A call option gives the right, but not the obligation, to buy an asset at the strike price before or at expiry; a put gives the right to sell. The buyer pays a premium and can lose no more than that premium; the seller, or writer, receives the premium and takes on the obligation. An option\'s premium has two parts. Intrinsic value is what it would be worth if exercised now: for a call, the stock price minus the strike, if positive. Time value is everything else: the value of the chance that the option will be worth more before it expires.'],
      ['m', 'Premium = intrinsic value + time value;  call intrinsic = max(S − K, 0);  put intrinsic = max(K − S, 0)', 'At the money (S ≈ K) an option has almost no intrinsic value and the most time value. Time value falls to zero at expiry.'],
      ['p', 'Six inputs decide an option\'s price: the stock price, the strike, the time to expiry, interest rates, expected dividends and volatility. Five of these can be observed. Volatility cannot, and that is why options trading is really the trading of volatility.'],
      ['h', 'Theory: pricing without a forecast'],
      ['p', 'The key insight of option pricing is that an option can be copied, or replicated, using the share and borrowing. If a portfolio of shares and cash produces exactly the same payoff as an option in every possible outcome, the option must cost the same as that portfolio, otherwise there is a riskless profit. The surprising result is that the price does not depend on whether you think the stock will go up or down.'],
      ['w', 'A one-step binomial price', ['A share is at 100 and will be either 120 or 80 in one period. A call with strike 100 pays 20 if up and 0 if down. Assume zero interest for simplicity.', 'Buy Δ shares and borrow B so that 120Δ − B = 20 and 80Δ − B = 0.', 'Subtracting: 40Δ = 20, so Δ = 0.5; then B = 40.', 'Cost of the replicating portfolio = 0.5 × 100 − 40 = 10, so the call is worth 10.'], 'The number of shares needed, 0.5, is the option\'s delta. Every option desk uses exactly this idea, repeated over many small steps, to price and hedge.'],
      ['f', 'd23-binom'],
      ['h', 'The Black–Scholes model'],
      ['p', 'If the binomial tree is made of very many tiny steps and share prices follow a lognormal random walk with constant volatility, the result is the Black–Scholes formula. It assumes no transaction costs, continuous trading, constant interest rates and volatility, and European exercise. None of these is exactly true, but the model gives a common language: traders quote options by the volatility that makes the formula match the market price.'],
      ['m', 'C = S × N(d₁) − K × e^(−rT) × N(d₂);   d₁ = [ln(S/K) + (r + σ²/2)T] ÷ (σ√T);   d₂ = d₁ − σ√T', 'N( ) is the standard normal cumulative distribution. N(d₁) is the call delta; N(d₂) is the risk-neutral probability that the call ends in the money.'],
      ['w', 'Price a six-month at-the-money call', ['S = 100, K = 100, T = 0.5, r = 4%, σ = 25%.', 'd₁ = [ln(1) + (0.04 + 0.03125) × 0.5] ÷ (0.25 × 0.7071) = 0.0356 ÷ 0.1768 = 0.2015; d₂ = 0.2015 − 0.1768 = 0.0247.', 'N(d₁) = 0.5799; N(d₂) = 0.5099.', 'C = 100 × 0.5799 − 100 × e^(−0.02) × 0.5099 = 57.99 − 49.98 = 8.01.'], 'All of the 8.01 is time value, because the option is at the money. If the share rose immediately to 101, the call would be worth about 8.60; if volatility rose to 26%, about 8.28.'],
      ['f', 'bs-play'],
      ['h', 'Put–call parity'],
      ['p', 'Calls and puts with the same strike and expiry are linked. A call plus cash equal to the present value of the strike gives the same payoff as a put plus the share: in both cases you end up with the higher of the share price and the strike. So their prices must be linked too. Parity lets traders create a synthetic position, check that quotes are consistent and price a put from a call.'],
      ['m', 'C − P = S − K × e^(−rT)  (for European options on a share with no dividends)', 'With dividends, replace S with S minus the present value of dividends expected before expiry.'],
      ['w', 'Price the put from the call', ['From the example: C = 8.01, S = 100, K × e^(−rT) = 100 × e^(−0.02) = 98.02.', 'P = C − S + K × e^(−rT) = 8.01 − 100 + 98.02 = 6.03.', 'If the market put were offered at 5.50, a trader could buy the put and the share and sell the call, locking in about 0.53 per share.'], 'Parity breaks most often around dividends and borrow costs, which is why traders keep careful dividend forecasts for Hong Kong stocks.'],
      ['f', 'd23-parity'],
      ['h', 'The Greeks: measuring option risk'],
      ['p', 'An option position is exposed to several risks at once, and each has a Greek letter. Delta is the change in option value for a one-dollar move in the share, and tells you the equivalent number of shares. Gamma is how quickly delta changes. Vega is sensitivity to volatility. Theta is the loss of value as time passes. Rho is sensitivity to interest rates. Desks set limits on each Greek and report them every day.'],
      ['f', 'd23-greeks'],
      ['f', 'greeks-delta'],
      ['f', 'd23-delta'],
      ['h', 'Delta hedging, gamma and theta'],
      ['p', 'A market maker who sells calls to clients does not want to bet on the share price. She buys delta shares for each option sold, so that small moves in the share cause no profit or loss. As the share moves, delta changes, and the hedge must be adjusted: buy more shares as the price rises, sell as it falls. A position that is short options is short gamma, and rehedging locks in small losses whenever the market moves; in return it collects theta every day. A long option position is the reverse.'],
      ['m', 'Daily P&L of a delta-hedged option ≈ ½ × Γ × (ΔS)² + Θ × Δt', 'The option buyer profits if the stock moves more than implied volatility predicted; the seller profits if it moves less. Option trading is a bet on realised versus implied volatility.'],
      ['w', 'Hedge a client trade', ['A client buys 10 at-the-money call contracts on a Hong Kong stock, contract size 100 shares. The desk is short 1,000 options with delta 0.58.', 'Hedge: buy 0.58 × 1,000 = 580 shares.', 'The share rises 3 points. Gamma 0.022 raises delta by about 0.066 to 0.646, so the desk buys about 66 more shares.', 'For the long-option holder, one day\'s gain from a 3-point move is about ½ × 0.0221 × 3² = 0.099 per option, against theta of 0.024.'], 'Break-even daily move = √(2 × 0.0244 ÷ 0.0221) ≈ 1.5 points, about 1.5% a day, which corresponds to the volatility being paid for.'],
      ['f', 'gamma'],
      ['f', 'd23-gammapnl'],
      ['f', 'greeks-theta'],
      ['h', 'Implied volatility, skew and the VHSI'],
      ['p', 'Implied volatility is the volatility that makes the model price equal the market price. It is the market\'s price of uncertainty. Implied volatility is usually different for different strikes: in equity markets, lower strikes (puts that protect against a crash) usually trade at higher implied volatility than higher strikes. This pattern is called skew or the smile. The HSI Volatility Index (VHSI) measures 30-day implied volatility of Hang Seng Index options; like the VIX in the United States, it jumps when markets fall sharply.'],
      ['f', 'iv-smile'],
      ['h', 'Options in Hong Kong'],
      ['p', 'HKEX lists stock options on major Hong Kong shares, cleared by the SEHK Options Clearing House (SEOCH), and index options on the Hang Seng Index and other indices. Hong Kong also has one of the world\'s largest markets in listed structured products: derivative warrants and callable bull/bear contracts (CBBCs) issued by banks. A warrant behaves like an option, so its price depends heavily on implied volatility, which the issuer controls through its quotes. A CBBC tracks the underlying more directly but is terminated early, often with little or nothing returned, if the price touches the call level. Retail investors have lost money on both by not understanding these features.'],
      ['f', 'd23-hk'],
      ['b', 'Accumulators: a Hong Kong lesson', 'Accumulators, sold mainly to wealthy clients before 2008, obliged the client to buy shares at a discount every day, but to buy double the amount if the price fell below the strike, and ended early if it rose above a knock-out level. They earned a little in calm markets and lost heavily in a crash, and became known as “I kill you later”. They show why suitability, scenario analysis and clear explanation of worst cases matter.'],
      ['h', 'Compliance and client communication'],
      ['p', 'Options are derivative products. Before a client trades them, a licensed person must check that the client understands derivatives, through training, work experience or past trading, and must explain the risks, including that option writers can lose far more than the premium received. For complex OTC options sold to individual professional investors, banks must give scenario analysis and warnings. Never describe premium income from selling options as “income” without explaining the downside.'],
      ['b', 'Workplace task', 'A private-bank client asks why a one-month put on a Hong Kong stock costs more today than last week, although the share price is unchanged. Explain: “Implied volatility has risen from 22% to 30% after the market fell; the VHSI is up too. The option buyer is paying more for protection. If you sell the put, you receive more premium, but you take on more downside risk.”'],
      ['b', 'HKSI exam focus', 'Paper 9 tests option terminology, payoff diagrams, intrinsic and time value, the factors that affect premiums, put–call parity, the meaning of delta, gamma, theta and vega, and the features and risks of derivative warrants and CBBCs. Be able to say which way each input moves call and put prices.']
    ],
    kw: [
      ['call option', '認購期權'], ['put option', '認沽期權'], ['strike price', '行使價'], ['expiry', '到期'], ['premium', '期權金'], ['writer', '沽出者'],
      ['intrinsic value', '內在價值'], ['time value', '時間值'], ['in the money', '價內'], ['at the money', '平價'], ['out of the money', '價外'], ['European option', '歐式期權'], ['American option', '美式期權'],
      ['replication', '複製'], ['no-arbitrage', '無套利'], ['binomial model', '二項式模型'], ['Black–Scholes model', '柏力克－舒爾斯模型'], ['lognormal', '對數常態'], ['risk-neutral probability', '風險中性概率'],
      ['put–call parity', '認購認沽平價'], ['synthetic position', '合成倉位'],
      ['Greeks', '希臘字母'], ['delta', '對沖值（Delta）'], ['gamma', 'Gamma（Delta 變化率）'], ['vega', 'Vega（波幅敏感度）'], ['theta', 'Theta（時間值損耗）'], ['rho', 'Rho（利率敏感度）'],
      ['delta hedging', 'Delta 對沖'], ['market maker', '莊家（做市商）'], ['realised volatility', '實現波幅'], ['implied volatility', '引伸波幅'], ['volatility skew', '波幅偏斜'], ['volatility smile', '波幅微笑'], ['VHSI', '恒指波幅指數'],
      ['stock options', '股票期權'], ['index options', '指數期權'], ['derivative warrant', '衍生權證'], ['CBBC', '牛熊證'], ['call level', '收回價'], ['knock-out', '取消（敲出）'], ['accumulator', '累計期權'], ['scenario analysis', '情境分析']
    ],
    kp: [
      'Premium = intrinsic value + time value; at-the-money options have the most time value.',
      'Options can be replicated with shares and borrowing, so their price does not depend on a forecast.',
      'Black–Scholes: C = S·N(d₁) − K·e^(−rT)·N(d₂); N(d₁) is the call delta.',
      'Put–call parity: C − P = S − K·e^(−rT); it links calls, puts and the share.',
      'Delta = share equivalent; gamma = change in delta; vega = volatility risk; theta = time decay; rho = rate risk.',
      'Delta-hedged P&L ≈ ½Γ(ΔS)² + Θ·Δt: option trading is realised versus implied volatility.',
      'Implied volatility differs by strike (skew); the VHSI measures Hang Seng implied volatility.',
      'Warrants and CBBCs are issuer-backed listed structured products; derivatives need knowledge checks and clear risk disclosure.'
    ],
    q: [
      ['A call with strike 100 when the share is at 108 and the premium is 11. Its time value is:', '3', '8', '11', 0],
      ['In the binomial example (100 → 120 or 80, strike 100, zero rates), the call is worth:', '5', '10', '20', 1],
      ['In Black–Scholes, the call delta equals:', 'N(d₁)', 'N(d₂)', 'e^(−rT)', 0],
      ['C = 8.01, S = 100, PV of strike = 98.02. By put–call parity, the put is worth about:', '6.03', '8.01', '9.99', 0],
      ['Which Greek measures sensitivity to volatility?', 'Theta', 'Vega', 'Rho', 1],
      ['A market maker is short calls with delta 0.6 on 1,000 shares. To be delta neutral she should:', 'Sell 600 shares', 'Buy 600 shares', 'Buy 1,000 shares', 1],
      ['A trader who is short options is usually:', 'Long gamma, paying theta', 'Short gamma, collecting theta', 'Neutral to gamma', 1],
      ['If implied volatility rises, with everything else unchanged, call and put premiums:', 'Both rise', 'Both fall', 'Calls rise, puts fall', 0],
      ['What happens when a CBBC\'s underlying touches the call price?', 'Nothing until expiry', 'It is terminated early', 'It converts into shares', 1],
      ['Before a client trades options, a licensed person in Hong Kong should check that the client:', 'Has knowledge of derivatives', 'Holds an HKSI licence', 'Has a margin account at HKEX', 0]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c23'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
