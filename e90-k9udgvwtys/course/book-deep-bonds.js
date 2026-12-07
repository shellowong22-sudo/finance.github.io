// Deep chapter: Bonds and Fixed Income (replaces the short version of chapter c7).
// Theory → formulas → worked calculations → Hong Kong market → desk practice → HKSI exam focus.
// Figures marked "Illustrative" use made-up but internally consistent numbers.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  /* ---------- helpers ---------- */
  function px(c, n, y, f) { f = f || 1; var cf = c / f, r = y / 100 / f, v = 0; for (var t = 1; t <= n * f; t++) v += cf / Math.pow(1 + r, t); return v + 100 / Math.pow(1 + r, n * f); }
  function modDur(c, n, y) { var r = y / 100, P = 0, M = 0; for (var t = 1; t <= n; t++) { var cf = t < n ? c : c + 100, pv = cf / Math.pow(1 + r, t); P += pv; M += t * pv; } return M / P / (1 + r); }
  function conv(c, n, y) { var r = y / 100, P = 0, C = 0; for (var t = 1; t <= n; t++) { var cf = t < n ? c : c + 100, pv = cf / Math.pow(1 + r, t); P += pv; C += t * (t + 1) * cf / Math.pow(1 + r, t + 2); } return C / P; }
  function bootstrap(par) { // par yields (%) for years 1..n → spot and 1-year forward rates (%)
    var spot = [], fwd = [];
    for (var i = 0; i < par.length; i++) {
      var c = par[i], pvc = 0;
      for (var j = 0; j < i; j++) pvc += c / Math.pow(1 + spot[j] / 100, j + 1);
      var s = (Math.pow((100 + c) / (100 - pvc), 1 / (i + 1)) - 1) * 100;
      spot.push(s);
      fwd.push(i === 0 ? s : (Math.pow(1 + s / 100, i + 1) / Math.pow(1 + spot[i - 1] / 100, i) - 1) * 100);
    }
    return { spot: spot, fwd: fwd };
  }
  var pct = function (v) { return (Math.round(v * 100) / 100) + '%'; };

  /* ---------- new figures ---------- */
  FIG['bd-hk-market'] = { t: 'The Hong Kong bond market at a glance',
    cap: 'Main segments. Exchange Fund paper and most institutional bonds settle through the HKMA\'s Central Moneymarkets Unit (CMU).',
    r: function () { return vzTable({ head: ['Segment', 'Issuer', 'Who buys it'], rows: [
      ['Exchange Fund Bills and Notes', 'HKMA, for the Exchange Fund\nused to manage HKD liquidity', 'Banks, money market funds'],
      ['HKSAR Government Bonds', 'Government bond programmes\ninstitutional, green, infrastructure', 'Banks, insurers, funds'],
      ['Retail government bonds', 'iBond (inflation-linked)\nSilver Bond (residents aged 60+)', 'Individuals'],
      ['Corporate and bank bonds', 'HK and mainland companies,\nbanks, property developers', 'Funds, private banks'],
      ['Offshore RMB (“dim sum”)', 'Bonds in CNH issued in Hong Kong', 'Investors who want RMB exposure'],
      ['Bond Connect', 'Mainland China interbank bonds\nNorthbound 2017, Southbound 2021', 'Global and mainland institutions'] ] }); } };

  FIG['bd-dirty'] = { t: 'Clean price, accrued interest and dirty price',
    cap: 'Illustrative 4% bond paying coupons every six months, with yields unchanged. Accrued interest builds up day by day and drops to zero when a coupon is paid. Screens quote the clean price; you pay the dirty price.',
    r: function () { var x = vrange(0, 12, 0.25); return vzLine({ x: x, xlab: 'Months since purchase', ylab: 'Price per 100', xticks: [0, 3, 6, 9, 12], ymin: 99.5, ymax: 102.4,
      hfmt: function (v) { return v.toFixed(2); }, yfmt: function (v) { return v.toFixed(1); }, hx: function (m) { return 'Month ' + m; },
      series: [{ n: 'Clean price', c: 5, v: x.map(function () { return 100; }) }, { n: 'Dirty price', c: 1, v: x.map(function (m) { var a = (m % 6) / 6 * 2; return 100 + (m > 0 && m % 6 === 0 ? 0 : a); }) }],
      marks: [{ x: 6, y: 100, t: 'coupon paid', c: 4, dx: 4, dy: 14 }] }); } };

  FIG['bd-convexity'] = { t: 'Duration is a straight line; real prices curve',
    cap: 'Five-year bond, 5% annual coupon, starting at a 5% yield (price 100). The straight line is the duration estimate; the curve is the true price. The gap is convexity, and it always works in the bondholder\'s favour.',
    ctl: [{ k: 'd', t: 'Yield change (bp)', min: -300, max: 300, step: 25, v: 100, f: function (v) { return (v > 0 ? '+' : '') + v + ' bp'; } }],
    r: function (p) { var x = vrange(1, 9, 0.25), D = modDur(5, 5, 5); return vzLine({ x: x, xlab: 'Market yield (%)', ylab: 'Price', xticks: [1, 3, 5, 7, 9], xfmt: function (v) { return v + '%'; },
      yfmt: function (v) { return String(Math.round(v)); }, hfmt: function (v) { return v.toFixed(2); }, hx: function (y) { return 'Yield ' + y + '%'; },
      series: [{ n: 'True price', c: 1, v: x.map(function (y) { return px(5, 5, y); }) }, { n: 'Duration estimate', c: 4, dash: true, v: x.map(function (y) { return 100 * (1 - D * (y - 5) / 100); }) }],
      vlines: [{ x: 5 + p.d / 100, t: (5 + p.d / 100).toFixed(2) + '%' }] }); },
    out: function (p) { var dy = p.d / 100, D = modDur(5, 5, 5), C = conv(5, 5, 5), act = (px(5, 5, 5 + dy) - 100), est = -D * dy, cx = est + 0.5 * C * dy * dy / 100;
      return 'Yield ' + (p.d > 0 ? 'up ' : 'down ') + Math.abs(p.d) + ' bp: true price change <b>' + act.toFixed(2) + '%</b>, duration estimate <b>' + est.toFixed(2) + '%</b>, duration + convexity <b>' + cx.toFixed(2) + '%</b>.'; } };

  FIG['bd-dv01'] = { t: 'DV01 grows with maturity',
    cap: 'Money lost on HK$10 million face value of a 4% bond priced at par when its yield rises by one basis point (0.01%). Illustrative.',
    r: function () { var m = [1, 2, 3, 5, 7, 10, 20, 30]; return vzBars({ cats: m.map(function (n) { return n + 'y'; }), series: [{ n: 'DV01 (HK$)', v: m.map(function (n) { return Math.round(modDur(4, n, 4) * 1e7 * 0.0001); }) }],
      vfmt: function (v) { return v >= 1000 ? (Math.round(v / 100) / 10) + 'k' : String(v); }, yfmt: 'k' }); } };

  FIG['bd-spot-fwd'] = { t: 'Par, spot and forward curves',
    cap: 'Illustrative upward-sloping par curve. Spot (zero-coupon) rates are bootstrapped from it; one-year forward rates show the rate the market implies for each future year. When the curve slopes up, forwards sit above spots, and spots above par yields.',
    r: function () { var par = [3.0, 3.5, 3.8, 4.0, 4.15, 4.25, 4.33, 4.4, 4.45, 4.5], b = bootstrap(par), x = vrange(1, 10, 1);
      return vzLine({ x: x, xlab: 'Maturity (years)', ylab: 'Rate (%)', xticks: [1, 2, 4, 6, 8, 10], yfmt: function (v) { return v.toFixed(1); }, hfmt: function (v) { return v.toFixed(2) + '%'; }, hx: function (n) { return n + ' years'; },
        series: [{ n: 'Par yield', c: 5, v: par }, { n: 'Spot rate', c: 1, v: b.spot }, { n: '1-year forward', c: 2, v: b.fwd }] }); } };

  FIG['bd-spread'] = { t: 'What a credit spread pays you for',
    cap: 'Illustrative five-year BBB corporate bond. Only part of the spread is the expected loss from default; the rest pays for liquidity and for bearing uncertainty.',
    r: function () { return vzWaterfall({ vfmt: function (v) { return v.toFixed(1) + '%'; }, steps: [{ n: 'Government\nyield', v: 3.8, t: 'total' }, { n: 'Expected\nloss', v: 1.2 }, { n: 'Liquidity', v: 0.3 }, { n: 'Risk\npremium', v: 0.7 }, { n: 'Corporate\nyield', t: 'total' }] }); } };

  FIG['bd-quote'] = { t: 'Reading a dealer\'s bond quote',
    cap: 'Illustrative run. Prices are clean, per 100 of face value. A higher bid price means a lower bid yield, so the yield columns run the other way.',
    r: function () { return vzTable({ head: ['Bond', 'Bid / Ask price', 'Bid / Ask yield', 'Size'], rows: [
      ['HKGB 3.25% 2029', '99.10 / 99.25', '3.58% / 3.52%', '50m × 50m'],
      ['ABC Bank 4.50% 2028\nUSD senior', '100.40 / 100.65', '4.31% / 4.17%', '5m × 3m'],
      ['XYZ Prop 6.00% 2027\nUSD, BB', '93.50 / 94.50', '8.95% / 8.35%', '1m × 1m'] ] }); } };

  FIG['bd-lifecycle'] = { t: 'The life of a bond trade',
    cap: 'Typical secondary-market trade. Many bonds settle two business days after the trade date (T+2); check the convention for each market.',
    r: function () { return vzSteps({ steps: [['Pre-trade', 'suitability, limits, best price from several dealers'], ['Execute', 'agree price, size and settlement date'], ['Confirm and book', 'trade captured; confirmation matched with the dealer'], ['Settle', 'delivery versus payment in CMU, Euroclear or Clearstream'], ['Hold and service', 'coupons, corporate actions, daily valuation'], ['Risk and report', 'DV01, credit limits, P&L explained every day']] }); } };

  /* ---------- the chapter ---------- */
  var DEEP = {
    t: 'Bonds and Fixed Income', zh: '債券與固定收益', lv: 'B2–C1', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 8'], roles: ['Markets', 'Banking & wealth', 'Risk', 'Research'],
    sum: '深度版：債券的結構、定價公式、應計利息、各種收益率、即期與遠期利率、久期、DV01、凸性、信用利差，以及香港債券市場（外匯基金票據、政府債券、Bond Connect、CMU 結算）、交易流程、合規與適合性。每節有公式、計算例子、實務場景同 HKSI 考試重點。',
    s: [
      ['h', 'What a bond really is'],
      ['p', 'A bond is a tradable loan. The issuer borrows money today and promises a fixed schedule of payments: a coupon at regular intervals and the face value, or principal, at maturity. Because the schedule is set in the bond\'s legal documents, bonds are called fixed income. What is not fixed is the price: once a bond is issued, it trades every day, and its price moves with interest rates, with the issuer\'s credit quality and with supply and demand.'],
      ['p', 'Every bond can be described by a short list of terms: the issuer, the currency, the face value, the coupon rate and how often it is paid, the maturity date, the day-count convention, the ranking (senior or subordinated, secured or unsecured), any embedded options such as a call, the governing law and an identifier such as an ISIN. A trader, a relationship manager and a risk manager all start from this term sheet before they talk about price.'],
      ['f', 'bond-cash'],
      ['h', 'The Hong Kong bond market'],
      ['p', 'Hong Kong has a deep market in short-term government paper and a large offshore market in US dollar and renminbi bonds. Exchange Fund Bills and Notes are issued by the HKMA and help it manage Hong Kong dollar liquidity under the Linked Exchange Rate System. The government also issues institutional bonds, green and infrastructure bonds, and retail bonds such as the inflation-linked iBond and the Silver Bond for residents aged 60 or above.'],
      ['p', 'Many Asian companies, banks and property developers issue US dollar bonds that are arranged, sold and traded in Hong Kong, and offshore renminbi bonds, known as dim sum bonds, are issued here in CNH. Through Bond Connect, international investors can buy bonds in mainland China\'s interbank market, and mainland institutions can buy offshore bonds in the other direction. Settlement for Hong Kong dollar bonds and Exchange Fund paper runs through the HKMA\'s Central Moneymarkets Unit, or CMU; international bonds usually settle through Euroclear or Clearstream.'],
      ['f', 'bd-hk-market'],
      ['h', 'Theory: a bond is worth the present value of its cash flows'],
      ['p', 'The price of any bond is the sum of its future cash flows, each discounted back to today. If the market requires a yield of y per period, a coupon C paid in period t is worth C divided by (1 + y) to the power t. The face value at maturity is discounted in the same way. This single idea explains almost everything about bond prices.'],
      ['m', 'P = C/(1+y) + C/(1+y)² + … + (C + F)/(1+y)ⁿ', 'P = price, C = coupon per period, F = face value, y = yield per period, n = number of periods. For a semi-annual bond, halve the annual coupon and the annual yield, and double the number of years.'],
      ['w', 'Price a three-year bond', ['Terms: face value 100, coupon 4% paid once a year, three years to maturity, market yield 5%.', 'Year 1: 4 ÷ 1.05 = 3.8095', 'Year 2: 4 ÷ 1.05² = 3.6281', 'Year 3: 104 ÷ 1.05³ = 89.8391'], 'Price = 3.8095 + 3.6281 + 89.8391 = 97.28. The bond trades at a discount because its 4% coupon is below the 5% the market requires.'],
      ['p', 'Three rules follow directly from the formula. When the yield equals the coupon, the price is exactly 100, which is called par. When the yield is above the coupon, the price is below par, at a discount. When the yield is below the coupon, the price is above par, at a premium. And as the bond approaches maturity, its price is pulled towards 100, an effect known as pull to par.'],
      ['f', 'price-yield'],
      ['h', 'Clean price, dirty price and accrued interest'],
      ['p', 'Coupons are paid on fixed dates, but bonds trade on any day. If you buy a bond halfway between two coupons, the seller has earned half of the next coupon, so you must pay it to them. This amount is called accrued interest. Dealers quote the clean price, without accrued interest, so that the quoted price does not jump on coupon dates. The amount you actually pay is the dirty price, also called the full or invoice price.'],
      ['m', 'Dirty price = clean price + accrued interest;  accrued interest = annual coupon × days since last coupon ÷ days in the year', 'The day-count convention decides how days are counted. Hong Kong dollar bonds commonly use Actual/365; US Treasuries use Actual/Actual; many corporate bonds use 30/360.'],
      ['w', 'Accrued interest on a settlement', ['A 4% bond, Actual/365, settles 73 days after its last coupon date.', 'Accrued interest = 4 × 73 ÷ 365 = 0.80 per 100 of face value.', 'The clean price is 99.50, so the dirty price is 99.50 + 0.80 = 100.30.', 'For HK$10 million face value, the buyer pays 10,000,000 × 100.30% = HK$10,030,000.'], 'The quote says 99.50, but the cash that moves at settlement is HK$10.03 million. Confusing the two is one of the most common errors new staff make.'],
      ['f', 'bd-dirty'],
      ['h', 'Measuring return: from current yield to yield to worst'],
      ['p', 'The current yield is simply the annual coupon divided by the clean price. For the three-year bond above, 4 ÷ 97.28 = 4.11%. It is easy to calculate but ignores the gain from buying below par. The yield to maturity, or YTM, is the single discount rate that makes the present value of all cash flows equal the dirty price. It assumes you hold the bond to maturity, receive every payment and reinvest each coupon at the same yield, which is why it is a convention, not a promise.'],
      ['p', 'Some bonds can be repaid early by the issuer. For a callable bond, investors also calculate the yield to call, assuming the bond is repaid on the first call date, and then quote the yield to worst, the lowest of the yields across all possible repayment dates. A 6% five-year bond priced at 103 that can be called at 100 in two years has a yield to maturity of about 5.30% but a yield to call of only about 4.40%. A careful salesperson quotes the 4.40%.'],
      ['b', 'Desk language', '“Where is the 2029?” means “what is your price for the bond maturing in 2029?”. “99.10, 99.25” gives the bid and the offer. “Tighter” means a smaller spread over government bonds, so a higher price; “wider” means a larger spread and a lower price.'],
      ['h', 'Spot rates, forward rates and the shape of the curve'],
      ['p', 'A coupon bond is really a bundle of zero-coupon payments, each of which should be discounted at its own rate. These rates are called spot rates, or zero rates. They can be derived from the prices of coupon bonds by a process called bootstrapping: start with the shortest bond, solve for its spot rate, and use it to strip the coupons out of the next bond.'],
      ['w', 'Bootstrap a two-year spot rate', ['The one-year par yield is 3.00%, so the one-year spot rate s₁ = 3.00%.', 'A two-year bond with a 3.50% annual coupon trades at par: 3.5 ÷ 1.03 + 103.5 ÷ (1 + s₂)² = 100.', '3.5 ÷ 1.03 = 3.3981, so 103.5 ÷ (1 + s₂)² = 96.6019, and (1 + s₂)² = 1.071399.', 's₂ = 3.509%.', 'The one-year rate, one year forward: (1.03509)² ÷ 1.03 − 1 = 4.02%.'], 'The market is implying that one-year rates will be about 4.02% a year from now. Traders compare this forward rate with their own view of the central bank to decide whether bonds are cheap or expensive.'],
      ['f', 'bd-spot-fwd'],
      ['p', 'The yield curve plots yields against maturity. An upward-sloping curve reflects expected rate rises and the term premium investors demand for lending for longer. A flat or inverted curve usually signals that the market expects central banks to cut rates, often because growth is slowing. Because the Hong Kong dollar is linked to the US dollar, short-term HKD rates such as HIBOR tend to follow US rates, but they can move away from them for weeks when Hong Kong dollar liquidity is tight or abundant.'],
      ['f', 'yield-curves'],
      ['h', 'Interest rate risk: duration, DV01 and convexity'],
      ['p', 'Duration is the most important risk number in fixed income. Macaulay duration is the weighted-average time until the cash flows are received, with each time weighted by the present value of the payment. Modified duration converts this into price sensitivity: it tells you the approximate percentage change in price for a one-percentage-point change in yield.'],
      ['m', 'Modified duration = Macaulay duration ÷ (1 + y);  %ΔP ≈ − modified duration × Δy;  DV01 = modified duration × dirty price × face value × 0.0001', 'DV01, also called PV01 or the “dollar value of a basis point”, is the money gained or lost when the yield moves by 0.01%. Traders and risk managers set limits in DV01 because it adds up across bonds and swaps.'],
      ['w', 'Duration and DV01 of a five-year bond', ['Terms: 5% annual coupon, five years, yield 5%, so the price is 100.', 'Macaulay duration = 4.55 years; modified duration = 4.55 ÷ 1.05 = 4.33.', 'If yields rise by 1 percentage point, the price falls by about 4.33%.', 'DV01 on HK$10 million: 4.33 × 100% × 10,000,000 × 0.0001 ≈ HK$4,330 per basis point.', 'A 25 basis point rise in yields costs about 25 × 4,330 ≈ HK$108,000.'], 'This is the calculation a risk manager runs every morning: position size times DV01 times the expected move.'],
      ['f', 'duration-bars'],
      ['f', 'bd-dv01'],
      ['p', 'Duration is a straight-line approximation, but the true price–yield relationship is curved. Convexity measures that curvature. For an ordinary bond, convexity means prices rise more when yields fall than they drop when yields rise by the same amount. For the five-year bond, a 1% rise in yields gives a true fall of 4.21%, not 4.33%, while a 1% fall gives a rise of 4.45%. Adding the convexity term, one half times convexity times the yield change squared, closes most of the gap.'],
      ['m', '%ΔP ≈ − D_mod × Δy + ½ × Convexity × (Δy)²', 'With convexity of about 23.9 for the five-year bond and Δy = 0.01: −4.33% + ½ × 23.9 × 0.0001 = −4.21%.'],
      ['f', 'bd-convexity'],
      ['b', 'Callable bonds behave differently', 'When yields fall, the issuer is more likely to call the bond and refinance more cheaply, so the price stops rising near the call price. This is negative convexity. Mortgage-backed securities show the same pattern because home owners repay early when rates fall.'],
      ['h', 'Credit risk: ratings, spreads and expected loss'],
      ['p', 'A government bond in its own currency is usually treated as free of default risk. Every other bond pays a credit spread, the extra yield over a government bond of the same maturity. Rating agencies such as S&P Global, Moody\'s and Fitch grade issuers from AAA down to D. Bonds rated BBB− or above by S&P and Fitch, or Baa3 or above by Moody\'s, are investment grade; anything lower is high yield.'],
      ['f', 'ratings'],
      ['m', 'Expected loss = probability of default (PD) × loss given default (LGD) × exposure at default (EAD)', 'LGD is one minus the recovery rate. Senior secured bonds usually recover more than subordinated bonds, so they have a lower LGD.'],
      ['w', 'Is the spread enough?', ['A five-year BBB bond yields 6.0%; the government bond yields 3.8%; the spread is 2.2%.', 'Your credit analyst estimates an annual PD of 2% and a recovery rate of 40%, so LGD = 60%.', 'Expected loss = 2% × 60% = 1.2% a year.', 'The remaining 1.0% pays for liquidity and for the uncertainty around these estimates.'], 'If the analyst thinks the PD is really 3%, the expected loss rises to 1.8% and the bond no longer looks attractive. Credit investing is a judgement about whether the spread more than pays for the risk.'],
      ['f', 'bd-spread'],
      ['p', 'Spreads move with the economy and with each issuer\'s news. In a downturn, spreads on high-yield bonds can widen several percentage points in a few weeks, and liquidity can disappear, so even selling a small position becomes expensive. The Hong Kong market saw this clearly when spreads on Chinese property developers widened sharply from 2021 and many issuers defaulted or restructured their bonds.'],
      ['h', 'In practice: on the desk and with clients'],
      ['p', 'In the secondary market most bonds trade over the counter. An investor asks several dealers for a price, compares the quotes and executes with the best one. Quotes are given as a clean price and a yield, together with the size the dealer is willing to trade.'],
      ['f', 'bd-quote'],
      ['f', 'bd-lifecycle'],
      ['p', 'A relationship manager in a private bank might recommend a five-year bond to a client who needs income. Before the call, the manager checks the client\'s risk profile, investment experience and concentration, and whether the bond is a complex product or is available only to Professional Investors. On the call, the manager explains the yield, the credit rating, what happens if the issuer defaults, how the price changes if rates rise and how easily the client could sell before maturity.'],
      ['p', 'A trader manages the same bond as part of a book. The trader watches DV01 against limits, hedges rate risk with government bonds, interest rate swaps or futures, and keeps the credit spread exposure that the desk wants to hold. A risk manager checks that the positions, limits and daily profit and loss reconcile, and an operations analyst makes sure every trade settles and every coupon is received.'],
      ['b', 'Sample client explanation', '“This is a senior unsecured bond issued by ABC Bank, rated A−. At today\'s price of 100.65 the yield to maturity is about 4.2% a year in US dollars. If market rates rise by one percentage point, the price could fall by around 4%. Your capital is repaid in full at maturity only if the bank does not default, and you may receive less if you sell early.”'],
      ['h', 'Regulation and suitability in Hong Kong'],
      ['p', 'Bonds sold in Hong Kong are regulated by the SFC and, for banks, by the HKMA. A firm that recommends a bond must meet the suitability obligations in the SFC\'s Code of Conduct: it must know its client, understand the product and make sure the recommendation is reasonably suitable. Some bonds are complex products, for example perpetual, subordinated or callable bonds and bonds with loss-absorption features, and come with extra disclosure and warning requirements.'],
      ['p', 'Many bonds are offered only to Professional Investors. For individuals this generally means a portfolio of at least HK$8 million. Staff must never describe a bond as “safe” or “guaranteed” unless that is exactly what the documents say, and they must record why a product was considered suitable.'],
      ['b', 'HKSI exam focus', 'Expect questions on: the relationship between price and yield; premium, par and discount bonds; current yield and yield to maturity; the effect of maturity and coupon on interest rate risk; investment grade and high yield; the roles of the HKMA, CMU and Bond Connect; and suitability and complex product rules. Practise the calculations with a basic calculator, because the exam does not test spreadsheets.']
    ],
    kw: [
      ['bond', '債券'], ['issuer', '發行人'], ['coupon', '票息'], ['face value', '面值'], ['maturity', '到期日'], ['fixed income', '固定收益'],
      ['par', '平價（面值）'], ['premium', '溢價'], ['discount', '折讓'], ['pull to par', '趨向面值'],
      ['accrued interest', '應計利息'], ['clean price', '淨價'], ['dirty price', '全價（含息價）'], ['day-count convention', '計息天數慣例'],
      ['current yield', '當期收益率'], ['yield to maturity', '到期孳息率'], ['yield to call', '贖回孳息率'], ['yield to worst', '最差孳息率'],
      ['spot rate', '即期利率'], ['forward rate', '遠期利率'], ['bootstrapping', '拔靴法（逐步推算即期利率）'], ['yield curve', '孳息曲線'], ['term premium', '期限溢價'],
      ['Macaulay duration', '麥考利久期'], ['modified duration', '修正久期'], ['DV01', '基點價值（每基點價值變動）'], ['basis point', '基點'], ['convexity', '凸性'], ['negative convexity', '負凸性'],
      ['credit spread', '信用利差'], ['investment grade', '投資級'], ['high yield', '高收益（非投資級）'], ['probability of default', '違約概率'], ['loss given default', '違約損失率'], ['recovery rate', '回收率'],
      ['senior unsecured', '高級無抵押'], ['subordinated', '次級'], ['callable bond', '可贖回債券'],
      ['Exchange Fund Bills and Notes', '外匯基金票據及債券'], ['Central Moneymarkets Unit (CMU)', '債務工具中央結算系統'], ['Bond Connect', '債券通'], ['dim sum bond', '點心債'],
      ['delivery versus payment', '貨銀對付'], ['Professional Investor', '專業投資者'], ['complex product', '複雜產品'], ['suitability', '適合性']
    ],
    kp: [
      'A bond\'s price is the present value of its coupons and face value, discounted at the market yield.',
      'Yield above coupon means a discount price; yield below coupon means a premium price; prices are pulled to par at maturity.',
      'Quotes are clean prices; buyers pay the dirty price, which includes accrued interest under the bond\'s day-count convention.',
      'YTM assumes holding to maturity and reinvesting at the same yield; for callable bonds, quote the yield to worst.',
      'Spot rates are bootstrapped from coupon bonds; forward rates show the future rates the curve implies.',
      'Modified duration gives the % price change for a 1% yield move; DV01 gives the money per basis point; convexity corrects the straight-line estimate.',
      'A credit spread pays for expected loss (PD × LGD), liquidity and risk; high-yield spreads can widen fast in a downturn.',
      'In Hong Kong, Exchange Fund paper and HKD bonds settle in CMU; Bond Connect links Hong Kong with the mainland interbank market; SFC suitability and complex-product rules apply to sales.'
    ],
    q: [
      ['A 4% annual-coupon bond has three years left and the market yield is 5%. Its price per 100 is closest to:', '97.28', '100.00', '102.78', 0],
      ['A bond\'s yield is below its coupon rate. The bond trades:', 'At a discount', 'At par', 'At a premium', 2],
      ['A 4% Actual/365 bond settles 73 days after its last coupon. Accrued interest per 100 is:', '0.40', '0.80', '1.60', 1],
      ['Which price does a dealer\'s screen normally show?', 'The clean price', 'The dirty price', 'The invoice price', 0],
      ['A callable bond trades above its call price. Which yield should a salesperson quote?', 'The current yield', 'The yield to maturity', 'The yield to worst', 2],
      ['Modified duration is 6.5. Yields rise by 0.40 percentage points. The price changes by about:', '−0.4%', '−2.6%', '−6.5%', 1],
      ['A bond has a DV01 of HK$4,330. Yields fall by 10 basis points. The position:', 'Gains about HK$43,300', 'Loses about HK$43,300', 'Gains about HK$4,330', 0],
      ['For an ordinary bond, convexity means that for equal yield moves:', 'Price rises are larger than price falls', 'Price falls are larger than price rises', 'Price changes are always equal', 0],
      ['PD is 2% and the recovery rate is 40%. Annual expected loss is:', '0.8%', '1.2%', '2.0%', 1],
      ['Which S&P rating is the lowest investment-grade rating?', 'BB+', 'BBB−', 'A−', 1],
      ['Where do Exchange Fund Bills and Notes normally settle?', 'CCASS', 'The HKMA\'s Central Moneymarkets Unit', 'Euroclear only', 1],
      ['An individual client wants a bond offered only to Professional Investors. Generally, the client needs a portfolio of at least:', 'HK$1 million', 'HK$8 million', 'HK$80 million', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c7'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
