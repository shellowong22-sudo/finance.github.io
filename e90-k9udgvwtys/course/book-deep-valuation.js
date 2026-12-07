// Deep chapter: Fundamental Analysis and Valuation (replaces the short version of chapter c14).
// DCF, WACC, CAPM, terminal value, multiples, DDM, sensitivity, Hong Kong practice. Numbers are illustrative but consistent.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  function dcf(w, g) { // FCF 100 in year 0, growing 5% for five years, then g for ever; w and g in %
    var pv = [], last = 0, sum = 0;
    for (var t = 1; t <= 5; t++) { last = 100 * Math.pow(1.05, t); var v = last / Math.pow(1 + w / 100, t); pv.push(v); sum += v; }
    var tv = last * (1 + g / 100) / ((w - g) / 100), pvtv = tv / Math.pow(1 + w / 100, 5);
    return { pv: pv, sum: sum, tv: tv, pvtv: pvtv, ev: sum + pvtv };
  }
  var r1 = function (v) { return (Math.round(v * 10) / 10).toLocaleString('en-US'); };

  FIG['d14-dcf'] = { t: 'Where a DCF value comes from',
    cap: 'Present value of each year\'s free cash flow (HK$ million) and of the terminal value. Change the discount rate (WACC) and the long-term growth rate to see how much the answer depends on them.',
    ctl: [{ k: 'w', t: 'WACC', min: 6.5, max: 11, step: 0.25, v: 8.5, f: function (v) { return v + '%'; } }, { k: 'g', t: 'Terminal growth', min: 1, max: 3.5, step: 0.25, v: 2.5, f: function (v) { return v + '%'; } }],
    r: function (p) { var d = dcf(p.w, p.g); return vzBars({ cats: ['Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5', 'Terminal'], series: [{ n: 'Present value (HK$m)', v: d.pv.concat([d.pvtv]) }], vfmt: function (v) { return Math.round(v); } }); },
    out: function (p) { var d = dcf(p.w, p.g), eq = d.ev - 300;
      return 'Enterprise value <b>HK$' + r1(d.ev) + 'm</b>; terminal value is <b>' + Math.round(d.pvtv / d.ev * 100) + '%</b> of it. Less net debt HK$300m = equity <b>HK$' + r1(eq) + 'm</b>, or <b>HK$' + (eq / 100).toFixed(2) + '</b> per share (100m shares).'; } };

  FIG['d14-bridge'] = { t: 'From enterprise value to value per share',
    cap: 'Enterprise value belongs to all providers of capital. Subtract net debt (and other claims such as minority interests and leases, where relevant) to reach the value that belongs to shareholders.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return Math.round(v); }, steps: [{ n: 'PV of 5-yr\nFCF', v: 453.6, t: 'total' }, { n: 'PV of terminal\nvalue', v: 1450.0 }, { n: 'Enterprise\nvalue', t: 'total' }, { n: 'Net debt', v: -300 }, { n: 'Equity\nvalue', t: 'total' }] }); } };

  FIG['d14-sens'] = { t: 'Sensitivity table: value per share (HK$)',
    cap: 'Every DCF should show a grid like this. A one-point change in WACC moves the value by roughly 20%; this is why analysts present a range, not a single number.',
    r: function () { var W = [7.5, 8.5, 9.5], G = [2, 2.5, 3];
      return vzMatrix({ pl: 92, rows: W.map(function (w) { return 'WACC ' + w + '%'; }), cols: G.map(function (g) { return 'g ' + g + '%'; }), xlab: 'Terminal growth rate',
        cell: function (i, j) { var v = (dcf(W[i], G[j]).ev - 300) / 100; return { c: v >= 16.5 ? 3 : (v < 14 ? 4 : 5), o: 0.25 + Math.min(0.55, Math.abs(v - 16) / 10), t: v.toFixed(2) }; } }); } };

  FIG['d14-wacc'] = { t: 'Building the discount rate',
    cap: 'WACC blends the cost of equity (from CAPM) and the after-tax cost of debt, weighted by market values. Illustrative Hong Kong company with 16.5% profits tax.',
    r: function () { return vzFlow({ id: 'wc', h: 210, nodes: [
      { id: 'e', x: 0, y: 6, w: 128, h: 74, t: 'Cost of equity', s: '4% + 1.2 × 6%\n= 11.2%', c: 1 },
      { id: 'd', x: 0, y: 126, w: 128, h: 74, t: 'Cost of debt', s: '5.5% × (1 − 16.5%)\n= 4.59%', c: 4 },
      { id: 'w', x: 250, y: 64, w: 150, h: 80, t: 'WACC', s: '60% × 11.2% +\n40% × 4.59%\n≈ 8.5%', c: 2 }],
      edges: [{ a: 'e', b: 'w', t: 'weight 60%' }, { a: 'd', b: 'w', t: 'weight 40%' }] }); } };

  FIG['d14-multiples'] = { t: 'Common valuation multiples',
    cap: 'Use equity multiples (P/E, P/B) with equity values, and enterprise multiples (EV/EBITDA, EV/sales) with enterprise values. Never mix them.',
    r: function () { return vzTable({ head: ['Multiple', 'Formula', 'Typically used for'], rows: [
      ['P/E', 'share price ÷ earnings per share', 'profitable companies, consumer, tech'],
      ['EV/EBITDA', 'enterprise value ÷ EBITDA', 'capital-heavy firms, comparing different debt levels'],
      ['P/B', 'share price ÷ book value per share', 'banks and insurers; HK property (vs. NAV)'],
      ['Dividend yield', 'dividend per share ÷ share price', 'utilities, REITs, telecoms, income investors'],
      ['EV/sales', 'enterprise value ÷ revenue', 'early-stage firms with no profit yet'],
      ['Price/NAV discount', 'share price ÷ net asset value per share', 'HK property developers and holding companies'] ] }); } };

  FIG['d14-football'] = { t: 'Football field: value range by method',
    cap: 'Bankers summarise valuations as ranges side by side, usually with the current share price as a reference line. Illustrative values per share (HK$), midpoints shown.',
    r: function () { return vzHBars({ pl: 140, pr: 120, vfmt: function (v) { return 'HK$' + v.toFixed(2); }, rows: [
      { n: 'DCF, WACC 7.5–9.5% (13.3 – 19.9)', v: 16.04, c: 1 }, { n: 'EV/EBITDA comps (13.5 – 16.5)', v: 15.0, c: 2 }, { n: 'P/E comps (13.0 – 16.0)', v: 14.5, c: 3 }, { n: '52-week trading range', v: 13.2, c: 5 }, { n: 'Precedent deals', v: 17.5, c: 6 }] }); } };

  var DEEP = {
    t: 'Fundamental Analysis and Valuation', zh: '基本分析與估值', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 8'], roles: ['Research', 'IB & corporate finance', 'Banking & wealth', 'Markets'],
    sum: '深度版：由基本分析框架開始，講企業價值同股權價值、自由現金流折現（DCF）、CAPM 同 WACC、終值（永續增長）、敏感度分析、市盈率、EV/EBITDA、市賬率、股息折現模型同可比公司分析，再講香港市場特色（地產股資產淨值折讓、銀行市賬率、紅籌同 H 股估值差異），用完整數字示範，最後係研究報告同投行工作任務及 HKSI 考試重點。',
    s: [
      ['h', 'What fundamental analysis is for'],
      ['p', 'Fundamental analysis asks what a business is really worth, based on the cash it can generate for its owners. It starts with the economy and the industry, moves to the company\'s competitive position and management, and ends with a valuation: a number, or more honestly a range, that can be compared with the market price. If the value is well above the price, the share may be undervalued; if well below, overvalued. Analysts in research, investment banking, asset management and private banking all use the same toolkit.'],
      ['p', 'There are two families of valuation methods. Intrinsic methods, such as discounted cash flow and dividend discount models, value a company from its own forecast cash flows. Relative methods, such as price-to-earnings and EV/EBITDA multiples, value it by comparison with similar companies or past transactions. Professionals use both and explain any difference between them.'],
      ['f', 'health-table'],
      ['h', 'Before the numbers: industry, moat and management'],
      ['p', 'Valuation models are only as good as the forecasts that go into them, and forecasts depend on judgements about the business. Analysts often start with Porter\'s five forces: the power of suppliers and customers, the threat of new entrants and substitutes, and the intensity of competition. An industry where customers can switch easily and new competitors can enter cheaply will struggle to keep high margins, however good this year\'s numbers look.'],
      ['p', 'Within an industry, look for a durable competitive advantage, often called an economic moat: a strong brand, network effects, high switching costs, a licence or regulatory barrier, or a cost advantage from scale. Hong Kong examples include franchises protected by licences, such as utilities under schemes of control or the exchange operator, and businesses with scale advantages in property or logistics. Then assess management: their record of allocating capital, their alignment with minority shareholders, and governance. Many Hong Kong-listed companies are controlled by a family or a state shareholder, so related-party transactions and the treatment of minority investors deserve close attention.'],
      ['p', 'Environmental, social and governance factors are now part of mainstream analysis. HKEX requires listed companies to publish ESG reports and has introduced climate-related disclosure requirements aligned with international standards. A company facing high carbon costs, weak labour practices or poor governance may deserve a higher discount rate or lower long-term growth.'],
      ['h', 'Enterprise value and equity value'],
      ['p', 'Enterprise value (EV) is the value of the whole business, available to all providers of capital: shareholders and lenders. Equity value is the part that belongs to shareholders. The bridge between them is net debt: borrowings minus cash, plus other debt-like claims such as lease liabilities, preferred shares and minority interests where they apply. Market capitalisation, the share price times the number of shares, is the market\'s current equity value.'],
      ['m', 'Enterprise value = equity value + net debt (+ minority interests + other debt-like items);  equity value per share = equity value ÷ shares outstanding', 'Use diluted shares, which include options and convertible bonds that are likely to turn into shares.'],
      ['h', 'Theory: discounted cash flow'],
      ['p', 'A DCF values a company as the present value of its future free cash flows. Free cash flow to the firm is the cash left after operating costs, taxes, capital expenditure and investment in working capital, before any payments to lenders or shareholders. Because it belongs to both, it is discounted at the weighted average cost of capital and gives enterprise value.'],
      ['m', 'FCFF = EBIT × (1 − tax rate) + depreciation − capital expenditure − increase in working capital', 'Forecast FCFF explicitly for five to ten years, until the business reaches a steady state.'],
      ['p', 'No one can forecast every year for ever, so after the explicit period we estimate a terminal value. The most common method assumes cash flows grow at a constant rate for ever, using the Gordon growth formula. The growth rate should be no higher than long-run nominal economic growth, typically 2% to 3%. The alternative is an exit multiple, for example ten times final-year EBITDA.'],
      ['m', 'Terminal value at year n = FCFₙ × (1 + g) ÷ (WACC − g);  EV = Σ FCFₜ ÷ (1 + WACC)ᵗ + TV ÷ (1 + WACC)ⁿ', 'g must be below WACC. As g approaches WACC the value explodes, which is a warning sign, not a result.'],
      ['f', 'dcf'],
      ['h', 'The discount rate: CAPM and WACC'],
      ['p', 'Shareholders bear more risk than lenders and so require a higher return. The capital asset pricing model estimates the cost of equity as the risk-free rate plus beta times the equity risk premium. Beta measures how much a share moves with the market: above 1 means more volatile than the market, below 1 less. The cost of debt is the rate the company would pay to borrow today, reduced by the tax saving on interest. WACC weights the two by their market values.'],
      ['m', 'Cost of equity = r_f + β × (E(R_m) − r_f);  WACC = E/V × k_e + D/V × k_d × (1 − t)', 'r_f = risk-free rate, β = beta, E(R_m) − r_f = equity risk premium, E = equity value, D = debt value, V = E + D, t = tax rate.'],
      ['w', 'Estimate WACC for a Hong Kong company', ['Risk-free rate 4.0% (long-term government yield); beta 1.2; equity risk premium 6.0%.', 'Cost of equity = 4.0% + 1.2 × 6.0% = 11.2%.', 'Pre-tax cost of debt 5.5%; profits tax 16.5% → after-tax 5.5% × 0.835 = 4.59%.', 'Market-value weights: equity 60%, debt 40%.', 'WACC = 0.6 × 11.2% + 0.4 × 4.59% = 6.72% + 1.84% = 8.56%, rounded to 8.5%.'], 'For a company that earns most of its profit in mainland China, analysts often add a country risk premium, or use a higher equity risk premium, which raises WACC and lowers the value.'],
      ['f', 'd14-wacc'],
      ['h', 'A full DCF, step by step'],
      ['w', 'Value Harbour Logistics', ['Free cash flow last year HK$100m, expected to grow 5% a year for five years: 105.0, 110.3, 115.8, 121.6, 127.6.', 'Discount at 8.5%: present values 96.8, 93.7, 90.6, 87.7, 84.9 → total HK$453.6m.', 'Terminal value at year 5 with g = 2.5%: 127.6 × 1.025 ÷ (0.085 − 0.025) = HK$2,180.3m.', 'Present value of terminal value = 2,180.3 ÷ 1.085⁵ = HK$1,450.0m.', 'Enterprise value = 453.6 + 1,450.0 = HK$1,903.7m; net debt HK$300m → equity value HK$1,603.7m.', '100 million shares → HK$16.04 per share.'], 'Three quarters of the value (76%) comes from the terminal value. This is normal and is exactly why the terminal assumptions deserve the most scrutiny.'],
      ['f', 'd14-dcf'],
      ['f', 'd14-bridge'],
      ['f', 'd14-sens'],
      ['h', 'Relative valuation: multiples and comparables'],
      ['p', 'Multiples value a company by applying the ratio at which similar companies trade. Choosing the peer group is the most important judgement: peers should have similar business models, growth, risk and accounting. In Hong Kong, an analyst valuing a consumer company might compare it with peers listed in Hong Kong, mainland China and the rest of Asia, adjusting for differences in growth and for the discount at which Hong Kong-listed shares have often traded relative to their mainland A-share equivalents.'],
      ['f', 'd14-multiples'],
      ['w', 'Comparable company analysis', ['Three listed peers trade at EV/EBITDA of 8×, 9× and 10×; the median is 9×.', 'Harbour Logistics\' EBITDA is HK$200m → implied EV = 9 × 200 = HK$1,800m.', 'Less net debt HK$300m → equity value HK$1,500m → HK$15.00 per share.', 'Cross-check with P/E: peers trade at 14× earnings; EPS is HK$1.05 → HK$14.70 per share.'], 'The multiples give about HK$15, the DCF about HK$16. An analyst would explain the gap: perhaps the DCF assumes faster growth than the market is pricing in for peers.'],
      ['f', 'd14-football'],
      ['h', 'Dividend discount model and special sectors'],
      ['p', 'For companies that pay out most of their earnings, such as utilities, REITs and many Hong Kong banks, investors often value shares directly from dividends. The Gordon growth model gives value as next year\'s dividend divided by the cost of equity minus the dividend growth rate. Banks are usually valued on price-to-book against their return on equity: a bank that earns an ROE above its cost of equity deserves to trade above book value.'],
      ['m', 'P₀ = D₁ ÷ (k_e − g);   justified P/B = (ROE − g) ÷ (k_e − g)', 'A utility paying HK$3.00 next year, with k_e = 7% and g = 2%, is worth 3.00 ÷ 0.05 = HK$60. A bank with ROE 11%, k_e 10% and g 3% has a justified P/B of 8 ÷ 7 = 1.14×.'],
      ['b', 'Hong Kong property: discount to NAV', 'Hong Kong property developers and landlords are usually valued against their net asset value (NAV): the market value of their properties less net debt, per share. They have often traded at discounts of 40% to 60% to NAV, reflecting family control, low payout ratios and doubts about valuers\' figures. An analyst\'s call is often about whether that discount will narrow or widen.'],
      ['f', 'margin-safety'],
      ['h', 'In practice: research reports and deal work'],
      ['p', 'An equity research report states a rating (buy, hold or sell), a target price for the next twelve months, the valuation method, the key assumptions and the risks to the call. In investment banking, the same tools support IPO pricing, mergers and fairness opinions, where the range of values from different methods is presented in a football field chart. In private banking, relationship managers use research ratings and target prices to discuss ideas with clients, but must still check suitability and must not present a target price as a promise.'],
      ['b', 'Workplace task', 'Your team head asks: “Why is our target price HK$16 when the stock is at HK$13?” A strong answer: “Our DCF at 8.5% WACC and 2.5% terminal growth gives HK$16.0; peers on 9× EV/EBITDA imply HK$15. The market is pricing about 1% lower terminal growth. The upside depends on margins holding; at 9.5% WACC the value falls to about HK$13.”'],
      ['b', 'Regulation note', 'In Hong Kong, research analysts who publish reports to the public are regulated by the SFC and must disclose conflicts of interest, such as their firm acting for the company, and must not trade against their own recommendations. Selective disclosure of price-sensitive information before publication can be market misconduct.'],
      ['b', 'HKSI exam focus', 'Know the difference between fundamental and technical analysis, how to calculate P/E, P/B, dividend yield, EV/EBITDA and the dividend discount model, how CAPM and beta work, and what makes a share look cheap or expensive. Be ready to say which multiple suits which kind of company.']
    ],
    kw: [
      ['fundamental analysis', '基本分析'], ['intrinsic value', '內在價值'], ['relative valuation', '相對估值'], ['enterprise value', '企業價值'], ['equity value', '股權價值'], ['market capitalisation', '市值'],
      ['net debt', '淨債務'], ['minority interests', '非控股權益'], ['diluted shares', '攤薄後股數'],
      ['discounted cash flow', '現金流折現法'], ['free cash flow to the firm', '企業自由現金流'], ['explicit forecast period', '明確預測期'], ['terminal value', '終值'], ['Gordon growth model', '戈登增長模型'], ['exit multiple', '退出倍數'],
      ['cost of capital', '資金成本'], ['weighted average cost of capital', '加權平均資金成本'], ['cost of equity', '股本成本'], ['cost of debt', '債務成本'], ['risk-free rate', '無風險利率'], ['beta', '貝他系數'], ['equity risk premium', '股票風險溢價'], ['country risk premium', '國家風險溢價'],
      ['sensitivity analysis', '敏感度分析'], ['price-to-earnings ratio', '市盈率'], ['EV/EBITDA', '企業價值倍數'], ['price-to-book ratio', '市賬率'], ['dividend yield', '股息率'], ['peer group', '同業組別'], ['comparable companies', '可比公司'], ['precedent transactions', '先例交易'],
      ['dividend discount model', '股息折現模型'], ['payout ratio', '派息比率'], ['net asset value', '資產淨值'], ['discount to NAV', '資產淨值折讓'],
      ['target price', '目標價'], ['rating', '評級'], ['football field', '估值區間圖'], ['fairness opinion', '公平意見'], ['margin of safety', '安全邊際'], ['A-H premium', 'A／H 股溢價'], ['five forces', '五力分析'], ['economic moat', '經濟護城河'], ['switching costs', '轉換成本'], ['related-party transaction', '關連交易'], ['governance', '企業管治']
    ],
    kp: [
      'Intrinsic methods (DCF, DDM) value a company from its own cash flows; relative methods value it against peers or deals.',
      'EV = equity value + net debt; per-share value uses diluted shares.',
      'FCFF = EBIT × (1 − t) + depreciation − capex − increase in working capital, discounted at WACC.',
      'TV = FCFₙ × (1 + g) ÷ (WACC − g); the terminal value is often 60–80% of EV, so test it.',
      'k_e = r_f + β × ERP; WACC = E/V × k_e + D/V × k_d × (1 − t).',
      'Always show a sensitivity table; a 1-point change in WACC can move value by about 20%.',
      'Match the multiple to the business: P/B for banks, EV/EBITDA for capital-heavy firms, NAV discount for HK property.',
      'Research is regulated: disclose conflicts and never present a target price as a guarantee.'
    ],
    q: [
      ['Enterprise value minus net debt equals:', 'Equity value', 'EBITDA', 'Book value', 0],
      ['Risk-free rate 4%, beta 1.2, equity risk premium 6%. Cost of equity is:', '7.2%', '10.0%', '11.2%', 2],
      ['Why is the cost of debt multiplied by (1 − tax rate) in WACC?', 'Interest is tax-deductible', 'Debt is riskier than equity', 'Lenders pay tax', 0],
      ['Final-year FCF is 127.6, g = 2.5%, WACC = 8.5%. Terminal value is closest to:', '1,500', '2,180', '5,230', 1],
      ['In a typical DCF the terminal value is:', 'A small part of the value', 'Often more than half of the value', 'Ignored', 1],
      ['Which multiple is most commonly used for banks?', 'EV/EBITDA', 'Price-to-book', 'EV/sales', 1],
      ['A utility will pay HK$3.00 next year; k_e = 7%, g = 2%. Its DDM value is:', 'HK$42.86', 'HK$60.00', 'HK$150.00', 1],
      ['If WACC rises with everything else unchanged, the DCF value:', 'Rises', 'Falls', 'Is unchanged', 1],
      ['Hong Kong property developers are usually compared with:', 'Their net asset value', 'Their revenue', 'Their number of staff', 0],
      ['Which is an example of an economic moat?', 'A one-off rise in sales', 'High customer switching costs', 'A high share price', 1],
      ['A beta of 0.7 means the share has tended to be:', 'More volatile than the market', 'Less volatile than the market', 'Unrelated to the market', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c14'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
