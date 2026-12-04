const BOOK_VISUALS_PRACTICE = {
  c55: {
    type: 'bridge', unit: 'bp',
    title: 'Bridge the active return',
    context: 'In this illustrative one-month attribution, the active market loading is 0.15 and the market factor returned 1.20%. The active value loading is 0.20 and the value factor returned −0.60%. Both returns use the same currency and fee basis.',
    takeaway: 'The two modelled factors add 6 bp in total. The 9 bp residual reconciles the model to observed outperformance of 15 bp and calls for a holdings and trade review.',
    points: [['Start', 0], ['Market', 18], ['Value', -12], ['Residual', 9], ['Active return', 15]]
  },
  c56: {
    type: 'line', unit: '% annual IRR',
    title: 'The same exit multiple at four holding periods',
    context: 'Illustrative limited-partner cash flows consist of one investment followed by a single exit payment at 1.40× the original amount. The four points are alternative holding periods, with no interim cash flows or fees.',
    takeaway: 'Cash proceeds and the exit multiple stay constant as the annual IRR falls. Report both the multiple and the dated cash flows when comparing funds.',
    points: [['1 year', 40], ['2 years', 18.32], ['3 years', 11.87], ['4 years', 8.78]]
  },
  c57: {
    type: 'bridge', unit: 'HK$ m',
    title: 'From project revenue to cash available for debt service',
    context: 'An illustrative annual case uses accrued revenue of HK$36m and deducts operating costs, cash tax, an increase in working capital and required maintenance spending. The agreement defines these items as part of CFADS.',
    takeaway: 'Cash available for debt service is HK$16m. With HK$13m in scheduled principal and interest, coverage is about 1.23×. Permission to distribute cash still depends on the covenant.',
    points: [['Revenue', 36], ['Operating costs', -11], ['Cash tax', -3], ['Working capital', -2], ['Maintenance', -4], ['CFADS', 16]]
  },
  c58: {
    type: 'flow',
    title: 'Trace one backtest observation through three clocks',
    context: 'This illustrative release describes Monday’s activity, becomes public on Wednesday and enters the model’s data feed on Thursday. The clocks apply to the same record.',
    takeaway: 'The original observation and any revision belong to separate data versions. The usable timestamp depends on when the strategy had access to each version.',
    points: [
      ['Monday · observation', 'Record the date the number describes.'],
      ['Wednesday · publication', 'Record the timestamp and version released to the public.'],
      ['Thursday · ingestion', 'Confirm when the production-equivalent feed made it usable.'],
      ['Decision · eligibility', 'Use the latest version available before the decision cutoff.'],
      ['Execution · price', 'Apply the stated order lag, fill assumption and transaction cost.']
    ]
  },
  c59: {
    type: 'bars', unit: 'HK$ m',
    title: 'Which cash can cover the clearing call?',
    context: 'In an illustrative HKD settlement schedule, a margin call is due at 11:00. The HK$9m of projected collateral-sale proceeds can arrive only at 14:00 and is incremental to the confirmed 11:00 balance.',
    takeaway: 'The 11:00 payment has a HK$5m shortfall. Keep late cash out of the early funding calculation and verify any contingency draw before its cutoff.',
    points: [['Call due at 11:00', 16], ['Confirmed by 11:00', 11], ['Extra cash at 14:00', 9]]
  },
  c60: {
    type: 'flow',
    title: 'Work a cash break and a screening alert separately',
    context: 'In an illustrative operations queue, one cash payment has inconsistent records and a screening alert. Both reviews can use the same transaction reference, with separate evidence and conclusions.',
    takeaway: 'A matched cash record closes only the cash investigation. Screening remains open until it has its own documented disposition through the approved process.',
    points: [
      ['Align the inputs', 'Record the transaction reference, currency, amount and common cutoff.'],
      ['Investigate cash', 'Match independently sourced entries and quantify any remaining break.'],
      ['Review screening', 'Use the authorised case system to document the evidence and disposition.'],
      ['Sign off separately', 'Record the owner and independent approval for each decision.']
    ]
  },
  c61: {
    type: 'bridge', unit: 'HK$ m',
    title: 'Reconcile closing net asset value',
    context: 'A separate illustrative single-class fund marks securities and records cash, receivables and liabilities at the same valuation point. All positions and prices are already reconciled for this example.',
    takeaway: 'Net assets are HK$11.50m. With 5 million units outstanding for the class at the valuation point, NAV per unit is HK$2.30.',
    points: [['Priced securities', 10.2], ['Cash', 1.4], ['Receivables', 0.15], ['Liabilities', -0.25], ['Net assets', 11.5]]
  },
  c62: {
    type: 'bars', unit: 'HK$ per share',
    title: 'Funding choices change the earnings and share count',
    context: 'An illustrative buyer earns HK$36m on 12m shares. The target and recurring after-tax synergies add HK$12m before incremental funding effects. Cash and debt together cost HK$3m after tax. Under the alternative all-share offer, the buyer issues 5m shares.',
    takeaway: 'The cash-and-debt offer yields HK$45m ÷ 12m shares. The all-share offer yields HK$48m ÷ 17m shares. Compare cash flow, leverage and deal value separately before recommending either offer.',
    points: [['Before acquisition', 3], ['Cash and debt', 3.75], ['All shares', 2.82]]
  },
  c63: {
    type: 'flow',
    title: 'Read the status of a linked asset and cash transfer',
    context: 'Illustrative delivery-versus-payment process with a separate asset register and payment system. The product rules determine when both legs become legally final.',
    takeaway: 'Confirm both legs under the applicable rules before reporting final settlement. Matching and reservation establish earlier milestones.',
    points: [
      ['Match instructions', 'Verify instrument, quantity, parties, consideration and settlement reference.'],
      ['Reserve resources', 'Confirm asset and cash availability and record each reservation.'],
      ['Execute linked settlement', 'Apply the agreed conditions for delivery and payment.'],
      ['Verify both final events', 'Check final records from the asset register and payment system.'],
      ['Reconcile and report', 'Resolve exceptions in the controlled queue and communicate confirmed status.']
    ]
  },
  c64: {
    type: 'bridge', unit: 'tCO₂e',
    title: 'Separate borrower emissions from attribution effects',
    context: 'In this illustrative single-loan bridge, Scope 1 and 2 emissions fall from 36,000 to 30,000 tonnes. The financed balance rises from HK$18m to HK$20m. The agreed denominator rises from HK$120m to HK$150m. The chart recalculates one factor at a time in that order.',
    takeaway: 'Measured financed emissions fall by 1,400 tonnes in total. Lower borrower emissions account for 900 tonnes of that decline on the stated bridge; the financing and denominator effects together account for the other 500.',
    points: [['Opening', 5400], ['Borrower emissions', -900], ['Financed balance', 500], ['Denominator', -1000], ['Closing', 4000]]
  },
  c65: {
    type: 'line', unit: '% of GDP',
    title: 'How an interest-growth gap compounds debt',
    context: 'This illustrative path starts at 70% of GDP. Each year, the effective nominal interest rate is 5%, nominal GDP growth is 3%, and the primary deficit and debt-increasing stock-flow adjustment are 0.8% and 0.4% of current GDP. Each point carries the unrounded prior-year ratio forward.',
    takeaway: 'The ratio rises in this scenario even with unchanged annual assumptions. Check the maturity schedule and available cash separately to assess near-term funding pressure.',
    points: [['Opening', 70], ['Year 1', 72.56], ['Year 2', 75.17], ['Year 3', 77.83], ['Year 4', 80.54]]
  }
};
