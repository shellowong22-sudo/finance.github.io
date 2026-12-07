// Deep chapter: Money, Interest and the Time Value of Money (replaces the short version of chapter c1).
// Theory → formulas → worked calculations → Hong Kong cases → workplace tasks → HKSI exam focus.
(function () {
  if (typeof BOOK === 'undefined' || typeof FIG === 'undefined') return;

  function pmt(P, r, n) { return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n)); }
  function k(v) { return Math.round(v / 1000).toLocaleString('en-US') + 'k'; }
  var hk = function (v) { return 'HK$' + Math.round(v).toLocaleString('en-US'); };

  FIG['d1-timeline'] = { t: 'Every finance problem is a cash-flow timeline',
    cap: 'Draw the timeline first: amounts, dates and signs (money out is negative, money in is positive). Then move every amount to the same date before you add anything up.',
    r: function () { return vzSteps({ steps: [['Today (t = 0)', 'present value, the price you pay, the loan you receive'], ['Each period (t = 1 … n)', 'coupons, rent, salary savings, loan instalments'], ['The end (t = n)', 'future value, the face value repaid, the lump sum at retirement'], ['Rate per period', 'match the rate to the period: monthly payments need a monthly rate'], ['Move money in time', 'compound forwards with (1 + r)ⁿ, discount backwards with ÷ (1 + r)ⁿ']] }); } };

  FIG['d1-ear'] = { t: 'The same 12% quoted rate, different real cost',
    cap: 'Effective annual rate (EAR) for a 12% nominal annual rate, by how often interest is compounded. The more often interest is added, the higher the true annual cost.',
    r: function () { var f = [['Yearly', 1], ['Half-yearly', 2], ['Quarterly', 4], ['Monthly', 12], ['Daily', 365]];
      return vzBars({ cats: f.map(function (x) { return x[0]; }), series: [{ n: 'EAR (%)', v: f.map(function (x) { return (Math.pow(1 + 0.12 / x[1], x[1]) - 1) * 100; }) }], ymin: 11.5, ymax: 12.9,
        vfmt: function (v) { return v.toFixed(2) + '%'; }, yfmt: function (v) { return v.toFixed(1) + '%'; } }); } };

  FIG['d1-mortgage'] = { t: 'What a mortgage really costs',
    cap: 'Monthly instalment on a Hong Kong mortgage loan at different interest rates. Move the sliders to change the loan size and the tenor. Illustrative; real loans also depend on the bank\'s pricing and HKMA lending rules.',
    ctl: [{ k: 'L', t: 'Loan amount (HK$ m)', min: 2, max: 10, step: 0.5, v: 5, f: function (v) { return 'HK$' + v + 'm'; } }, { k: 'n', t: 'Tenor (years)', min: 10, max: 30, step: 5, v: 30, f: function (v) { return v + ' years'; } }],
    r: function (p) { var x = vrange(1, 7, 0.25); return vzLine({ x: x, xlab: 'Mortgage rate (%)', ylab: 'Monthly instalment (HK$)', xticks: [1, 2, 3, 4, 5, 6, 7], xfmt: function (v) { return v + '%'; },
      yfmt: function (v) { return k(v); }, hfmt: function (v) { return hk(v); }, hx: function (r) { return 'Rate ' + r + '%'; },
      series: [{ n: 'Instalment', c: 1, v: x.map(function (r) { return pmt(p.L * 1e6, r / 1200, p.n * 12); }) }], vlines: [{ x: 3.5, t: '3.5%' }] }); },
    out: function (p) { var m = pmt(p.L * 1e6, 0.035 / 12, p.n * 12), m2 = pmt(p.L * 1e6, 0.045 / 12, p.n * 12);
      return 'At 3.5%: <b>' + hk(m) + '</b> a month, total interest <b>' + hk(m * p.n * 12 - p.L * 1e6) + '</b>. At 4.5%: <b>' + hk(m2) + '</b> a month (+' + hk(m2 - m) + ').'; } };

  FIG['d1-amort'] = { t: 'Early instalments are mostly interest',
    cap: 'Share of each monthly instalment that pays interest and that repays principal, HK$5 million, 30 years, 3.5%. In year 1 about two thirds of each payment is interest; by the final years almost all of it repays the loan.',
    r: function () { var P = 5e6, r = 0.035 / 12, m = pmt(P, r, 360);
      function row(y) { var b = P; for (var i = 0; i < (y - 1) * 12; i++) b -= m - b * r; var it = b * r, pc = m - it; return { n: 'Year ' + y, v: [Math.round(it / m * 100), 100 - Math.round(it / m * 100)] }; }
      return vzStack({ parts: ['Interest', 'Principal'], cls: [4, 1], rows: [row(1), row(10), row(20), row(30)] }); } };

  FIG['d1-npv'] = { t: 'NPV profile and IRR',
    cap: 'A HK$1 million investment that returns HK$300,000 a year for five years. NPV falls as the discount rate rises; the rate where NPV crosses zero is the IRR (about 15.2%). Accept the project if your required return is below the IRR.',
    r: function () { var cf = [-1e6, 3e5, 3e5, 3e5, 3e5, 3e5], x = vrange(0, 30, 1);
      function npv(r) { return cf.reduce(function (a, c, t) { return a + c / Math.pow(1 + r / 100, t); }, 0); }
      return vzLine({ x: x, xlab: 'Discount rate (%)', ylab: 'NPV (HK$)', xticks: [0, 5, 10, 15, 20, 25, 30], xfmt: function (v) { return v + '%'; }, yfmt: function (v) { return k(v); }, hfmt: function (v) { return hk(v); }, hx: function (r) { return 'Rate ' + r + '%'; },
        series: [{ n: 'NPV', c: 1, v: x.map(npv) }], vlines: [{ x: 8, t: 'required 8%' }, { x: 15.24, t: 'IRR 15.2%' }] }); } };

  FIG['d1-formulas'] = { t: 'Time value formula sheet',
    cap: 'r = rate per period, n = number of periods, PMT = payment per period. Learn these five; almost every exam calculation uses one of them.',
    r: function () { return vzTable({ head: ['Question', 'Formula', 'Example'], rows: [
      ['What will it grow to?', 'FV = PV × (1 + r)ⁿ', '100,000 at 4% for 5 years = 121,665'],
      ['What is it worth today?', 'PV = FV ÷ (1 + r)ⁿ', '121,665 in 5 years at 4% = 100,000'],
      ['Value of a fixed stream', 'PV = PMT × [1 − (1 + r)⁻ⁿ] ÷ r', '20,000 a year for 10 years at 5% = 154,435'],
      ['Loan instalment', 'PMT = PV × r ÷ [1 − (1 + r)⁻ⁿ]', 'HK$5m, 30 years, 3.5% = 22,452 a month'],
      ['True annual cost', 'EAR = (1 + APR ÷ m)ᵐ − 1', '12% compounded monthly = 12.68%'] ] }); } };

  var DEEP = {
    t: 'Money, Interest and the Time Value of Money', zh: '貨幣、利率與貨幣時間價值', lv: 'B1–B2', deep: 1,
    ex: ['HKSI Paper 7', 'HKSI Paper 8'], roles: ['Banking & wealth', 'Research', 'Markets', 'Risk'],
    sum: '深度版：貨幣時間價值係所有金融計算嘅基礎。本章講現值、終值、複利、名義利率同實際年利率（APR／EAR）、年金、按揭供款同攤還表、淨現值（NPV）同內部回報率（IRR）、實質利率同通脹，再用香港按揭、私人貸款、儲蓄同投資項目做計算例子，最後係工作場景同 HKSI 考試重點。',
    s: [
      ['h', 'Why a dollar today is worth more than a dollar tomorrow'],
      ['p', 'Money has a time value for three reasons. First, money you hold today can be invested and earn interest, so waiting has an opportunity cost. Second, inflation reduces what a dollar will buy in the future. Third, a promise to pay later carries risk: the payer may be late or may not pay at all. An interest rate is the price that compensates for all three, and it is the most important number in finance.'],
      ['p', 'Every valuation you will meet in a Hong Kong bank, broker or fund house, whether of a bond, a share, a mortgage, an insurance policy or a whole company, is the same calculation underneath: list the cash flows, decide the right rate, and move every amount to the same point in time. Once you can do this confidently, the rest of finance becomes a set of variations.'],
      ['f', 'd1-timeline'],
      ['h', 'Theory: compounding and discounting'],
      ['p', 'Simple interest is paid only on the original amount. Compound interest is paid on the original amount and on the interest already earned, so money grows exponentially. Moving money forward in time is called compounding; moving it back to today is called discounting. They are the same equation read in opposite directions.'],
      ['m', 'FV = PV × (1 + r)ⁿ;   PV = FV ÷ (1 + r)ⁿ', 'PV = present value, FV = future value, r = interest rate per period, n = number of periods. The term 1 ÷ (1 + r)ⁿ is the discount factor.'],
      ['w', 'Grow a time deposit', ['You place HK$100,000 in a deposit paying 4% a year, compounded annually, for five years.', 'FV = 100,000 × 1.04⁵ = 100,000 × 1.216653 = HK$121,665.', 'If interest is compounded monthly instead: FV = 100,000 × (1 + 0.04 ÷ 12)⁶⁰ = HK$122,100.', 'Simple interest would give only 100,000 × (1 + 0.04 × 5) = HK$120,000.'], 'Compounding added HK$1,665 over simple interest, and monthly compounding another HK$435. Over 30 years the gap becomes very large.'],
      ['f', 'fv-compound'],
      ['p', 'A quick mental check is the rule of 72: divide 72 by the interest rate in percent to estimate how many years it takes money to double. At 6% money doubles in about 12 years; at 3% it takes about 24 years. Bankers use it in client meetings; analysts use it to sanity-check spreadsheet results.'],
      ['f', 'pv-discount'],
      ['h', 'Quoted rates and true rates: APR and EAR'],
      ['p', 'Lenders usually quote a nominal annual rate, and interest is then charged monthly or daily. The effective annual rate, EAR, shows the true cost after compounding. In Hong Kong, banks and money lenders must disclose an annualised percentage rate for loans and credit cards, calculated under guidelines from the Hong Kong Association of Banks, so that customers can compare products that charge fees and interest in different ways.'],
      ['m', 'EAR = (1 + APR ÷ m)ᵐ − 1', 'APR = nominal annual rate, m = compounding periods per year. Monthly compounding: m = 12; daily: m = 365.'],
      ['w', 'The real cost of revolving credit-card debt', ['A card charges interest of 3% a month on unpaid balances, which is a nominal 36% a year.', 'EAR = (1 + 0.03)¹² − 1 = 1.4258 − 1 = 42.58%.', 'A HK$20,000 balance left unpaid for a year grows to about HK$28,500.'], 'Card interest is one of the most expensive forms of borrowing. A relationship manager who explains this clearly helps the client and avoids complaints later.'],
      ['f', 'd1-ear'],
      ['p', 'Hong Kong personal loans are often advertised with a monthly flat rate, which is charged on the original loan amount for the whole tenor even though the balance falls every month. A flat rate therefore looks much cheaper than it is. The APR, which the lender must also show, is the number to compare.'],
      ['w', 'Flat rate versus APR on a personal loan', ['A HK$100,000 loan for 36 months is advertised at a monthly flat rate of 0.2%.', 'Total interest = 100,000 × 0.2% × 36 = HK$7,200, so each instalment = 107,200 ÷ 36 = HK$2,977.78.', 'Solving the annuity formula for the rate that gives HK$2,977.78 a month on HK$100,000 over 36 months gives 0.381% a month.', 'APR ≈ 0.381% × 12 = 4.57%, more than three times the “2.4% a year” the flat rate seems to suggest, before any handling fee.'], 'When a client compares loans, always compare APRs that include fees, never flat rates.'],
      ['h', 'Annuities: valuing a stream of equal payments'],
      ['p', 'An annuity is a series of equal payments at regular intervals: monthly salary savings, mortgage instalments, bond coupons, rent, or a retirement income. Rather than discount each payment separately, we use the annuity formula. An ordinary annuity pays at the end of each period; an annuity due pays at the start, so each payment is worth one extra period of interest. Rent and insurance premiums are usually annuities due.'],
      ['m', 'PV of annuity = PMT × [1 − (1 + r)⁻ⁿ] ÷ r;   FV of annuity = PMT × [(1 + r)ⁿ − 1] ÷ r', 'For an annuity due, multiply either result by (1 + r). A perpetuity, which pays for ever, has PV = PMT ÷ r.'],
      ['w', 'Price a stream of income', ['A client is offered HK$20,000 a year for 10 years, first payment in one year. The required return is 5%.', 'PV = 20,000 × [1 − 1.05⁻¹⁰] ÷ 0.05 = 20,000 × 7.7217 = HK$154,435.', 'If the product costs HK$170,000, its implied return is below 5%; the client is overpaying.'], 'This is how a wealth adviser checks whether an annuity or savings insurance plan offers fair value: compare its price with the present value of the payments it guarantees.'],
      ['h', 'Mortgages and amortisation'],
      ['p', 'A mortgage is an annuity seen from the lender\'s side. The bank lends a sum today and receives equal monthly instalments. Each instalment first pays the interest due on the outstanding balance, and the rest repays principal. Because the balance is large at the beginning, early instalments are mostly interest; as the balance falls, more of each payment repays the loan. A table showing this month by month is called an amortisation schedule.'],
      ['m', 'Monthly instalment = L × i ÷ [1 − (1 + i)⁻ᴺ]', 'L = loan amount, i = annual rate ÷ 12, N = number of monthly payments.'],
      ['w', 'A typical Hong Kong mortgage', ['Loan HK$5,000,000, 30 years (360 months), rate 3.5% a year, so i = 0.2917% a month.', 'Instalment = 5,000,000 × 0.002917 ÷ [1 − 1.002917⁻³⁶⁰] = HK$22,452.', 'First month: interest 5,000,000 × 0.002917 = HK$14,583; principal repaid HK$7,869.', 'Total paid over 30 years = 22,452 × 360 = HK$8.08 million, of which HK$3.08 million is interest.', 'If the rate rises to 4.5%, the instalment rises to HK$25,334, about HK$2,900 more each month.'], 'Banks check affordability with a debt servicing ratio (DSR): monthly debt payments divided by monthly income. With income of HK$60,000, this instalment gives a DSR of 37.4%. The HKMA sets maximum DSR and loan-to-value limits and tests affordability at higher rates.'],
      ['f', 'd1-mortgage'],
      ['f', 'd1-amort'],
      ['b', 'Hong Kong mortgage pricing', 'Most Hong Kong mortgages are priced off HIBOR (an H-plan, for example one-month HIBOR + 1.3%) with a cap linked to the bank\'s prime rate (for example prime − 1.75%), or directly off prime (a P-plan). When HIBOR is low the borrower pays HIBOR plus the spread; when HIBOR spikes, the cap protects them. Explaining this structure is a daily task for mortgage staff.'],
      ['h', 'NPV and IRR: making investment decisions'],
      ['p', 'Companies and investors decide whether a project creates value by calculating its net present value: the present value of all future cash flows minus the investment today. A positive NPV means the project earns more than the required return and adds value; a negative NPV destroys value. The internal rate of return, IRR, is the discount rate that makes NPV exactly zero. It is popular because it is easy to compare with a hurdle rate, but it can mislead when cash flows change sign more than once or when projects differ in size.'],
      ['m', 'NPV = −C₀ + CF₁ ÷ (1 + r) + CF₂ ÷ (1 + r)² + … + CFₙ ÷ (1 + r)ⁿ;   IRR: the r at which NPV = 0', 'Use NPV to choose between mutually exclusive projects. IRR has no formula; it is found by trial and error or with a financial calculator.'],
      ['w', 'Should the company invest?', ['A Hong Kong logistics company can automate a warehouse for HK$1,000,000. Savings are HK$300,000 a year for five years. The required return is 8%.', 'PV of savings = 300,000 × [1 − 1.08⁻⁵] ÷ 0.08 = 300,000 × 3.9927 = HK$1,197,813.', 'NPV = 1,197,813 − 1,000,000 = +HK$197,813.', 'Trying rates shows NPV = 0 at about 15.2%, so IRR ≈ 15.2%.'], 'NPV is positive and IRR is well above the 8% hurdle, so the project should go ahead, provided the savings estimate is realistic. A good analyst also shows what happens if savings are 20% lower.'],
      ['f', 'd1-npv'],
      ['h', 'Inflation and real returns'],
      ['p', 'A nominal return is the return in dollars. A real return is the increase in purchasing power after inflation. If a deposit pays 4% while prices rise by 2.5%, the saver is only about 1.5% better off. Over long periods, inflation is the main enemy of cash savings, which is why retirement planning focuses on real returns.'],
      ['m', '1 + real rate = (1 + nominal rate) ÷ (1 + inflation);   approximately, real ≈ nominal − inflation', 'Exactly: 1.04 ÷ 1.025 − 1 = 1.46%. The approximation gives 1.5%. Hong Kong\'s inflation-linked iBond pays a coupon tied to local inflation to protect this real value.'],
      ['f', 'inflation'],
      ['f', 'real-return'],
      ['h', 'In practice: where you will use this at work'],
      ['p', 'A retail bank officer calculates loan instalments and explains APR. A relationship manager compares savings plans and annuities by their internal returns. An equity analyst discounts forecast cash flows to value a company. A bond trader prices every bond as the present value of its coupons. A risk manager discounts future losses. A corporate treasurer decides whether to pay suppliers early for a discount by comparing the implied annual rate with the company\'s cost of funds.'],
      ['f', 'd1-formulas'],
      ['b', 'Workplace task', 'Your manager asks: “Client Mrs Chan, 35, wants HK$6 million at 65. She can earn about 5% a year. How much should she save each month?” Using the future value of an annuity with i = 5% ÷ 12 and N = 360, the answer is about HK$7,210 a month. In your reply, state the assumptions (return, no withdrawals, fees ignored) and suggest checking her MPF balance, which already counts towards the target.'],
      ['b', 'HKSI exam focus', 'Expect calculations of simple and compound interest, present and future value, effective annual rate, annuities and loan instalments, and questions on the relationship between interest rates, inflation and real returns. Read each question carefully for the compounding frequency and whether payments are at the start or end of each period; these are the most common traps.']
    ],
    kw: [
      ['time value of money', '貨幣時間價值'], ['interest rate', '利率'], ['opportunity cost', '機會成本'], ['present value', '現值'], ['future value', '終值'],
      ['compound interest', '複利'], ['simple interest', '單利'], ['compounding', '複利計算'], ['discounting', '折現'], ['discount factor', '折現因子'], ['rule of 72', '72 法則'],
      ['nominal rate', '名義利率'], ['effective annual rate', '實際年利率'], ['annualised percentage rate', '年化利率（APR）'], ['compounding frequency', '複利頻率'], ['flat rate', '平息'], ['personal loan', '私人貸款'],
      ['annuity', '年金'], ['annuity due', '期初年金'], ['ordinary annuity', '期末年金'], ['perpetuity', '永續年金'],
      ['mortgage', '按揭'], ['instalment', '供款'], ['principal', '本金'], ['amortisation schedule', '攤還表'], ['outstanding balance', '未償還結餘'], ['tenor', '年期'],
      ['debt servicing ratio', '供款與入息比率（DSR）'], ['loan-to-value', '按揭成數（LTV）'], ['HIBOR', '香港銀行同業拆息'], ['prime rate', '最優惠利率'], ['H-plan', '拆息按揭計劃'],
      ['net present value', '淨現值'], ['internal rate of return', '內部回報率'], ['hurdle rate', '最低回報率'], ['cash flow', '現金流'],
      ['inflation', '通脹'], ['real return', '實質回報'], ['purchasing power', '購買力'], ['iBond', '通脹掛鈎債券']
    ],
    kp: [
      'Money has time value because of opportunity cost, inflation and risk; an interest rate prices all three.',
      'FV = PV × (1 + r)ⁿ and PV = FV ÷ (1 + r)ⁿ: compounding and discounting are the same equation.',
      'Always match the rate to the period; EAR = (1 + APR ÷ m)ᵐ − 1 shows the true annual cost.',
      'Annuity formulas value equal payment streams; an annuity due is worth one extra period of interest.',
      'Mortgage instalments are annuities; early payments are mostly interest, and DSR and LTV limits control affordability.',
      'NPV > 0 creates value; IRR is the rate that makes NPV zero, compared with a hurdle rate.',
      'Real return ≈ nominal return − inflation; long-term planning should be done in real terms.',
      'At work: draw the timeline, state the assumptions, and show the sensitivity to the rate.'
    ],
    q: [
      ['HK$100,000 is invested at 4% a year, compounded annually, for five years. The future value is closest to:', 'HK$120,000', 'HK$121,665', 'HK$124,000', 1],
      ['Using the rule of 72, money earning 6% a year doubles in about:', '6 years', '12 years', '18 years', 1],
      ['A card charges 3% a month. The effective annual rate is closest to:', '36.0%', '39.0%', '42.6%', 2],
      ['A personal loan is quoted at a 0.2% monthly flat rate. Its APR is:', 'About 2.4%', 'Much higher than 2.4%, because interest is charged on the original amount', 'Lower than 2.4%', 1],
      ['Which is worth more at a 5% discount rate?', 'An ordinary annuity', 'An annuity due with the same payments', 'They are worth the same', 1],
      ['A perpetuity pays HK$1,000 a year and the rate is 5%. Its present value is:', 'HK$5,000', 'HK$20,000', 'HK$50,000', 1],
      ['In the early years of a 30-year mortgage, most of each instalment is:', 'Interest', 'Principal', 'Insurance', 0],
      ['A project has an NPV of +HK$200,000 at the company\'s required return. The project:', 'Should be rejected', 'Earns more than the required return', 'Has an IRR below the required return', 1],
      ['The IRR of a project is:', 'The rate at which NPV equals zero', 'The rate the bank charges', 'Always equal to the hurdle rate', 0],
      ['Nominal return is 4% and inflation is 2.5%. The real return is closest to:', '1.5%', '2.5%', '6.5%', 0],
      ['An H-plan mortgage is usually priced as:', 'A fixed rate for 30 years', 'HIBOR plus a spread, with a cap linked to prime', 'Prime plus 5%', 1]
    ]
  };

  var ch = BOOK.find(function (c) { return c.id === 'c1'; });
  if (ch) Object.keys(DEEP).forEach(function (k) { ch[k] = DEEP[k]; });
})();
