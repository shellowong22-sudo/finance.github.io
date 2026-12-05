const BOOK_CASE_ENGLISH_MARKETS = {
  c29: {
    title: 'Corporate Finance: Stress-Test the Investment and Its Funding',
    vocabulary: [
      'The change in after-tax cash flows caused by accepting a project. Use it to assess the investment.',
      'Recovery at project completion of cash previously tied up in working capital. Discount it from the expected recovery date.',
      'Funding capacity still available after known payments and the required cash reserve.'
    ],
    why: [
      'In HK$ thousands, the initial outflow is 1,300. Years one and two each bring in 460, and year three brings in 460 + 100 + 150 = 710. The NPV is 460/1.10 + 460/1.10² + 710/1.10³ − 1,300 ≈ HK$31,800.',
      'The present value falls by HK$40,000 ÷ 1.10 ≈ HK$36,364, from about HK$31,781 to about −HK$4,583. The initial funding requirement stays at HK$1.3 million. Run a separate cash stress test before paying a dividend.'
    ],
    task: 'Write an investment decision memo in English. Summarise the base and stress cases and explain why the project and dividend should be assessed separately.'
  },
  c30: {
    title: 'Corporate Actions: Rights Value and Dilution',
    vocabulary: [
      'For every four existing shares held, investors receive the right to subscribe for one new share at the specified price.',
      'A model share price after the rights detach, calculated from the offer terms. It provides a benchmark for comparison with actual trades.',
      'Allow the subscription rights to expire by neither exercising nor selling them before the deadline.'
    ],
    why: [
      'The theoretical ex-rights price is (4 × HK$6 + 1 × HK$4) ÷ 5 = HK$5.60. The entitlement to buy one new share is worth HK$5.60 − HK$4.00 = HK$1.60. The theoretical price drop per existing share is HK$0.40.',
      'The company’s total number of shares rises from 100 million to 125 million. An unchanged holding of 4,000 shares therefore represents 80% of the previous ownership percentage, a 20% relative reduction.'
    ],
    task: 'Write an English explanation for the client holding 4,000 shares. State the number of new shares they can buy, the subscription cost, what changes if the rights are sold or left to expire, and which actual deadline they should check.'
  },
  c31: {
    title: 'Money Markets and Securitisation: Yield and Loss Protection',
    vocabulary: [
      'The difference between two yields when their quoting and annualisation conventions are comparable.',
      'Short-term debt backed by the issuer’s credit and issued without specifically pledged collateral.',
      'A junior tranche bears portfolio losses up to its loss capacity before any excess reaches a more senior tranche.'
    ],
    why: [
      'The annualised spread is 3.85% − 3.30% = 0.55 percentage points. Apply it for the 90-day term: HK$2,000,000 × 0.0055 × 90/360 = HK$2,750.',
      'A 6% loss on HK$10 million comes to HK$600,000. The junior tranche absorbs HK$400,000, leaving HK$200,000 for the senior tranche.'
    ],
    task: 'Report to the head of treasury in English. Give the extra promised interest, explain why cash may be needed on day 60, and quantify the senior tranche’s loss in the stress case.'
  },
  c32: {
    title: 'Options in Practice: Getting the Direction Right Can Still Lose Money',
    vocabulary: [
      'Buy a call and a put with the same strike and expiry and pay both premiums.',
      'A fall in the market’s priced uncertainty that can lower option premiums while time remains before expiry.',
      'The bid at which a seller can potentially execute at that moment, subject to available size. The screen midpoint is a separate reference price.'
    ],
    why: [
      'Selling both legs at the stated executable bids brings in HK$10 per share against a cost of HK$12 per share. Across 100 shares, (HK$10 − HK$12) × 100 gives a HK$200 loss.',
      'At expiry, the call pays HK$106 − HK$100 = HK$6 per share and the put pays zero. The HK$12 combined premium produces a loss of (HK$12 − HK$6) × 100 = HK$600. The expiry break-even share prices are HK$88 and HK$112.'
    ],
    task: 'Write an English handover explaining why the post-event rally produced a loss. Compare selling the options immediately with holding them to expiry.'
  },
  c33: {
    title: 'Investment Thesis: Turn a Revenue Forecast into a Testable Claim',
    vocabulary: [
      'Recurring contract value annualised at a particular date. Revenue recognition for the following year depends on when the service is provided.',
      'A reconciliation from reported to forecast revenue, with separate effects for renewals, new clients, churn and service start dates.',
      'An investment thesis that specifies in advance what operating evidence would change the conclusion.'
    ],
    why: [
      'Current total revenue is HK$160 million + HK$30 million = HK$190 million. The next-year target is HK$190 million × 1.12 = HK$212.8 million. With hardware constant at HK$160 million, subscriptions must contribute HK$52.8 million. The HK$36 million ARR measures annualised contracts and requires a bridge to recognised revenue.',
      'Twelve out of fifteen is a contract count. Testing the HK$52.8 million forecast calls for the monetary value of each contract, the dates when services start, expected churn and new revenue.'
    ],
    task: 'Write an English research handover. State what would support the 12% growth forecast, what evidence is missing, and what result would prompt a lower forecast.'
  },
  c34: {
    title: 'Breakouts, Price Gaps and Position Limits',
    vocabulary: [
      'A breakout assessed on volume measured over the same period and using the same types of trade as the reference volume.',
      'A reported block trade agreed between parties. Its volume may reflect a single transaction with limited evidence of broad participation.',
      'The risk of the market opening beyond the stop trigger, so that the order can execute at a different price.'
    ],
    why: [
      'Comparable volume is 600,000 − 220,000 = 380,000 shares, 5% below the reference of 400,000. The close was above the range. Comparable volume provides no additional confirmation.',
      'The planned stop distance is HK$51 − HK$47 = HK$4 per share, allowing 3,000 shares, or six lots. A gap exit at HK$44 costs HK$7 per share, for a simulated loss of HK$21,000 before costs.'
    ],
    task: 'Write an English summary for the trading supervisor. Cover the signal’s strength, the planned stop loss, the loss at the gapped exit and the extra evidence you would request.'
  },
  c35: {
    title: 'Escalating a Stress Result When Daily VaR Is Within Its Limit',
    vocabulary: [
      'A point in the loss distribution. The VaR threshold depends on the time horizon, confidence level and assumptions.',
      'A stress-loss level above which a result requires escalation. The training case sets it separately from the ordinary VaR limit.',
      'An expected return derived from model inputs. It provides a benchmark for comparison and does not bound daily losses.'
    ],
    why: [
      'Daily VaR is HK$4 million against a HK$5 million limit. The HK$11.5 million stress loss exceeds its separate HK$10 million threshold, so escalate the stress result under the stated policy.',
      'CAPM yields 2% + 0.8 × 5% = 6%. This is a model-based expected return for the separate stock. It plays a different role from the portfolio’s daily loss thresholds.'
    ],
    task: 'Write an English escalation for the risk committee. Identify the breached threshold, explain what the VaR, stress loss and CAPM figures are used for, and suggest one liquidity analysis.'
  },
  c36: {
    title: 'Three Liquidity Stresses: Currency, Collateral and Withdrawals',
    vocabulary: [
      'An unhedged difference between the currencies of receipts and repayments. Exchange rate moves can make the repayment harder to fund.',
      'An increase in the percentage deducted from collateral value. This lowers borrowing capacity even at an unchanged market price.',
      'A shortage of cash when a payment falls due. Solvency requires a separate assessment of assets and liabilities.'
    ],
    why: [
      'The company’s bill rises from 100 million to 140 million local currency units against receipts of 120 million, leaving 20 million unfunded. The dealer’s permitted funding falls to HK$100 million × 75% = HK$75 million, requiring HK$15 million. After free cash, its gap is HK$9 million.',
      'The bank has a HK$20 million same-day funding gap. Determine whether it can borrow against collateral, how many bonds it would need to sell, and what the rest of the balance sheet shows. The two bond marks and the withdrawals alone are insufficient to assess its capital position.'
    ],
    task: 'Write an English comparison of the three cases for the risk committee. Explain how each shock creates a liquidity problem and identify which additional information to request first.'
  },
  c37: {
    title: 'Matching, Available Cash and Settlement Completion',
    vocabulary: [
      'The two parties’ settlement instructions agree. The transfer of funds and securities is still pending.',
      'Settling each trade for its own amount. The exercise specifies that the two trades require separate payment.',
      'Cash verified and set aside for a specified purpose. Pending receipts become available only after they credit the relevant account.'
    ],
    why: [
      'The purchase requires 4 million × HK$8.50 = HK$34 million. Confirmed cash is HK$30 million, leaving a HK$4 million gap. Include sale proceeds in available cash only when they arrive.',
      'Acceptance of matching instructions precedes settlement. If the HK$12 million sale receipt arrives in time and credits the same usable cash pool, available cash rises to HK$30 million + HK$12 million = HK$42 million.'
    ],
    task: 'Write an English settlement exception notice stating the gross payment, the cash confirmed, the current gap and the cut-off. Explain what would allow the escalation to be closed.'
  },
  c38: {
    title: 'Hong Kong Equities: Funding a Margin Call',
    vocabulary: [
      'A ratio defined under the maintenance margin terms. In this case, it is account equity divided by the market value of the holding.',
      'Use newly transferred cash to reduce principal owed to the broker. Any cash kept for other transactions is accounted for separately.',
      'Verify the availability and terms of the stock loan needed to execute a short sale. A quote addresses price alone.'
    ],
    why: [
      'At HK$16 per share the holding is worth HK$160,000. Account equity is HK$60,000, or 37.5% of the position. A 40% ratio requires HK$64,000 of equity. Paying HK$4,000 against the loan reduces it to HK$96,000.',
      'Under the stated terms, cash counts towards this calculation after it is applied to the loan. Treat the IPO reservation separately and verify stock availability and borrowing costs before calling the short sale executable.'
    ],
    task: 'Prepare an English phone call recap for the client. Explain the shortage, how another price move would affect it, and which other instructions can be confirmed today.'
  },
  c39: {
    title: 'Advanced Derivatives: Test Parity with Executable Prices',
    vocabulary: [
      'The pricing relationship between a call and a put at the same strike and expiry, under stated dividend, financing and contract assumptions.',
      'A long call, a short put on the same terms and enough cash today to pay the strike at expiry. This combination replicates the expiry value of a non-dividend-paying share.',
      'A trading cost or constraint, such as the bid–ask spread, the borrow or financing, that can absorb a midpoint pricing difference.'
    ],
    why: [
      'The synthetic midpoint is HK$8.80 − HK$9.90 + HK$100.94 = HK$99.84, HK$0.16 below the physical midpoint of HK$100.00. The option-price difference is HK$1.10 and discounted cash is HK$0.94 below the share midpoint.',
      'Buying the synthetic costs HK$8.95 − HK$9.75 + HK$100.94 = HK$100.14. Selling the physical share at HK$99.85 gives a HK$0.29 loss. In the other direction, the synthetic sells for HK$8.65 − HK$10.05 + HK$100.94 = HK$99.54 against the physical purchase price of HK$100.15.'
    ],
    task: 'Write an English reply to a colleague proposing the trade. Give the apparent midpoint discrepancy, the executable results and the execution conditions that still need checking.'
  },
  c40: {
    title: 'Accounting Quality: Compare Enterprise Value Multiples on a Consistent Lease Basis',
    vocabulary: [
      'Enterprise value including lease liabilities. Pair it with an earnings denominator that uses the same lease basis.',
      'A non-recurring payment that may lift current earnings. Check whether there is any reason to expect it to recur.',
      'A line-by-line bridge between accounting profits, capitalisation of expenditure and actual cash payments.'
    ],
    why: [
      'Enterprise value including lease liabilities is HK$240m + HK$105m + HK$30m − HK$15m = HK$360m. Adjusted EBITDA before rent is HK$42m − HK$6m − HK$5m = HK$31m. The multiple is 360 ÷ 31 ≈ 11.6×.',
      'Enterprise value excluding lease liabilities is HK$240m + HK$105m − HK$15m = HK$330m. Earnings after rent are HK$31m − HK$4m = HK$27m. The consistent multiple is 330 ÷ 27 ≈ 12.2×. The 13.3× figure pairs lease-inclusive EV of HK$360m with the after-rent denominator.'
    ],
    task: 'Reply to the lead analyst in English. Report both multiples, explain the accounting basis for each, and say how to check the cash impact of recurring expenditure.'
  },
  c41: {
    title: 'Advanced Bonds: Yield Shocks, Convexity and the Issuer’s Call',
    vocabulary: [
      'A move in yields of the same size and direction for every maturity on the curve.',
      'A correction based on the square of the yield change, added to the linear price estimate from duration.',
      'When lower yields support a bond’s price, the probability of early redemption by the issuer can restrict the bond’s gain.'
    ],
    why: [
      'The duration effect is −3 × 0.01 = −0.03. The convexity adjustment is 0.5 × 18 × 0.01² = 0.0009. Together they give −2.91%, taking the price from 100 to 97.09.',
      'When yields fall, Bond A’s first-order gain is 3%, and convexity still adds 0.09%. The model gives Bond B a gain of 1.50. Lower yields increase the incentive to refinance. Actual redemption depends on the call terms and costs.'
    ],
    task: 'Prepare an English risk briefing. Report both rate scenarios, explain the callable bond’s asymmetric response and identify one condition that would affect the model.'
  },
  c42: {
    title: 'A Collateral Price Drop: Measure the Actual Cash Gap',
    vocabulary: [
      'The borrowing capacity supported by collateral after applying the permitted loan-to-value ratio to its market value.',
      'A cash payment towards the loan principal. In this scenario, the market value of the pledged assets is unchanged.',
      'Cash free of a pledge. Deduct any amounts reserved for planned expenses to find the cash genuinely available for other uses.'
    ],
    why: [
      'The collateral falls to HK$1.8 million × 75% = HK$1.35 million. Applying the 60% lending limit gives HK$810,000 of borrowing capacity. The HK$900,000 loan therefore requires a HK$90,000 cash paydown if collateral stays unchanged.',
      'Outside cash available is HK$150,000 − HK$120,000 = HK$30,000. Against the required HK$90,000, the remaining gap is HK$60,000. Verify asset eligibility and deadlines before relying on additional collateral.'
    ],
    task: 'Write an English handover with the collateral value, loan limit, cash available and remaining gap. Use conditional language to explain why selling pledged assets would call for a separate calculation.'
  },
  c43: {
    title: 'Repo Funding: The Collateral Gap Behind the Rate',
    vocabulary: [
      'Cash actually received against the collateral on the first leg of the repo.',
      'The amount by which the existing loan exceeds the funding supported by collateral after applying the agreed haircut to the updated value.',
      'A standby source of funding if the original financing cannot roll. Check the facility terms and actual availability first.'
    ],
    why: [
      'The cash advance is USD 25 million × 98% = USD 24.5 million. Calculate interest on the cash actually received: USD 24.5 million × 4.20% × 7/360 = USD 20,008.33.',
      'After revaluation the collateral supports USD 24.5 million × 98% = USD 24.01 million, which is USD 490,000 below the amount already borrowed. The actual margin notice also depends on interest, thresholds and settlement terms.'
    ],
    task: 'Send the funding desk an English update on the collateral shortfall and rollover risk. List two items to confirm with the settlements team.'
  },
  c44: {
    title: 'Curve Hedging: Lower Overall DV01 Can Leave Twist Risk',
    vocabulary: [
      'The estimated change in portfolio value for a one-basis-point rise in the rate at a particular maturity.',
      'A rate change of the same size and direction at all maturities.',
      'The risk left after executing the hedge, including exposure to any maturities left unhedged.'
    ],
    why: [
      'Two-year exposure remains at −USD 9,000 per bp. Ten-year exposure becomes −USD 21,000 + USD 17,500 = −USD 3,500 per bp. Signed parallel DV01 totals −USD 12,500 per bp.',
      'The front end contributes −USD 9,000 × 6 = −USD 54,000. The long end contributes −USD 3,500 × (−3) = +USD 10,500. Estimated net P&L is −USD 43,500.'
    ],
    task: 'Write an English risk summary for the trading supervisor. Separate overall DV01 from maturity-specific exposures and name a circumstance that calls for full repricing.'
  },
  c45: {
    title: 'Cross-Currency Funding: Compare Actual Repayments',
    vocabulary: [
      'The earlier exchange date, for example when an HKD borrowing is immediately converted into USD.',
      'The later exchange in the reverse direction, used here to repay the original borrowing.',
      'The final quote for a stated currency direction that can be compared with alternatives. Confirm fees and executable size.'
    ],
    why: [
      'The HKD 78 million loan requires repayment of HKD 78 million × 1.0075 = HKD 78.585 million after 90 days. At HKD 7.7700 per USD, the far leg requires selling about USD 10,113,899.61.',
      'Direct USD repayment is USD 10 million × 1.0105 = USD 10,105,000, about USD 8,900 below the HKD borrowing and forward. Compare both routes in the same currency, on the same date and for the same net amount received.'
    ],
    task: 'Write an English note for the funding desk comparing repayment on the USD loan and the HKD loan with an FX swap. List the quote terms to verify.'
  },
  c46: {
    title: 'Mortgage Cash Flow Waterfalls: Separate Repayment Timing from Credit Loss',
    vocabulary: [
      'The contractual order that directs principal to senior tranches first and then to junior tranches.',
      'Assignment of recognised losses to individual tranches under the transaction documents.',
      'Subordination, reserves or another arrangement that reduces the senior tranche’s exposure to credit losses.'
    ],
    why: [
      'Scheduled principal of USD 1.2 million plus prepayments of USD 3.8 million total USD 5 million. Senior receives all of it and falls to USD 77 million outstanding. Junior remains at USD 18 million.',
      'Junior absorbs the first USD 18 million, leaving USD 19.5 million − USD 18 million = USD 1.5 million for senior. Apply the stress case to its own opening balances, independently of the principal receipts in the first question.'
    ],
    task: 'Explain in English when the senior tranche receives principal early and when it bears a credit loss. Identify the clauses the portfolio manager should verify in the actual documents.'
  },
  c47: {
    title: 'A Commodity Hedge Can Still Leave a Budget Variance',
    vocabulary: [
      'The change in the futures position’s value from entry to close. Apply the contract multiplier to obtain the cash amount.',
      'The local cash price minus the price of the chosen futures contract at the same time.',
      'The actual cash purchase cost after deducting futures gains or adding futures losses.'
    ],
    why: [
      'The futures gain is USD 282 − USD 260 = USD 22 per tonne. With 600 tonnes fully matched, the effective purchase price is USD 298 − USD 22 = USD 276 per tonne.',
      'Final basis is USD 298 − USD 282 = USD 16 per tonne, USD 5 above the budget basis of USD 11. The futures P&L tracks the benchmark price. The local basis is still exposed to change.'
    ],
    task: 'Write an English breakdown for procurement covering the cash price, futures gain and basis variance. Recommend one measure to monitor for the next period.'
  },
  c48: {
    title: 'Execution Costs: Account for the Unfilled Quantity',
    vocabulary: [
      'An order executed in full or in part, recorded with its price and time.',
      'The quantity still outstanding on an order. Measure its opportunity cost against the specified benchmark.',
      'The market price when an order becomes available to execute, used as a reference for comparison.'
    ],
    why: [
      'Executed slippage is 30,000 × HKD 0.01 + 50,000 × HKD 0.05 = HKD 2,800. Unfilled opportunity cost is 20,000 × HKD 0.09 = HKD 1,800. Adding HKD 600 in fees gives HKD 5,200, or 52 bp on the benchmark notional of HKD 1 million.',
      'The HKD 1,800 unfilled-order cost follows from the chosen benchmark. To assess why it arose and whether execution met the mandate, check contemporaneous market moves, order events and constraints.'
    ],
    task: 'Write an English handover for the trading supervisor. Break out executed slippage, unfilled-order cost and fees, then request one verifiable piece of execution evidence.'
  },
  c49: {
    title: 'Earnings Improve While an Afternoon Payment Remains Unfunded',
    vocabulary: [
      'The impact of a scenario on earnings over a defined horizon. Report the horizon and shock assumptions with the result.',
      'The first time interval with a negative cumulative liquidity position. Specify the amount, currency and payment cut-off.',
      'Turn eligible collateral into usable cash, allowing for its haircut, delivery and when the funds will actually be credited.'
    ],
    why: [
      'Loan interest rises by HK$400m × 0.8% = HK$3.2m. Deposit interest rises by HK$500m × 0.4% = HK$2m and wholesale funding cost by HK$120m × 1% × 0.5 = HK$0.6m. Net interest income therefore rises by HK$0.6m.',
      'The 3 p.m. gap is HK$57m − HK$42m = HK$15m. Cash credited at 4 p.m. arrives after the payment deadline. The EVE movement measures a change in economic value, and usable cash must be confirmed separately.'
    ],
    task: 'Brief the asset and liability committee in English on earnings, economic value and the payment gap. Identify the funding source that needs to be confirmed first.'
  },
  c50: {
    title: 'The Offer Clears the Pricing Hurdle While Repayment Remains Under Stress',
    vocabulary: [
      'Cash available to make debt payments after relevant adjustments such as taxes and maintenance capital spending.',
      'An existing claim with higher collateral priority that affects how much a new lender can expect to recover.',
      'Meet the minimum modelled return for the loan. Approval also depends on credit evidence, including repayment capacity.'
    ],
    why: [
      'Base-case cash available for debt service is HK$15m − HK$3m − HK$2m = HK$10m. Dividing by debt service of HK$8m gives 1.25×. Downside cash falls to HK$8m, which brings coverage down to 1.00×.',
      'Verify security priority, the valuation and downside cash flows. Then test a smaller loan, a different repayment profile or another verifiable source of repayment. Charging a higher rate increases debt service.'
    ],
    task: 'Write a credit committee recommendation in English. State both debt service coverage ratios, proposed approval conditions and the collateral evidence required.'
  }
};
