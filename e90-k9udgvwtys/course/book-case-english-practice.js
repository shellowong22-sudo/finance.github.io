const BOOK_CASE_ENGLISH_PRACTICE = {
  c51: {
    title: 'Reinsurance Recoveries and This Week’s Claims Payments',
    vocabulary: [
      'A band of cover above a specified attachment point. Subtract that point from the loss before applying the layer limit.',
      'The portion of the event loss the insurer bears after applying the relevant reinsurance terms.',
      'A reinsurance recovery awaiting documented verification. Count cash only when it becomes available.'
    ],
    why: [
      'The HK$44m claim exceeds the HK$12m attachment point by HK$32m. The layer limit caps the recovery at HK$25m, so the retained loss is HK$44m − HK$25m = HK$19m.',
      'HK$18m in payments less HK$14m in available cash leaves a HK$4m gap this week. The expected reinsurance recovery is six weeks away.'
    ],
    task: 'Report to the heads of finance and claims. Give the gross claims, expected recovery, retained loss and funding plan for this week.'
  },
  c52: {
    title: 'A Higher Funding Ratio and a Same-Day Margin Shortfall',
    vocabulary: [
      'A position that offsets sensitivity to interest rates. Specify the cash-flow horizon and rate assumptions.',
      'A higher ratio of plan assets to liabilities. The ratio can rise when both fall and liabilities fall by more in percentage terms.',
      'A collateral requirement met exclusively in cash. Check when the proceeds from selling other assets would settle.'
    ],
    why: [
      'Assets fall to 480 − 0.22 × 50 = HK$469m. Liabilities fall to 500 − 0.40 × 50 = HK$480m. The funded ratio rises from 96.0% to about 97.7%.',
      'The fund needs HK$8m by the cut-off and has HK$5m in cash, so it must raise HK$3m. The asset valuation already reflects the derivative mark-to-market loss. Deducting the margin transfer again would double-count that loss.'
    ],
    task: 'Write a short note to the trustees. Explain how the funding ratio can improve while the plan faces a same-day cash shortfall, then give the next step.'
  },
  c53: {
    title: 'Receivables Eligibility and Borrowing Availability',
    vocabulary: [
      'Receivables that exceed the facility’s age limit. Check which date starts the ageing calculation under the agreement.',
      'Receivables from one buyer above the concentration limit. The facility documents define the base used to calculate that limit.',
      'An open documentary discrepancy caused by shipment after the permitted date. Treat payment as unconfirmed until the responsible bank resolves it.'
    ],
    why: [
      'Eligible receivables total 22 − 3 − 2 − 1 − 1 = HK$15m. The 80% advance rate gives HK$12m, below the commitment. Subtracting HK$9.5m already drawn leaves HK$2.5m.',
      'The documents show shipment after the deadline in the credit. Ask trade finance to verify a formal amendment or the bank’s disposition and expected credit date.'
    ],
    task: 'Draft a reply to the credit head with confirmed availability, the remaining funding gap and the evidence needed before counting the documentary credit proceeds.'
  },
  c54: {
    title: 'A Delayed US Dollar Receipt Leaves a Hedge Shortfall',
    vocabulary: [
      'An inflow that reduces an offsetting foreign-currency payment. Match legal entity, currency and date, and check how certain the receipt is.',
      'The amount still exposed to the prevailing exchange rate after allowing for payments and hedges already in place.',
      'Arrange funds that can be delivered by the required time that day. Confirm actual delivery before relying on indicative funding.'
    ],
    why: [
      'The forward costs 1.2 × 7.82 = HK$9.384m. The unhedged amount costs 0.8 × 7.90 = HK$6.320m. The total is HK$15.704m.',
      'The funding gap is 15.704 − 15.000 = HK$0.704m. Treasury should cover the Hong Kong dollar gap and confirm settlement timing and US dollar deliverability. Keeping the existing forward retains some protection against exchange-rate moves.'
    ],
    task: 'Write a short note to the finance director explaining the original hedge, the residual risk after the delay and the arrangements needed before payment.'
  },
  c55: {
    title: 'Positive Active Return and the Attribution Residual',
    vocabulary: [
      'Identify how much a factor, sector or investment decision contributed to active return.',
      'Actual return exceeds the part explained by the attribution model.',
      'Check that the attribution components add up to the published return.'
    ],
    why: [
      'Market contributed +20 bp and value contributed −25 bp, for a net factor contribution of −5 bp. Observed active return was +40 bp, so the residual is +40 − (−5) = +45 bp.',
      'Verify classification and mapping first, then check individual holdings, trades and returns to investigate the residual. Missing model effects can influence the result.'
    ],
    task: 'Write four sentences to the client covering active return, the two factor contributions, the residual and the next reconciliation check.'
  },
  c56: {
    title: 'What a 1.20× Fund Multiple Says About Cash Distributions',
    vocabulary: [
      'Capital investors have contributed. Check the treatment of fees and the scope of cash flows when comparing funds.',
      'A downward revision to the closing value of investments the fund still holds.',
      'Cash available to distribute to investors. The value of remaining holdings can turn into cash only after realisation.'
    ],
    why: [
      'DPI = 30 ÷ 100 = 0.30×, and TVPI = (30 + 90) ÷ 100 = 1.20×. Both use paid-in capital as the denominator. DPI counts distributed value, while TVPI also includes residual NAV.',
      'Stressed NAV is 90 × 85% = HK$76.5m. Stressed TVPI is (30 + 76.5) ÷ 100 = 1.065×. Cash distributions already received are unchanged.'
    ],
    task: 'Write an investment committee summary giving both return multiples, the valuation stress result and the evidence needed for the cash budget.'
  },
  c57: {
    title: 'Positive Property Income and a Distribution Lock-Up',
    vocabulary: [
      'Using the calculation and scope specified in the facility agreement.',
      'The principal and interest payments the contract requires on scheduled dates.',
      'Drop below the contractual level that restricts distributions to shareholders.'
    ],
    why: [
      'NOI is 25 − 7 = HK$18m. CFADS is 18 − 3 = HK$15m, so DSCR is 15 ÷ 14 ≈ 1.07×. That triggers the 1.20× lock-up even though cash covers HK$14m of scheduled debt service.',
      'Rent falls to HK$22.5m, so CFADS is 22.5 − 7 − 3 = HK$12.5m. The shortfall against HK$14m in payments is HK$1.5m, and DSCR is about 0.89×.'
    ],
    task: 'Email the credit head with the two scenarios, their implications for distributions and the facility terms to check first.'
  },
  c58: {
    title: 'A Backtest Uses Data Released Three Trading Days Later',
    vocabulary: [
      'Data already published and accessible at the time a decision must be made.',
      'The securities eligible for investment at each historical date.',
      'Repeat the analysis using the versions first published at the relevant historical dates.'
    ],
    why: [
      'Separate the observation month, the actual release timestamp and the first executable trade. Delaying trades alone can still leave revised data in the test. Verify historical releases and the execution lag.',
      'Apply point-in-time constituent and delisting data. Corporate action adjustments correct price histories, but excluded historical securities remain outside a universe based on today’s membership.'
    ],
    task: 'Write a model review note recording both biases, the rerun requirements and the status of the current findings.'
  },
  c59: {
    title: 'Enough Bonds for Initial Margin, Less Cash Than Variation Margin Requires',
    vocabulary: [
      'Count the asset at 80% of market value when calculating its eligible collateral value.',
      'The currency in which the payment must settle.',
      'Complete the payment or collateral delivery before the applicable deadline.'
    ],
    why: [
      'The bonds have an eligible value of 11 × 80% = HK$8.8m, enough to cover the HK$5m initial margin call. Variation margin requires HK$16m in cash. With HK$8m available, the cash shortfall by noon is HK$8m.',
      'The calls accept different resources and have specific deadlines. Confirm authorised funding, available cash at the settlement bank and the bond pledge status. Count each asset once.'
    ],
    task: 'Write a four-sentence liquidity report covering the margin requirements, available resources and who owns each follow-up.'
  },
  c60: {
    title: 'Two Messages, One Debit and an Open Screening Alert',
    vocabulary: [
      'Multiple internal ledger entries for the same underlying transaction.',
      'The screening conclusion and proposed action are awaiting review.',
      'Resolve and close the discrepancy using independently verifiable evidence and documented review.'
    ],
    why: [
      'The same message ID, two HK$420,000 ledger entries and one bank debit support an internal duplicate booking. Keep the original evidence and have an authorised person review the adjustment.',
      'The absence of a debit tells you only about settlement. Record the outstanding identity checks in the controlled system, assign them to the responsible team and restrict disclosure to authorised staff.'
    ],
    task: 'Write a handover for the operations and compliance leads. Give the evidence, status and next action for each item separately.'
  },
  c61: {
    title: 'Investigating a Discrepancy Between Two Valuation Sources',
    vocabulary: [
      'Recognise a trade on execution date. The investment and its payable can both appear before settlement.',
      'Replace a quoted price with an approved alternative. Record the timing and the evidence for the change.',
      'Publish the price used for subscriptions and redemptions after review.'
    ],
    why: [
      'Put both reports on the same trade-date or settlement-date basis. Use the trade confirmation to verify both the asset and the purchase payable.',
      'A later indicative quote needs evidence relevant to the valuation point before it can support an override. Obtain that evidence and independent review under the fund’s policy.'
    ],
    task: 'Write three sentences to the controller with the likely timing difference, the unresolved valuation issue and the owner of the release decision.'
  },
  c62: {
    title: 'How EPS Accretion Informs a Higher Acquisition Bid',
    vocabulary: [
      'A reference share price from before news of the transaction affected trading.',
      'Earnings expected to continue. Separate them from one-off items when comparing periods.',
      'Support the expected benefits of a deal with verifiable assumptions and an execution plan.'
    ],
    why: [
      'The estimate gives the expected per-share outcome under its stated assumptions. Whether a particular bid creates value requires separate analysis.',
      'Revenue risk can change forecast cash flows, the maximum justifiable bid and the required cash buffer. Reassess all three under the downside scenario.'
    ],
    task: 'Draft a deal-committee note linking the appetite for a higher bid to a named diligence requirement and a downside decision.'
  },
  c63: {
    title: 'From a Matched Trade to Confirmed Final Settlement',
    vocabulary: [
      'Set aside funds for payment. The eventual debit or receipt establishes the actual cash movement.',
      'The trade details agree between parties and settlement is still pending.',
      'Verify the ultimate beneficiary’s identity and recorded holding.'
    ],
    why: [
      'The records establish matching and a cash reservation. Final settlement requires evidence that both the asset leg and the cash leg completed.',
      'Verify both legs and the final beneficiary record under the control procedure before releasing instructions that depend on the settlement.'
    ],
    task: 'Write a concise client-facing status update that distinguishes matching, payment reservation and final settlement.'
  },
  c64: {
    title: 'Testing an Emissions Target Before a Loan Margin Change',
    vocabulary: [
      'The activities, entities and periods included in an emissions calculation.',
      'A comparison that applies the same measurement basis to both periods.',
      'A KPI result supported by the evidence and verification specified in the contract.'
    ],
    why: [
      'Review the transaction documents for the required treatment of material changes in measurement scope. Obtain the verification before judging whether the KPI was met.',
      'The reported value is below the target. Whether the margin adjustment applies remains subject to the required documentation and checks.'
    ],
    task: 'Write a client response acknowledging the reported number and setting out the specific measurement evidence still required.'
  },
  c65: {
    title: 'Equal Debt Ratios and Different Refinancing Pressures',
    vocabulary: [
      'A large share of outstanding debt falls due on one date or during a short window.',
      'Exposure to exchange-rate changes arising from a currency mismatch in assets or liabilities.',
      'A demand for payment under a guarantee, which can create a direct cash obligation.'
    ],
    why: [
      'Issuer H has more debt maturing in the next year relative to GDP. To assess the actual funding gap, verify available cash, foreign-currency resources and refinancing channels.',
      'Record the contingent obligation and its triggers separately, then quantify the cash and debt effects of a call in the stress scenario. Reconcile to the main debt figures to avoid double-counting.'
    ],
    task: 'Write a short sovereign-risk note on H, including one verified comparison, two missing facts and a scenario for the guarantee.'
  },
  c66: {
    title: 'A Mortgage Application After a Lower Property Valuation',
    vocabulary: [
      'Requirements that must be met before the lender releases the loan.',
      'Verify and record liabilities that generate recurring payments.',
      'The valuation base used to assess how much borrowing the collateral supports.'
    ],
    why: [
      'This case uses the lower of the purchase price and independent valuation in the denominator. The amount requested, HK$4.6m, is the numerator.',
      'Verify whether the commission income is stable and whether the regular transfers are debt repayments. Confirm financing only after formal approval.'
    ],
    task: 'Give the buyer an English status update on the valuation gap and the two outstanding evidence checks.'
  },
  c67: {
    title: 'Investigating an Alleged Duplicate Card Charge',
    vocabulary: [
      'Link the record to the original transaction by comparing its date, amount and identifiers.',
      'Confirm the refund record points to the correct original transaction.',
      'The applicable cut-off for submitting evidence in the dispute process.'
    ],
    why: [
      'Start with the merchant order and the two captures, then match the clearing records. That establishes whether both charges settled or whether the system only shows multiple authorisations.',
      'Match the refund to the disputed charge, verify its posting status and follow the relevant reporting requirements.'
    ],
    task: 'Write a handover that gives the analyst the question, the records to match and the next approval step.'
  },
  c68: {
    title: 'Authenticating a Trust Distribution Instruction',
    vocabulary: [
      'Verify the sender’s identity and authority through an independent channel.',
      'A distribution an authorised person decides to make in accordance with the trust instrument.',
      'Retain the governing documents, facts and approvals that support the decision.'
    ],
    why: [
      'An email and a letter of wishes can clarify intent. The operative documents, required consents and formal authority establish who can approve the distribution.',
      'Total assets and balances that include unsettled proceeds can exceed the cash available that day. Verify settled funds and any restrictions before committing to a payment.'
    ],
    task: 'Draft an internal status note stating which documents, beneficiary data and funding evidence are still required.'
  },
  c69: {
    title: 'A Modest Net Position Can Still Require Substantial Margin Cash',
    vocabulary: [
      'The combined size of the long and short positions stays high even when they largely offset on a net basis.',
      'Collateral that contract terms, procedures or timing prevent the fund from transferring or reusing immediately.',
      'Verify the latest time the cash must arrive.'
    ],
    why: [
      'Net exposure offsets long and short positions. Assess gross exposure separately and check how adverse moves and broker terms can affect funding needs.',
      'Treat the Broker B surplus as a potential source. Verify that the collateral is transferable and can arrive at the receiving counterparty before the cut-off.'
    ],
    task: 'Write a brief English margin alert distinguishing the confirmed call from a potential collateral source.'
  },
  c70: {
    title: 'Capital Headroom Can Shrink While Loan Balances Hold Steady',
    vocabulary: [
      'A change in borrower classification that can increase the applicable risk weight.',
      'A change to the amount in the numerator of the ratio.',
      'Check that the two reporting periods use the same entities and measurement scope.'
    ],
    why: [
      'Loan principal can stay flat while credit migration changes risk weights. Market or other risks can also increase total risk-weighted assets.',
      'Quantify the common equity tier 1 deduction separately from the increase in risk-weighted assets to distinguish the numerator and denominator effects.'
    ],
    task: 'Give a three-sentence English summary setting out the two drivers, evidence needed and the decision implication.'
  },
  c71: {
    title: 'Testing a 0.35 Difference Between Desk and Independent Prices',
    vocabulary: [
      'Compare quotes on a common timestamp, quote type and trading-unit basis.',
      'Record the residual or discrepancy and its owner in accordance with the control procedure.',
      'An adjustment supported by adequate evidence and approved by the appropriate reviewer.'
    ],
    why: [
      'Align the timestamps, position size and settlement conventions to establish whether the prices are comparable. Decide whether to replace the desk mark after that check.',
      'Several effects can contribute to the residual. Retain the audit trail and investigate the supporting evidence before assigning a cause.'
    ],
    task: 'Write a brief handover with the valuation difference, the uncertainty and the evidence required before any override.'
  }
};
