const BOOK_CASE_ENGLISH_FOUNDATION = {
  c1: {
    title: 'Compare payments on the same date',
    vocabulary: [
      'Calculate what a future cash flow is worth today using a specified discount rate. In this context, the rate accounts for the time value of money.',
      'The amount stated in the contract before accounting for the waiting period or inflation.',
      'Change one assumption and recalculate to see whether the conclusion changes.'
    ],
    why: [
      'The payment arrives in two years, so divide by (1.06)². HK$112,360 ÷ 1.1236 = HK$100,000. The immediate payment is worth HK$3,000 more.',
      'HK$112,360 ÷ (1.04)² ≈ HK$103,883, about HK$883 more than HK$103,000 today. This comparison assumes both payments are certain. Verify the buyer’s ability to pay separately.'
    ],
    task: 'Brief the finance manager in English. State the base-case result, identify the assumption that reverses the comparison, and explain what payment information you would check before deciding.'
  },
  c2: {
    title: 'Separate earnings, funding costs and liquidity',
    vocabulary: [
      'In this case, net interest income divided by average interest-earning assets. The calculation uses the bank’s aggregate interest income, costs and balances.',
      'Refinance or renew existing funding at a higher interest cost.',
      'Cash the bank can draw on when needed. Confirm facility availability and drawing conditions separately.'
    ],
    why: [
      'Original net interest income is HK$90m − HK$48m = HK$42m, or 2.10% of HK$2,000m. Replacing funding adds HK$120m × 2% = HK$2.4m in expense. The new margin is HK$39.6m ÷ HK$2,000m = 1.98%.',
      'The forecast balance is HK$70m + HK$25m − HK$105m = −HK$10m. Exclude the facility until its documents have been accepted and the funding is available. Check the daily timing of payments as well as the weekly net position.'
    ],
    task: 'Write a short English message to the treasurer. Explain the margin change and next week’s funding gap, and identify what to verify for each.'
  },
  c3: {
    title: 'Separate exchange rates, interest rates and reset dates',
    vocabulary: [
      'A quote showing the number of Hong Kong dollars needed to buy one US dollar. A higher figure means the same USD invoice costs more in HKD.',
      'A reference price available at the time of enquiry. Confirm an executable price before treating it as locked in.',
      'Update the interest calculation on the reset date using the local benchmark named in the contract.'
    ],
    why: [
      'The invoice still requires USD 1,000,000. The indicative HKD cost rises from HK$7,810,000 to HK$7,840,000, a difference of HK$30,000. The executable rate remains to be confirmed.',
      'HK$5,000,000 × 0.0025 × 90/360 = HK$3,125. The contract uses the local benchmark, whose increase is 25 basis points in the scenario. The timing of the overseas 50-basis-point move alone cannot establish what caused the local move.'
    ],
    task: 'Update the funding forecast in English. State the USD invoice amount, the expected HKD payment and the effect of next month’s loan reset. Identify the two inputs that are still uncertain.'
  },
  c4: {
    title: 'Reconcile profit to operating cash flow',
    vocabulary: [
      'Reverse an expense in the cash flow reconciliation when it reduced profit without a cash payment in the period.',
      'Revenue was recognised before customers paid, creating a gap between profit and operating cash flow.',
      'Group unpaid invoices by how long they have been outstanding to distinguish new invoices from overdue balances.'
    ],
    why: [
      'Add back depreciation because it is a non-cash expense. Higher receivables and inventories tie up cash. Higher payables mean some cash has yet to be paid out, so they contribute positively to the reconciliation.',
      'A year-end ageing report separates recent invoices from long-overdue debts. Subsequent collections show whether customers actually paid on time. Both checks help determine the cause of the higher receivables.'
    ],
    task: 'Write an English summary for the board. State how profit and operating cash flow moved, identify the two main cash drains, and specify what evidence to collect next quarter.'
  },
  c5: {
    title: 'Compare market capitalisation with order-book depth',
    vocabulary: [
      'The total number of shares issued and held by shareholders. Multiply this by the share price to calculate market capitalisation.',
      'The number or percentage of shares available for public trading. The order book separately shows shares currently offered or bid for.',
      'The average execution price weighted by the number of shares filled at each price, reflecting the average cost of the entire order.'
    ],
    why: [
      '20,000 × HK$8.42 + 80,000 × HK$8.47 = HK$846,000. Divide by 100,000 shares to get HK$8.46. The two prices carry weights of 20% and 80%.',
      'At HK$8.42, Company B displays 100,000 shares and Company A displays 20,000. Market capitalisation and free float are stock measures. Displayed orders can change, so the depth comparison applies to this snapshot.'
    ],
    task: 'Reply to the client in English. Report both companies’ market capitalisation, Company A’s average execution price and Company B’s displayed depth. Specify which findings apply only to the order-book snapshot.'
  },
  c6: {
    title: 'Check the earnings basis behind a low P/E',
    vocabulary: [
      'Earnings per share calculated from a reported historical period. Forward EPS uses forecast earnings.',
      'Remove a non-recurring gain to put earnings on a more comparable basis.',
      'Historical dividends per share divided by the specified share price. Future dividends depend on future declarations.'
    ],
    why: [
      'Normalised EPS is HK$3.00 − HK$1.20 = HK$1.80. Atlas’s adjusted P/E is HK$24 ÷ HK$1.80 ≈ 13.3×. The original 8× used unadjusted EPS. Beacon trades at HK$30 ÷ HK$2.50 = 12×.',
      'Beacon’s historical yield is HK$1.20 ÷ HK$30 = 4%, compared with HK$0.90 ÷ HK$24 = 3.75% for Atlas. The multiple ranking reverses after adjustment. Assess growth and debt before ranking the investments on quality.'
    ],
    task: 'Write a short English valuation note for the head of research. Explain why the ranking reversed, state the earnings basis for the comparison, and identify the information needed for a broader investment assessment.'
  },
  c7: {
    title: 'Read a bond’s coupon rate, current yield and yield to maturity',
    vocabulary: [
      'The annual coupon divided by face value. A fixed coupon rate stays the same when the bond’s market price changes.',
      'The annual coupon divided by the current market price. This measure captures coupon income relative to price.',
      'The discount rate that equates the present value of all promised payments to the current price, assuming payments are made in full and on time.'
    ],
    why: [
      'The annual coupon is 40 and current yield is 40 ÷ 980 ≈ 4.08%. The yield y solves 40 ÷ (1 + y) + 1,040 ÷ (1 + y)² = 980, giving about 5.08%. The calculation includes the gain from buying at 980 and redeeming at 1,000.',
      'A sale after one year changes the investor’s cash flows to the coupon already received and the actual sale price. The next holder receives the second-year payments.'
    ],
    task: 'Explain the year-one and year-two cash flows to a new colleague in English. Distinguish the yield measures and describe what changes if the investor sells after one year.'
  },
  c8: {
    title: 'Interpret ETF premiums and trust distributions',
    vocabulary: [
      'Trade above net asset value per unit. Calculate the premium as the price difference divided by NAV.',
      'A narrowing of the premium over net asset value. An investor can lose money through premium compression even when the underlying assets hold their value.',
      'The distribution per unit over a past period divided by the specified market price. Future income and total return require separate analysis.'
    ],
    why: [
      'The premium is HK$1 ÷ HK$100 = 1%, measured against NAV. The investor’s price return uses the purchase price as its denominator: (HK$100 − HK$101) ÷ HK$101 ≈ −0.99%.',
      'HK$0.60 ÷ HK$10 = 6%, based on past distributions. Assess upcoming lease expiries, reletting terms and the distribution policy before estimating next period’s cash income.'
    ],
    task: 'Brief the committee in English. Explain the additional risk introduced by the ETF purchase price and answer the question “Is the property trust’s six percent locked in?”'
  },
  c9: {
    title: 'Separate commodity-price risk from currency risk',
    vocabulary: [
      'The first currency in a quoted pair. USD/HKD at 7.80 means one US dollar buys 7.80 Hong Kong dollars.',
      'The amount of risk left uncovered, including any excess over the original hedge amount.',
      'Hedge more than the actual requirement. For example, a lower commodity price can cut the USD invoice below the USD amount bought forward.'
    ],
    why: [
      'The invoice is 50 × USD 8,500 = USD 425,000. The forward delivers USD 405,000, leaving USD 20,000 to buy at spot.',
      'The forward costs USD 405,000 × 7.81 = HKD 3,163,050. The spot purchase costs USD 20,000 × 7.86 = HKD 157,200. Together they cost HKD 3,320,250. Buying all USD 425,000 at spot would cost HKD 3,340,500.'
    ],
    task: 'Explain the hedge to the procurement manager in English. State how much the forward covers, identify the remaining exposure and say what to check if the copper price falls.'
  },
  c10: {
    title: 'Compare basis risk and futures margin pressure',
    vocabulary: [
      'Risk that the difference between the physical price and the hedge price changes, leaving some price exposure after hedging.',
      'Cash settlement of changes in the marked value of a position. A hedge that ultimately makes a profit may still require cash payments along the way.',
      'A common pricing benchmark for two contracts. Verify their settlement dates, quantities and other terms as well.'
    ],
    why: [
      'The long futures position gains HK$2.31 − HK$2.10 = HK$0.21 per litre. Deduct that gain from the actual fuel cost of HK$2.38 to get HK$2.17. The gap between futures and the supplier quote explains why the net cost differs from HK$2.10.',
      'The long position falls from HK$2.10 to HK$1.90 per litre, a loss of HK$0.20 per litre. Five contracts × 10,000 litres × HK$0.20 = HK$10,000 in cumulative cash outflow through variation margin. Account for initial margin separately.'
    ],
    task: 'Brief the finance director in English. Explain the hedge-adjusted fuel cost per litre and the cash outflow during the hedge, then give two questions to ask the bank before comparing the forward.'
  },
  c11: {
    title: 'Calculate the protective put’s floor and cost',
    vocabulary: [
      'The exercise price specified in the contract. A cash-settled put pays a positive difference between the strike and the share price at expiry.',
      'The amount the option pays at expiry before deducting the premium.',
      'The loss after combining the share position’s gain or loss and the option payoff, then deducting the premium paid for protection.'
    ],
    why: [
      'The shares lose HK$48 − HK$37 = HK$11 each. The put pays HK$45 − HK$37 = HK$8 per share and costs HK$2 per share. The combined result is −HK$11 + HK$8 − HK$2 = −HK$5 per share, or a HK$1,000 loss on 200 shares.',
      'The shares gain HK$2 each, while the put expires out of the money and pays zero. The HK$2 premium per share offsets the gain, leaving the combined position at break-even.'
    ],
    task: 'Clarify the meaning of a HK$45 floor for the committee in English. Explain the settlement mechanics, the effect of the premium and when the protection expires.'
  },
  c12: {
    title: 'Calculate the bull call spread’s break-even and profit cap',
    vocabulary: [
      'The cash paid to open the position after offsetting the two option premiums.',
      'The underlying price at which the position has zero profit or loss at expiry after including the initial net premium.',
      'A limit on expiry profit. Above the higher strike, losses on the short call offset further gains on the long call.'
    ],
    why: [
      'The net debit is HK$6.40 − HK$2.10 = HK$4.30 per share. Expiry break-even is HK$100 + HK$4.30 = HK$104.30. The maximum spread payoff is HK$110 − HK$100 = HK$10 per share, giving (HK$10 − HK$4.30) × 100 = HK$570 in maximum profit per contract.',
      'The lower-strike call pays HK$8 per share and the higher-strike call expires out of the money. Deduct the HK$4.30 net debit and multiply by 100 to get HK$370. Buying the HK$100 call alone would earn HK$160.'
    ],
    task: 'Compare the spread with a standalone long call in English. Explain when the spread might suit the view and which market outcome would make the short call costly.'
  },
  c13: {
    title: 'Trace swap cash flows to test the claimed fixed rate',
    vocabulary: [
      'Pay a fixed rate and receive a floating rate under a swap. A complete offset requires the floating swap receipt to match the relevant floating loan terms.',
      'The reference principal used to calculate the swap payments. In this case, the parties retain the principal.',
      'A coupon payable only if the contract’s specified conditions are met. Forecast it using the applicable payout scenarios.'
    ],
    why: [
      'The loan costs 4.80% + 1.20% = 6.00% per year. The swap receives a net 4.80% − 4.00% = 0.80% per year. The combined annual rate is 5.20%, giving HK$20m × 5.20% ÷ 4 = HK$260,000 for the quarter.',
      'The loan now costs 5.10% + 1.20% = 6.30% per year, while the swap still receives a net 0.80%. The combined annual rate is 5.50%, giving HK$20m × 5.50% ÷ 4 = HK$275,000. The additional HK$15,000 comes from the 0.30-percentage-point divergence between the benchmarks.'
    ],
    task: 'Explain the remaining benchmark exposure to the treasurer in English. Add one sentence on why a conditional structured-note coupon needs a separate cash flow forecast from the loan cost.'
  },
  c14: {
    title: 'Rebuild comparable earnings from reported profit',
    vocabulary: [
      'Earnings after adjusting for non-recurring items and recurring costs using a clearly stated method.',
      'Spending initially recorded as an asset. Its immediate cash outflow can differ from the expense recognised in the current income statement.',
      'A valuation multiple used to compare businesses with sufficiently similar activities, risks, periods and earnings definitions.'
    ],
    why: [
      'The warehouse sale contributed HK$24m ÷ 40m shares = HK$0.60 per share. The recurring expense adjustment under the stated assumptions is HK$0.30 per share. Adjusted EPS is HK$2.40 − HK$0.60 − HK$0.30 = HK$1.50, and HK$18 ÷ HK$1.50 = 12×.',
      'The distributor’s multiple uses adjusted earnings and the peer’s current multiple uses reported earnings. Reconcile the peer’s adjustments, then assess differences in debt and customer concentration. Include a downside scenario before drawing a relative valuation conclusion.'
    ],
    task: 'Write a paragraph for an English valuation briefing. Explain why the multiple moved from 7.5× to 12× and specify what must be verified before comparing it with the peer.'
  },
  c15: {
    title: 'Test out-of-sample performance and stop-order slippage',
    vocabulary: [
      'Apply the same fixed rules to data that played no part in setting them. Keep the parameters fixed throughout the test.',
      'The price that activates an order. A stop-market order executes at an available price once triggered.',
      'The difference between the expected price and the actual execution price. Price gaps and thin liquidity can widen that difference.'
    ],
    why: [
      'The actual loss is (HK$50 − HK$48.80) × 400 = HK$480 before the HK$8 fee, for HK$488 in total. A fill at the trigger would have cost HK$208 including the fee. Slippage therefore adds HK$280 to the loss.',
      'The first year was used to pick parameters and excludes costs, so selection bias can affect that figure. With the rule and cost assumptions held fixed in year two, the strategy returned −2% against the benchmark’s +1%, falling short by 3 percentage points.'
    ],
    task: 'Write an English briefing for the risk manager. Report the out-of-sample result and the actual trade loss, then explain what assumptions should be set in advance for the next test.'
  },
  c16: {
    title: 'Explain rising short-term yields during disinflation',
    vocabulary: [
      'A relatively high starting value in the comparison period. A high price level a year ago can reduce this year’s year-on-year increase.',
      'A slowdown in the inflation rate. The overall price level may keep rising at a slower pace. Deflation refers to a fall in the overall price level.',
      'Adjust market prices to reflect expectations of fewer rate cuts. A central bank’s actual decision is a separate event.'
    ],
    why: [
      'The 2.8% annual reading and 0.3% monthly reading compare different periods. A higher price level a year ago can reduce the annual increase even while the price index rises from the previous month.',
      'The ten-year minus two-year spread went from 3.50% − 3.10% = 40 basis points to 3.55% − 3.35% = 20 basis points. A stronger move at the short end is consistent with changing policy expectations. Further data is needed to establish the cause.'
    ],
    task: 'Write a three- to five-sentence English morning briefing. Distinguish month-on-month prices, year-on-year inflation and the yield-curve change. State your interpretation of the short-end move and name one piece of evidence that could test it.'
  },
  c17: {
    title: 'Compare downside exposure and compounding at equal expected returns',
    vocabulary: [
      'The sum of each possible return multiplied by its probability. It describes the model’s average return for one period.',
      'The minimum asset value required to meet a specified cash need. A value below that threshold creates a shortfall.',
      'The cumulative return on the actual investment path, calculated by multiplying the growth factors across periods.'
    ],
    why: [
      'Both expected returns are 4%: (12% − 4%) ÷ 2 = (20% − 12%) ÷ 2. A’s low outcome is HK$96,000, while B’s is HK$88,000. Only B falls below HK$90,000 in the stated model.',
      'For A, HK$100,000 × 1.12 × 0.96 = HK$107,520. For B, HK$100,000 × 1.20 × 0.88 = HK$105,600. These balances describe the specified paths. A multi-period expected value would require all modelled paths and their probabilities.'
    ],
    task: 'Explain to the finance manager in English why equal 4% expected returns provide insufficient information for the funding plan. Identify a relevant real-world factor omitted from the model.'
  },
  c18: {
    title: 'Set aside upcoming cash needs before rebalancing',
    vocabulary: [
      'Actual portfolio weights moving away from their targets as market prices change. This can happen while the number of units held stays the same.',
      'Cash set aside for a specified payment. It remains part of the allocation, but reduces the cash freely available for other uses.',
      'Trade to restore target weights. Check cash needs and trading costs before placing the orders.'
    ],
    why: [
      'Equities are 6 percentage points above target and bonds are 6 points below. HK$2m × 6% = HK$120,000. Sell that amount of equities and buy the same amount of bonds to preserve the cash weight.',
      'The current allocation loses HK$2m × (0.66 × 25% + 0.24 × 5%) = HK$354,000. The target allocation loses HK$2m × (0.60 × 25% + 0.30 × 5%) = HK$330,000, a reduction of HK$24,000.'
    ],
    task: 'Write a short English message to the trustee. Describe the rebalance, the change in stress loss and the cash reserved for the upcoming payment. Specify the trading costs and settlement arrangements to verify.'
  },
  c19: {
    title: 'Calculate the retirement funding gap before comparing guaranteed and illustrated payments',
    vocabulary: [
      'The amount by which monthly spending exceeds the income available that month. Verify guarantees and receipt dates.',
      'The number of months that cash available today can cover the spending gap. Count funds that can be withdrawn on time.',
      'A payment shown in a product illustration. State its expected starting date and whether the contract guarantees it.'
    ],
    why: [
      'The monthly gap is HK$18,000 − HK$10,000 = HK$8,000. Before paying the premium, HK$192,000 ÷ HK$8,000 lasts 24 months. After payment, HK$132,000 ÷ HK$8,000 lasts 16.5 months.',
      'The earliest illustrated payment is in month 25, and the payments are conditional. The first two years contain no policy payments and the surrender value is unknown. Assess the value of the cover against the policy terms and the client’s needs separately.'
    ],
    task: 'Write a follow-up email in English explaining the first two years’ spending gap and how the premium affects the cash runway. Give one question for the insurer and one for the client.'
  },
  c20: {
    title: 'Allocate IPO proceeds between the issuer and selling shareholders',
    vocabulary: [
      'The amount the issuer receives for newly issued shares before deducting issue expenses.',
      'A sale of existing shares by a current shareholder. Ownership changes while the share count stays the same.',
      'A fall in the ownership percentage of a shareholder who does not add shares when the total issued share count rises.'
    ],
    why: [
      'The company receives 20m new shares × HK$12 = HK$240m. The selling shareholder receives 10m existing shares × HK$12 = HK$120m. Their sum is the gross offer size. Net proceeds require expense information.',
      'Before the IPO, 800,000 ÷ 80m = 1.0%. The 20m newly issued shares bring the total to 100m, so 800,000 ÷ 100m = 0.8%. The secondary sale only changes who holds the existing shares.'
    ],
    task: 'Revise an English slide for the deal vice president. State the total offer size, the amount going to the company and the amount going to selling shareholders. Add one sentence explaining the trust’s dilution.'
  },
  c21: {
    title: 'Test claims about settlement speed and emissions',
    vocabulary: [
      'Confirmation that the ledger record has been updated. Check the completion times of the cash and securities deliveries separately.',
      'Link securities delivery and the corresponding payment so that each depends on the completion of the other. This reduces the risk that one side delivers without receiving what it is due.',
      'Emissions per unit of output. If output grows fast enough, total emissions can rise while intensity falls.'
    ],
    why: [
      'The two-second measurement covers the token-ledger update. The case includes a token transfer followed by a payment hold. Verify the payment outcome and the treatment of the asset when payment fails before making an end-to-end settlement claim.',
      'Emissions per unit move from 2,000 tonnes ÷ 100,000 = 20 kg to 2,100 tonnes ÷ 120,000 = 17.5 kg, a fall of 12.5%. Total emissions rise from 2,000 to 2,100 tonnes, an increase of 5%.'
    ],
    task: 'Write an English reply to the product committee. Revise the “instant settlement” and “cut emissions” headlines, then explain what additional evidence each claim needs.'
  },
  c22: {
    title: 'Document a potential conflict of interest during a tender',
    vocabulary: [
      'A situation in which someone could reasonably question the impartiality of a decision. The perception calls for review and leaves actual influence to be established from evidence.',
      'Obtain approval before accepting an offer or taking action. Here the term refers to the fictional firm’s internal policy.',
      'A record that lets a reviewer trace the facts, timing, decision and approver.'
    ],
    why: [
      'The manager’s recommendation remains in the panel pack and the tender is ongoing. The internal policy calls for pre-clearance. Disclose the invitation and refer the decision to the designated reviewer. The current facts support a perceived or potential conflict.',
      'Keep the timestamps, invitation, evidence of the decline and the recommendation already submitted. The record lets the reviewer reconstruct the sequence and assess the manager’s involvement. The designated reviewer decides whether recusal is required.'
    ],
    task: 'Write an objective escalation email in English to the designated reviewer. State the known facts, the interim measures already taken and the specific decision you need.'
  },
  c23: {
    title: 'Attribute an option’s price change to spot, volatility and time',
    vocabulary: [
      'Take an opposing position in the underlying asset to offset the initial price sensitivity. Review the hedge as market conditions change.',
      'An absolute change between two percentages. Volatility falling from 25% to 22% is a 3-percentage-point drop.',
      'Estimate a small change using sensitivities at the starting point. Reprice the position for larger moves.'
    ],
    why: [
      'Per share, delta contributes 0.45 × 2 = HK$0.90, gamma contributes 0.5 × 0.03 × 2² = HK$0.06, vega contributes −3 × 0.12 = −HK$0.36, and theta contributes −HK$0.04. The total is HK$0.56 per share, or HK$112 across 200 shares.',
      'A HK$2 rise costs the 90-share short position HK$180. Combining it with the approximate HK$112 option gain gives a HK$68 loss. The short hedge offsets the initial delta, while curvature, volatility and time decay still affect the option.'
    ],
    task: 'Write an English risk handover. Break down the profit or loss before and after the hedge, and explain how you would validate the numbers under a larger market shock.'
  },
  c24: {
    title: 'Assess cash debt-service capacity and check trade documents',
    vocabulary: [
      'Cash actually available to pay interest and repay principal. Reconcile reported profit to cash before assessing debt service.',
      'Cash available for debt service divided by the principal and interest due in the period.',
      'A mismatch between documents or between the documents and the stated terms. Verification of the goods’ arrival is a separate check.'
    ],
    why: [
      'The downside coverage ratio is HK$19m ÷ HK$18m ≈ 1.06×, below the 1.20× threshold. The maximum debt service consistent with at least 1.20× is HK$19m ÷ 1.20 ≈ HK$15.83m.',
      'The terms require the two documents to carry the same date. The arrival of the goods establishes receipt, while the date mismatch remains. Refer the discrepancy to the responsible colleague for review under the stated terms.'
    ],
    task: 'Write a short internal email in English. Set out the debt-service test so a colleague can check it, then explain separately what the trade team should investigate.'
  },
  c25: {
    title: 'Separate reported fund value from cash availability',
    vocabulary: [
      'Cash or assets actually paid out by a fund to investors. Record distributions separately from closing valuations.',
      'Capital the investor has committed but the fund has yet to call. Allow for it in future liquidity forecasts.',
      'A limit on withdrawals on a redemption date. The investor may receive only part of the amount requested on that date.'
    ],
    why: [
      'Use the HK$4m paid in as the denominator. The total value multiple is (HK$1m distributed + HK$4.6m of residual value) ÷ HK$4m = 1.40×. The distributions-to-paid-in multiple is HK$1m ÷ HK$4m = 0.25×. The HK$4.6m is a carrying value.',
      'The uncalled commitment is HK$10m − HK$4m = HK$6m. Simultaneous capital calls and restricted redemptions can increase outflows and limit inflows. To budget cash for the next four months, verify when the reported residual value can actually be realised.'
    ],
    task: 'Write a brief English memo for the finance committee. Report investment performance and expected cash needs over the next four months separately, and state what to confirm with each fund manager.'
  },
  c26: {
    title: 'Reassess the investment thesis using current evidence',
    vocabulary: [
      'Treating the purchase price as the reference point for a new decision. Reassess the outlook using the current price, a fresh valuation and new evidence.',
      'A distortion that arises when the sample includes only cases that remain observable. Include delisted companies when the research design calls for them.',
      'A measurable condition defined in advance that would invalidate the original investment thesis and trigger a review.'
    ],
    why: [
      'The original recovery rate is 8 ÷ 12 ≈ 66.7%. Adding five firms that failed to recover leaves eight recoveries out of 17, or about 47.1%. The example illustrates survivorship bias. A forecast would require a representative sample and additional validation.',
      'Current prices and future recurring cash flows are the basis for a forward-looking decision. Disclose the warehouse sale separately to isolate the one-off contribution and test whether recurring performance still supports the thesis.'
    ],
    task: 'Recommend in English how the portfolio manager should reassess the position. Explain the sample correction, the one-off contribution and one measurable condition that would trigger another review.'
  },
  c27: {
    title: 'Hand over a financial report before sign-off',
    vocabulary: [
      'A difference caused by items being recorded, settled or reported at different times. Support the explanation with source records.',
      'A discrepancy that still needs to be reconciled. First identify the source, then confirm the amount of any correction.',
      'Verification and approval by another designated person. In this case, external release depends on that approval.'
    ],
    why: [
      'The team has reconciled 312 records. Two sources support a timing explanation for five of the eight remaining breaks. Three still need correction and review. HK$2.4m is the upper bound of the possible overstatement. The correction itself remains unconfirmed.',
      'The designated reviewer is available at 4:30 p.m., so external approval will come after the 4 p.m. deadline. Send the manager a status update with an expected review time and label any internal copy as unverified.'
    ],
    task: 'Write a four- to five-sentence English handover for the relationship manager and the colleague taking over. Cover progress, what the amount represents, what may be released externally, ownership and the expected update time.'
  },
  c28: {
    title: 'Read basis points, relative changes and transaction counts in one report',
    vocabulary: [
      'An absolute change of 0.30 percentage points, expressed in basis points. One basis point equals 0.01 percentage points.',
      'The relative increase calculated by dividing the rate change by the original rate.',
      'The count of successful payments. Divide it by total attempts to calculate the completion rate.'
    ],
    why: [
      '2.70% − 2.40% = 0.30 percentage points, or 30 basis points. Dividing the rate change by the original rate gives 0.30 ÷ 2.40 = 12.5% relative growth.',
      'The earlier period had 10,000 × 0.95 = 9,500 completed payments. The new period had 12,400 × 0.935 = 11,594, an increase of 2,094. The higher attempt count more than offsets the lower completion rate.'
    ],
    task: 'Present the correct figures on an English conference call. Explain how the completion rate fell while the number of successful payments rose, and why the figures do not establish total fees.'
  },
};
