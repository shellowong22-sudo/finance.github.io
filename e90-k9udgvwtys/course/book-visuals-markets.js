const BOOK_VISUALS_MARKETS = {
  c43: {
    title: 'From collateral value to available repo cash',
    context: 'An illustrative repo starts with USD 20m of collateral and a 3% haircut. After a USD 1m market-value decline, the haircut still applies to the new mark.',
    takeaway: 'The original mark supported USD 19.40m. The new mark supports USD 18.43m, a USD 0.97m difference before contract-specific margin adjustments.',
    type: 'bridge',
    unit: 'USD m',
    points: [
      ['Opening collateral value', 20],
      ['Market value decline', -1],
      ['3% haircut on the new mark', -0.57],
      ['Current funding capacity', 18.43]
    ]
  },
  c44: {
    title: 'A yield curve can fall and then rise',
    context: 'These illustrative spot rates use the same annual compounding convention. Each point discounts a single payment at the maturity shown.',
    takeaway: 'The three-year spot rate is lower than the one-year and five-year rates. A single parallel DV01 cannot explain a shock that changes the curve shape.',
    type: 'line',
    unit: '% per year',
    points: [
      ['1 year', 4.35],
      ['2 years', 4.05],
      ['3 years', 3.90],
      ['4 years', 3.97],
      ['5 years', 4.12]
    ]
  },
  c45: {
    title: 'Follow the cash in an HKD-funded USD swap',
    context: 'This illustrative funding route combines HKD borrowing with an FX swap. Read the receipts and payments from the company’s perspective.',
    takeaway: 'Compare the USD received today with the USD due on the far date. Use the HKD repayment and far exchange rate together to find the USD obligation.',
    type: 'flow',
    points: [
      ['Borrow HKD', 'Receive HKD principal under the local borrowing facility.'],
      ['Exchange on the near date', 'Pay HKD and receive the USD cash the business needs now.'],
      ['Exchange on the far date', 'Pay the agreed USD amount and receive enough HKD for principal and interest.'],
      ['Repay the HKD lender', 'Use the HKD proceeds to settle the local borrowing and reconcile both cash legs.']
    ]
  },
  c46: {
    title: 'Where mortgage principal goes first',
    context: 'In this illustrative sequential-pay structure, USD 9m of principal is available this month. The senior tranche has USD 7m outstanding and the mezzanine tranche more than USD 2m.',
    takeaway: 'Senior receives its full USD 7m balance first, leaving USD 2m for mezzanine. Review the actual priority rules before extending this result to another security.',
    type: 'bars',
    unit: 'USD m principal paid',
    points: [
      ['Senior tranche', 7],
      ['Mezzanine tranche', 2],
      ['Junior tranche', 0]
    ]
  },
  c47: {
    title: 'Trace the cost of an incomplete futures hedge',
    context: 'A fictional buyer budgets USD 100 per tonne for 100 tonnes. Physical prices rise USD 12 per tonne, while the long futures covering 80 tonnes gain USD 9 per tonne.',
    takeaway: 'Futures gains offset USD 720 of the USD 1,200 physical cost increase. The remaining USD 480 reflects both incomplete volume coverage and a change in basis.',
    type: 'bridge',
    unit: 'USD',
    points: [
      ['Original purchase budget', 10000],
      ['Higher physical purchase cost', 1200],
      ['Futures gains reduce net cost', -720],
      ['Net procurement cost', 10480]
    ]
  },
  c48: {
    title: 'Explain implementation shortfall by component',
    context: 'This illustrative buy order uses the same decision-time benchmark and original order value for all three components. Positive bars are costs and negative bars are savings.',
    takeaway: 'Executed shares saved 4 bp relative to the benchmark. The unfilled portion and fees more than offset that saving, for a total cost of 12 bp.',
    type: 'bars',
    unit: 'bp of parent order value',
    points: [
      ['Price effect on filled shares', -4],
      ['Cost of the unfilled portion', 12],
      ['Explicit fees', 4]
    ]
  },
  c49: {
    title: 'Find the first funding gap in the cash ladder',
    context: 'This illustrative ladder is cumulative unrestricted cash plus confirmed receipts minus scheduled outflows. A negative balance is a projected funding gap before new action.',
    takeaway: 'The first gap appears on Day 2. A confirmed maturity on Day 4 improves the later forecast but cannot fund the earlier payment.',
    type: 'line',
    unit: 'HK$ m cash surplus / gap',
    points: [
      ['Opening', 18],
      ['Day 1', 10],
      ['Day 2', -6],
      ['Day 3', -3],
      ['Day 4', 8]
    ]
  },
  c50: {
    title: 'Compare credit loss under three assumptions',
    context: 'Illustrative one-period loss equals exposure at default multiplied by probability of default and loss given default. All scenarios use HK$10m of exposure; PD and LGD are 1.5% and 35%, 3% and 45%, then 5% and 55%.',
    takeaway: 'Both default probability and loss severity rise across scenarios. A weighted credit loss measure also needs scenario weights and any required timing adjustments.',
    type: 'bars',
    unit: 'HK$ thousands of loss',
    points: [
      ['Base scenario', 52.5],
      ['Downside scenario', 135],
      ['Severe scenario', 275]
    ]
  },
  c51: {
    title: 'Bridge gross loss to retained loss',
    context: 'An illustrative occurrence treaty covers up to HK$7m above a HK$4m retention. Apply it once to a single HK$13m covered loss, ignoring premiums and other terms.',
    takeaway: 'HK$9m falls above the retention, but the treaty covers only HK$7m. Retained loss is HK$6m before any collection delay or credit adjustments.',
    type: 'bridge',
    unit: 'HK$ m',
    points: [
      ['Gross covered loss', 13],
      ['Estimated ceded recovery', -7],
      ['Net retained loss', 6]
    ]
  },
  c52: {
    title: 'Check margin resources against the deadline',
    context: 'An illustrative pension scheme must post HK$9m of cash today. It has HK$4m transferable today and a repo expected to settle with HK$8m tomorrow.',
    takeaway: 'The scheme has a HK$5m gap at today’s deadline. Count tomorrow’s proceeds only when testing tomorrow’s liquidity, unless earlier funding is confirmed.',
    type: 'bars',
    unit: 'HK$ m',
    points: [
      ['Cash margin due today', 9],
      ['Transferable cash today', 4],
      ['Repo cash expected tomorrow', 8]
    ]
  },
  c53: {
    title: 'Turn an invoice ledger into draw availability',
    context: 'An illustrative collateral review starts from the invoice ledger and applies the facility’s documented calculations in order.',
    takeaway: 'Availability is the result of every control in the sequence. A valid invoice can still contribute nothing when a concentration limit or facility cap binds.',
    type: 'flow',
    points: [
      ['Reconcile invoice evidence', 'Match invoices to orders, shipment, credits and cleared receipts.'],
      ['Apply eligibility rules', 'Remove balances outside verified age, dispute and related-party criteria.'],
      ['Apply limits and reserves', 'Use the contract’s denominator and calculation order for concentration and reserves.'],
      ['Calculate the permitted advance', 'Apply the advance rate and the commitment cap to the eligible base.'],
      ['Net existing drawings', 'Subtract funded utilisation and other applicable blocks before confirming availability.']
    ]
  },
  c54: {
    title: 'Bridge treasury cash to the operating buffer',
    context: 'This illustrative value-date forecast includes only confirmed HKD movements and the HKD cash leg of an existing FX forward. Management has set a HK$6m minimum closing buffer.',
    takeaway: 'HK$5.25m is positive cash, but it falls HK$0.75m short of the specified buffer. Report the buffer gap separately from an inability to fund scheduled payments.',
    type: 'bridge',
    unit: 'HK$ m',
    points: [
      ['Opening unrestricted cash', 12],
      ['Customer receipts', 2],
      ['Local vendor payments', -5.25],
      ['HKD paid under FX forward', -3.5],
      ['Closing unrestricted cash', 5.25]
    ]
  }
};
