// Deep chapter: Risk Management: CAPM, VaR and Bank Risk (replaces the short version of chapter c35).
// Risk governance, return statistics, diversification, CAPM, VaR methods, expected shortfall, backtesting, stress testing, Basel capital and liquidity.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;
  var hk = function (v) { return 'HK$' + Math.round(v).toLocaleString('en-US'); };
  var Z = { 90: 1.282, 95: 1.645, 97.5: 1.96, 99: 2.326, 99.5: 2.576 };

  FIG['d35-var'] = { t: 'Parametric VaR on a HK$50 million portfolio',
    cap: 'Daily volatility 1.5%, normal distribution. VaR is the loss that should be exceeded only on the worst (100 − confidence)% of days. Change the confidence level and the horizon; longer horizons scale with the square root of time.',
    ctl: [{ k: 'c', t: 'Confidence level', min: 0, max: 4, step: 1, v: 3, f: function (v) { return [90, 95, 97.5, 99, 99.5][v] + '%'; } }, { k: 'h', t: 'Horizon (days)', min: 1, max: 20, step: 1, v: 1, f: function (v) { return v + (v === 1 ? ' day' : ' days'); } }],
    r: function (p) { var cl = [90, 95, 97.5, 99, 99.5][p.c], z = Z[cl], sd = 0.015 * 50 * Math.sqrt(p.h), x = vrange(-4, 4, 0.1);
      return vzLine({ x: x.map(function (s) { return s * sd; }), xlab: 'Profit or loss (HK$ million)', ylab: 'Likelihood', xticks: [-3 * sd, -2 * sd, -sd, 0, sd, 2 * sd, 3 * sd].map(function (v) { return Math.round(v * 10) / 10; }), xfmt: function (v) { return v.toFixed(1); }, yfmt: function () { return ''; }, hfmt: function (v) { return (v * 100).toFixed(1); }, hx: function (v) { return 'P&L HK$' + v.toFixed(2) + 'm'; },
        series: [{ n: 'Distribution of daily P&L', c: 1, v: x.map(function (s) { return Math.exp(-s * s / 2) / Math.sqrt(2 * Math.PI); }) }], vlines: [{ x: -z * sd, t: 'VaR ' + (z * sd).toFixed(2) + 'm' }] }); },
    out: function (p) { var cl = [90, 95, 97.5, 99, 99.5][p.c], v = Z[cl] * 0.015 * 50e6 * Math.sqrt(p.h);
      return cl + '% ' + p.h + '-day VaR = ' + Z[cl] + ' × 1.5% × HK$50m' + (p.h > 1 ? ' × √' + p.h : '') + ' = <b>' + hk(v) + '</b>. Expect a bigger loss on about <b>' + Math.round((100 - cl) / 100 * 250) + '</b> trading days a year (for 1-day VaR).'; } };

  FIG['d35-div'] = { t: 'Diversification lowers VaR',
    cap: '99% one-day VaR. HK$30m of Hong Kong shares (daily volatility 1.5%) and HK$20m of bonds (0.5%), correlation 0.2. The combined VaR is less than the sum of the two because they rarely lose heavily on the same day.',
    r: function () { return vzBars({ cats: ['Shares alone', 'Bonds alone', 'Sum of the two', 'Portfolio (ρ = 0.2)'], series: [{ n: '99% VaR (HK$)', v: [1046700, 232600, 1279300, 1116722] }], vfmt: function (v) { return (v / 1e6).toFixed(2) + 'm'; }, yfmt: function (v) { return (v / 1e6).toFixed(1) + 'm'; } }); } };

  FIG['d35-backtest'] = { t: 'Backtesting VaR against actual P&L',
    cap: 'Illustrative 60 trading days of P&L (HK$ million) against a 99% VaR limit. Each day the loss is worse than VaR is an exception. Over 250 days, a good 99% model should show about 2–3 exceptions.',
    r: function () { var s = 7, pts = [], x = []; function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
      for (var i = 0; i < 60; i++) { var u = rnd(), v = rnd(), n = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); if (i === 23) n = -2.7; if (i === 47) n = -2.45; pts.push(Math.round(n * 0.75 * 100) / 100); x.push(i + 1); }
      return vzLine({ x: x, xlab: 'Trading day', ylab: 'Daily P&L (HK$m)', xticks: [1, 15, 30, 45, 60], yfmt: function (v) { return v.toFixed(1); }, hfmt: function (v) { return v.toFixed(2) + 'm'; }, hx: function (d) { return 'Day ' + d; },
        series: [{ n: 'Daily P&L', c: 1, v: pts }], hlines: [{ y: -1.74, t: '99% VaR −1.74m', c: 4, left: true, below: true }, { y: 0, t: '', c: 5 }], marks: [{ x: 24, y: -2.03, t: 'exception', c: 4, dx: 6, dy: 14 }, { x: 48, y: -1.84, t: 'exception', c: 4, dx: 6, dy: 14 }] }); } };

  FIG['d35-lines'] = { t: 'Three lines of defence',
    cap: 'The standard model of risk governance in Hong Kong banks and securities firms. Each line is independent of the one before it.',
    r: function () { return vzSteps({ steps: [['First line: the business', 'front office and operations own and manage the risks they take; follow limits and procedures'], ['Second line: risk and compliance', 'set policies and limits, measure and challenge, report to senior management'], ['Third line: internal audit', 'independent assurance to the board that the first two lines work'], ['Board and risk committee', 'set the risk appetite and hold management accountable']] }); } };

  FIG['d35-capital'] = { t: 'Basel III capital requirements',
    cap: 'Minimum ratios as a share of risk-weighted assets. The countercyclical buffer is set by the HKMA for Hong Kong exposures and changes with the credit cycle; systemically important banks hold an extra buffer. Illustrative bank shown against them.',
    r: function () { return vzHBars({ pl: 200, pr: 70, vfmt: function (v) { return v.toFixed(1) + '%'; }, rows: [{ n: 'CET1 minimum', v: 4.5, c: 5 }, { n: '+ capital conservation buffer', v: 7.0, c: 5 }, { n: 'Tier 1 minimum (excl. buffers)', v: 6.0, c: 5 }, { n: 'Total capital minimum', v: 8.0, c: 5 }, { n: 'Example bank CET1', v: 9.4, c: 3 }] }); } };

  FIG['d35-stress'] = { t: 'Stress scenarios for a Hong Kong portfolio',
    cap: 'Historical and hypothetical scenarios used alongside VaR. Moves are approximate and for illustration; firms calibrate their own.',
    r: function () { return vzTable({ head: ['Scenario', 'Key shocks', 'Lesson'], rows: [
      ['Asian financial crisis 1997–98', 'HSI fell roughly 60% peak to trough; overnight HIBOR spiked to around 280% on one day in Oct 1997', 'peg defence can mean extreme rates'],
      ['Global financial crisis 2008', 'HSI fell about 65% from its 2007 peak; credit markets froze', 'correlations jump towards 1'],
      ['Mainland property downturn 2021–23', 'high-yield property bonds fell 70–90%; defaults', 'concentration and liquidity risk'],
      ['Hypothetical rate shock', 'HIBOR +300 bp, HK property −30%, HSI −35%', 'mortgage and collateral losses together'] ] }); } };

  var DEEP = {
    t: 'Risk Management: CAPM, VaR and Bank Risk', zh: '風險管理：CAPM、風險值與銀行風險', lv: 'C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 9', 'FRM'], roles: ['Risk', 'Markets', 'Operations', 'Banking & wealth'],
    sum: '深度版：風險管治（三道防線、風險胃納、限額），回報統計（標準差、相關系數、分散效應、夏普比率），CAPM 同證券市場線，風險值（VaR）三種方法、時間平方根、預期虧損（ES）、回溯測試同紅黃綠燈，壓力測試（香港 1997、2008、內房危機），信用、市場、流動性同操作風險，巴塞爾 III 資本比率、風險加權資產、流動性覆蓋比率，以及風險部日常工作同考試重點。',
    s: [
      ['h', 'What risk management is for'],
      ['p', 'Financial firms make money by taking risks: lending to borrowers who may default, holding securities whose prices move, running operations that can fail. Risk management does not try to remove these risks; it makes sure the firm takes the risks it intends to take, in amounts it can survive, and is paid enough for them. The board sets a risk appetite, a statement of how much risk the firm is willing to accept in pursuit of its strategy, which is turned into limits on positions, losses, concentrations and sensitivities.'],
      ['f', 'risk-types'],
      ['f', 'd35-lines'],
      ['p', 'Risk management is also a career path in its own right in Hong Kong: market risk, credit risk, liquidity and treasury risk, operational and technology risk, model validation and enterprise risk teams all recruit graduates with strong numbers and clear English. The daily language is the language of this chapter.'],
      ['h', 'Measuring risk: volatility and correlation'],
      ['p', 'The most common measure of investment risk is volatility, the standard deviation of returns. A share with annual volatility of 25% will, in a typical year, end within about 25 percentage points of its average return roughly two years in three. Daily volatility is converted to annual volatility by multiplying by the square root of the number of trading days, about √250 ≈ 15.8. Correlation measures how two assets move together, from −1 (always opposite) to +1 (always together).'],
      ['m', 'σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂', 'Portfolio variance for two assets with weights w, volatilities σ and correlation ρ. Unless ρ = +1, the portfolio is less risky than the weighted average of its parts. That is diversification.'],
      ['p', 'Investors are paid for risk, but only for the risk they cannot diversify away. The Sharpe ratio, excess return divided by volatility, compares risk-adjusted performance: a fund returning 9% with 15% volatility when cash pays 4% has a Sharpe ratio of (9 − 4) ÷ 15 = 0.33.'],
      ['h', 'CAPM and the security market line'],
      ['p', 'The capital asset pricing model divides risk into systematic risk, which affects the whole market and cannot be diversified away, and specific risk, which can. Because only systematic risk is rewarded, a security\'s expected return depends on its beta, its sensitivity to the market. Plotting expected return against beta gives the security market line. A share plotting above the line offers more return than its risk requires; one below offers less.'],
      ['m', 'E(R_i) = r_f + β_i × (E(R_m) − r_f);   Jensen\'s alpha = actual return − CAPM expected return', 'With r_f = 4%, an expected market return of 9% and β = 1.2, the required return is 4% + 1.2 × 5% = 10%. A fund manager who earns 12% on that risk has an alpha of 2%.'],
      ['f', 'sml'],
      ['h', 'Value at Risk'],
      ['p', 'Value at Risk (VaR) answers one question: what is the most we expect to lose over a given period, at a given confidence level, in normal markets? A one-day 99% VaR of HK$1.7 million means that on 99 days out of 100 the loss should be less than HK$1.7 million; on the remaining day it could be more, and VaR says nothing about how much more. VaR is popular because it turns many different risks into one number in dollars that can be limited, compared and reported.'],
      ['p', 'There are three main methods. Parametric VaR assumes returns are normally distributed and uses volatilities and correlations. Historical simulation revalues today\'s portfolio using the actual market moves of, say, the last 250 or 500 days, and reads off the loss at the chosen percentile; it captures fat tails and non-linear positions but depends heavily on the period chosen. Monte Carlo simulation generates thousands of random scenarios from a model and is used for complex options books.'],
      ['m', 'Parametric VaR = z × σ_daily × portfolio value × √(holding period in days)', 'z = 1.645 at 95% and 2.326 at 99%. The square-root-of-time rule assumes returns are independent from day to day.'],
      ['w', 'VaR for an equity portfolio', ['Portfolio HK$50 million; daily volatility 1.5%.', '99% one-day VaR = 2.326 × 1.5% × 50,000,000 = HK$1,744,500.', '95% one-day VaR = 1.645 × 1.5% × 50,000,000 = HK$1,233,750.', '99% ten-day VaR = 1,744,500 × √10 = HK$5,516,600.'], 'Regulatory market-risk models historically used a 99%, ten-day VaR. A risk manager would report: “Our 99% one-day VaR is HK$1.74 million, 70% of our HK$2.5 million limit.”'],
      ['f', 'd35-var'],
      ['f', 'var-hist'],
      ['w', 'Portfolio VaR with diversification', ['HK$30 million of Hong Kong shares (daily σ 1.5%) and HK$20 million of bonds (daily σ 0.5%), correlation 0.2.', 'Dollar volatilities: shares 450,000; bonds 100,000.', 'Portfolio σ = √(450,000² + 100,000² + 2 × 0.2 × 450,000 × 100,000) = HK$480,104.', '99% VaR = 2.326 × 480,104 = HK$1,116,700, against HK$1,279,300 if the two VaRs were simply added.'], 'The diversification benefit is about HK$162,600. In a crisis correlations often rise sharply, so this benefit can shrink just when it is needed most.'],
      ['f', 'd35-div'],
      ['h', 'Beyond VaR: expected shortfall, backtesting and stress tests'],
      ['p', 'VaR\'s biggest weakness is that it ignores the size of losses beyond the cut-off. Expected shortfall (ES), the average loss on the days worse than the VaR level, addresses this. Under the Basel Committee\'s Fundamental Review of the Trading Book, banks\' internal models for market risk capital use a 97.5% expected shortfall, which for a normal distribution is close to the 99% VaR but rises much more when tails are fat.'],
      ['p', 'Every VaR model must be backtested: each day\'s actual profit or loss is compared with the previous day\'s VaR. An exception is a day when the loss exceeds VaR. Over 250 days, a 99% model should produce about 2.5 exceptions. Under the Basel traffic-light approach, 0 to 4 exceptions is green, 5 to 9 is yellow and leads to higher capital, and 10 or more is red, meaning the model is rejected.'],
      ['f', 'd35-backtest'],
      ['p', 'Stress testing asks what would happen in extreme but plausible scenarios, whether historical, such as the 1997 Asian financial crisis, or hypothetical, such as a sharp rise in HIBOR combined with falling property prices. Reverse stress testing works backwards from a loss that would break the firm to identify the scenarios that could cause it. The HKMA runs supervisory stress tests on banks, and boards are expected to use stress results when setting risk appetite and capital plans.'],
      ['f', 'd35-stress'],
      ['w', 'A simple stress test', ['A HK$30 million equity portfolio with beta 1.2 against the Hang Seng Index.', 'Scenario: the index falls 60%, as in 1997–98.', 'Estimated loss = 30,000,000 × 1.2 × 60% = HK$21.6 million, before any change in beta or liquidity.'], 'Compare this with a one-day 99% VaR of under HK$1.1 million for the whole portfolio. VaR describes normal days; stress tests describe the days that end careers and firms.'],
      ['h', 'Bank risk: credit, liquidity and operational'],
      ['p', 'For a bank, credit risk is usually the largest risk. It is managed through credit approval, limits on single borrowers, sectors and countries, collateral and provisions. Expected loss is covered by pricing and provisions; unexpected loss, the bad years, must be covered by capital. Liquidity risk is the risk of being unable to meet payments as they fall due, as several banks in the United States and Switzerland discovered in 2023 when deposits left in days. Operational risk covers losses from failed processes, people, systems or external events, including fraud, cyber attacks, conduct failures and outsourcing problems.'],
      ['m', 'Liquidity coverage ratio (LCR) = high-quality liquid assets ÷ net cash outflows over 30 days of stress ≥ 100%', 'The net stable funding ratio (NSFR) requires stable funding for longer-term assets. In Hong Kong, the HKMA applies the LCR to larger banks and a simpler liquidity maintenance ratio to smaller ones.'],
      ['h', 'Basel III capital'],
      ['p', 'Banks must hold capital in proportion to their risk-weighted assets (RWA). Each exposure is given a risk weight: cash and government bonds in their own currency may carry zero, residential mortgages a low weight depending on the loan-to-value ratio, and corporate loans typically 100% or more under the standardised approach. Common Equity Tier 1 (CET1), mainly ordinary shares and retained earnings, is the highest-quality capital. The HKMA implements the Basel standards in Hong Kong through the Banking (Capital) Rules.'],
      ['m', 'CET1 ratio = CET1 capital ÷ risk-weighted assets', 'Minimums: CET1 4.5%, Tier 1 6%, total capital 8%, plus a 2.5% capital conservation buffer, a countercyclical buffer and, for systemically important banks, a higher loss absorbency buffer.'],
      ['w', 'Calculate a capital ratio', ['A small bank has HK$1,000m of corporate loans (risk weight 100%), HK$800m of mortgages (35%, illustrative) and HK$500m of Exchange Fund paper (0%).', 'RWA = 1,000 × 100% + 800 × 35% + 500 × 0% = HK$1,280m.', 'CET1 capital HK$120m → CET1 ratio = 120 ÷ 1,280 = 9.4%.', 'Minimum plus conservation buffer = 7.0%; with a 1% countercyclical buffer, 8.0%.'], 'If the bank lends another HK$200m to corporates, RWA rises to HK$1,480m and the ratio falls to 8.1%, close to its buffer. This is why capital, not just funding, limits how fast a bank can grow.'],
      ['f', 'd35-capital'],
      ['f', 'basel-stack'],
      ['h', 'In practice: a day in a risk team'],
      ['p', 'A market risk analyst starts the day with the overnight risk report: VaR, stress results, sensitivities and limit usage by desk, with explanations for large moves. Breaches are escalated to the desk head and the chief risk officer, and the trader must either reduce the position or get a temporary limit increase approved. Credit risk analysts review new loans and watch-list names. Operational risk teams record incidents and losses, analyse their causes and track fixes. All of them write clearly for senior managers who need the conclusion first.'],
      ['b', 'Workplace task', 'Write the first line of today\'s risk email after a 4% fall in the Hang Seng Index: “Equity desk VaR rose to HK$2.3m (92% of limit) from HK$1.7m as volatility increased; yesterday\'s loss of HK$2.6m was a backtesting exception, the second this year. No limit breaches. We recommend reducing the long China tech position by a third.”'],
      ['b', 'HKSI exam focus', 'Know the main types of risk, systematic and unsystematic risk, beta and CAPM, standard deviation and correlation, the idea and limits of VaR, and how diversification works. For bank risk, know the purpose of capital and liquidity requirements and the roles of the HKMA and the SFC in supervising risk management.']
    ],
    kw: [
      ['risk appetite', '風險胃納'], ['risk limit', '風險限額'], ['three lines of defence', '三道防線'], ['chief risk officer', '首席風險官'], ['escalate', '上報'],
      ['volatility', '波幅'], ['standard deviation', '標準差'], ['correlation', '相關系數'], ['diversification', '分散投資'], ['Sharpe ratio', '夏普比率'],
      ['systematic risk', '系統性風險'], ['specific risk', '非系統性風險'], ['capital asset pricing model', '資本資產定價模型'], ['security market line', '證券市場線'], ['alpha', '超額回報'],
      ['Value at Risk', '風險值'], ['confidence level', '置信水平'], ['holding period', '持有期'], ['parametric VaR', '參數法風險值'], ['historical simulation', '歷史模擬法'], ['Monte Carlo simulation', '蒙地卡羅模擬'], ['square-root-of-time rule', '時間平方根法則'], ['fat tails', '厚尾'],
      ['expected shortfall', '預期虧損'], ['backtesting', '回溯測試'], ['exception', '例外（超出風險值）'], ['traffic-light approach', '紅黃綠燈方法'], ['stress testing', '壓力測試'], ['reverse stress testing', '反向壓力測試'], ['scenario', '情境'],
      ['credit risk', '信用風險'], ['market risk', '市場風險'], ['liquidity risk', '流動性風險'], ['operational risk', '操作風險'], ['unexpected loss', '非預期損失'], ['concentration risk', '集中風險'],
      ['liquidity coverage ratio', '流動性覆蓋比率'], ['high-quality liquid assets', '優質流動資產'], ['net stable funding ratio', '穩定資金淨額比率'],
      ['Basel III', '巴塞爾協定 III'], ['risk-weighted assets', '風險加權資產'], ['risk weight', '風險權重'], ['Common Equity Tier 1', '普通股權一級資本'], ['capital conservation buffer', '防護緩衝資本'], ['countercyclical buffer', '逆周期緩衝資本']
    ],
    kp: [
      'Risk management keeps risk within the appetite set by the board; three lines of defence divide responsibilities.',
      'Diversification works unless correlation is +1; σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂.',
      'CAPM: E(R) = r_f + β(E(R_m) − r_f); only systematic risk is rewarded.',
      'VaR = z × σ × value × √t: 2.326 at 99%, 1.645 at 95%.',
      'VaR ignores the size of tail losses; expected shortfall averages them; backtest with the traffic-light approach.',
      'Stress tests (historical, hypothetical, reverse) cover the extreme days VaR does not describe.',
      'Banks face credit, market, liquidity and operational risk; LCR ≥ 100% covers 30 days of stressed outflows.',
      'Basel III: CET1 ≥ 4.5% of RWA plus buffers; capital limits how fast a bank can lend.'
    ],
    q: [
      ['Which statement about the three lines of defence is correct?', 'Internal audit owns the risks it audits', 'The business is the first line and owns its risks', 'Compliance is the third line', 1],
      ['Two assets have correlation +1. Combining them:', 'Reduces risk a lot', 'Gives no diversification benefit', 'Eliminates risk', 1],
      ['r_f 4%, expected market return 9%, beta 1.2. CAPM required return:', '9.0%', '10.0%', '10.8%', 1],
      ['Portfolio HK$50m, daily σ 1.5%. 99% one-day parametric VaR (z = 2.326) is about:', 'HK$0.75m', 'HK$1.74m', 'HK$2.33m', 1],
      ['If one-day VaR is HK$1m, the ten-day VaR by the square-root rule is about:', 'HK$3.16m', 'HK$10m', 'HK$1m', 0],
      ['The main weakness of VaR is that it:', 'Cannot be expressed in dollars', 'Does not show how large losses beyond it can be', 'Only works for bonds', 1],
      ['Over 250 days a 99% VaR model shows 11 exceptions. Under the traffic-light approach this is:', 'Green', 'Yellow', 'Red', 2],
      ['The liquidity coverage ratio compares high-quality liquid assets with:', 'Total loans', 'Net cash outflows over 30 days of stress', 'Capital', 1],
      ['RWA HK$1,280m and CET1 HK$120m. The CET1 ratio is about:', '4.5%', '9.4%', '12.0%', 1],
      ['Which risk arises from failed processes, people, systems or external events?', 'Market risk', 'Operational risk', 'Systematic risk', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c35'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
