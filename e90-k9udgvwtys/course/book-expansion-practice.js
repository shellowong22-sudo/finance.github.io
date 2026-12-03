const BOOK_EXPANSION_PRACTICE = [
  {
    id: 'c55', part: 9, lv: 3,
    zh: '因子歸因與投資組合建構',
    t: 'Factor Attribution and Portfolio Construction',
    sub: 'Explain return with exposures, then design a portfolio around explicit costs and risk limits.',
    kw: [
      ['active return', '主動回報，組合回報減去基準回報'],
      ['factor exposure', '對共同風險來源的敏感度'],
      ['factor contribution', '因子暴露乘以同期因子回報'],
      ['residual return', '模型未解釋的回報'],
      ['tracking error', '主動回報的波動率'],
      ['portfolio turnover', '組合換手率，須說明單邊或雙邊口徑']
    ],
    sec: [
      ['From active return to an attribution bridge', 'Align portfolio and benchmark currency, valuation cut-off, fee basis and return period before subtracting one from the other. In a linear factor attribution, multiply each beginning-of-period active loading by its realised factor return. Add these contributions and reconcile the difference to the observed active return as a residual. The residual can reflect security-specific returns, estimation errors, trading or omitted factors. A single favourable residual offers little evidence of persistent skill. A multi-period report should specify a linking method so compounded returns reconcile.'],
      ['Build a mandate into the weights', 'A security can add holdings but duplicate economic exposure. Set measurable constraints on weights, factor loadings, tracking error and liquidity before optimising. With fixed asset loadings, a portfolio exposure is the weighted sum of those loadings. Ex ante tracking error uses active weights and an estimated return covariance matrix. A concentrated sample or unstable covariance may make the optimiser propose extreme weights, so test the result under different assumptions and compare it with a simpler allocation.'],
      ['Turn an optimisation into a trade plan', 'Write down the objective, current weights, target weights, expected funding and estimated cost. Distinguish one-way turnover, normally half the sum of absolute weight changes for a fully invested rebalance, from total buy and sell notional. Compare the factor scenario benefit with commissions, spread and possible market impact over the intended horizon. Reconcile fills to approved orders and remeasure exposures after execution, especially where partially filled trades may leave an unintended position.']
    ],
    case: {
      title: '主動回報為正，未解釋部分是否就是選股能力',
      setup: "A Hong Kong multi-asset team is preparing a monthly client note. Its equity sleeve returned 0.90% and the agreed benchmark returned 0.50% on the same currency and fee basis. The attribution file uses beginning-of-month active exposures. The active market loading is +0.10 and the market factor returned +2.00%. The active value loading is +0.25 and the value factor returned −1.00%. All other modelled contributions are zero before rounding. The report separates modelled effects from the remainder needed to reconcile to the published return.\n\nThe portfolio manager wants to describe that remainder as proof that new analyst recommendations added value. The operations team says two stocks changed classification during the month and has yet to confirm the attribution mapping. The client needs the arithmetic, the dependence on the model and one follow-up that could materially improve the explanation.",
      vocabulary: [
        ['attribute the active return to', '把主動回報歸因於某因子、行業或決策。'],
        ['a positive residual', '正數殘差，即實際回報減去已解釋部分。'],
        ['reconcile to the reported return', '核對歸因各部分加總是否與已報回報一致。']
      ],
      questions: [
        ['How does the attribution bridge reconcile?', ['The factor contribution is +45 bp, and the residual is −5 bp.', 'The factor contribution is −5 bp, and the residual is +45 bp.', 'The factor contribution is +5 bp, and the residual is +35 bp.'], 1, '市場 +20 bp，價值 −25 bp，淨因子貢獻 −5 bp。實際主動回報為 +40 bp，所以殘差為 +40 − (−5) = +45 bp。'],
        ['What evidence would make the explanation stronger?', ['A re-run with checked classifications plus security-level and trade-level evidence.', 'An assertion that every positive residual is stock-picking skill.', 'A switch to the portfolio’s absolute return without changing the report label.'], 0, '先核對分類與映射，再用個別持倉、交易及收益核證殘差，避免把模型缺項直接表述為能力。']
      ],
      task: '向客戶寫四句英文，說明主動回報、兩項因子貢獻、殘差和下一項核對。',
      model: "The sleeve outperformed by 40 basis points over the month. Market exposure added 20 basis points and value exposure detracted 25, leaving a positive residual of 45 basis points. That residual may include security-specific returns and classification effects, so one month does not establish persistent stock-picking skill. We will check the classification changes and reconcile material security and trade contributions before finalising the explanation."
    },
    lab: {
      title: 'Rebalance against a beta ceiling',
      scenario: 'A fully invested HK$100m portfolio can hold two sleeves. The mandate caps market exposure at 0.80. Current weights are 60% equity and 40% defensive. A proposed target is 45% and 55%. Each purchase or sale costs 20 bp of its traded notional.',
      columns: ['Sleeve', 'Market loading', 'Value loading', 'Current → target weight'],
      rows: [['Equity', '1.20', '−0.30', '60% → 45%'], ['Defensive', '0.40', '+0.50', '40% → 55%']],
      tasks: ['Calculate current and proposed market and value loadings. Solve for the maximum equity weight allowed by the market cap.', 'Calculate one-way turnover, total traded notional and the cost in HK dollars and portfolio basis points.', 'Estimate each portfolio’s factor return with the market factor down 4% and value up 1%. State what remains outside this estimate.'],
      solution: ['Market 0.60 × 1.20 + 0.40 × 0.40 = 0.88 before, and 0.45 × 1.20 + 0.55 × 0.40 = 0.76 after. Value goes from 0.60 × (−0.30) + 0.40 × 0.50 = 0.02 to 0.14. If w is the equity weight, 0.40 + 0.80w ≤ 0.80, so w ≤ 50%.', 'One-way turnover = (15% + 15%) ÷ 2 = 15%. Buying HK$15m and selling HK$15m gives HK$30m traded. At 0.002 × HK$30m, the estimated cost is HK$60,000, or 6 bp of portfolio value.', 'Current factor return = 0.88 × (−4%) + 0.02 × 1% = −3.50%. Proposed factor return = 0.76 × (−4%) + 0.14 × 1% = −2.90%. The proposed weights improve the scenario result by 60 bp before costs. Fixing loadings and ignoring residual returns, market impact and execution timing makes this a sensitivity estimate.'],
      deliverable: 'Send the investment committee two sentences recommending or rejecting the target, with one implementation control.',
      model: 'The proposed target brings market loading down from 0.88 to 0.76 against a ceiling of 0.80, at an estimated 6 bp trading cost. I would phase the trades and confirm that the live post-fill exposure stays within the mandate.'
    }
  },
  {
    id: 'c56', part: 9, lv: 3,
    zh: '私募股權、創投回報與分配瀑布',
    t: 'Private Equity, Venture Capital and Distribution Waterfalls',
    sub: 'Separate cash returned, remaining value and the effect of cash flow timing.',
    kw: [
      ['capital call', '基金向投資人催繳已承諾資本'],
      ['distributions to paid-in capital', '已分配金額除以實繳資本，簡稱 DPI'],
      ['residual value to paid-in capital', '剩餘淨資產價值除以實繳資本，簡稱 RVPI'],
      ['total value to paid-in capital', '已分配金額加剩餘淨資產價值，再除以實繳資本，簡稱 TVPI'],
      ['internal rate of return', '使現金流淨現值為零的折現率，簡稱 IRR'],
      ['distribution waterfall', '依合約順序分配回收資本、優先回報及收益'],
      ['carried interest', '普通合夥人按合約獲分配的利潤份額']
    ],
    sec: [
      ['Track commitments, calls and distributions', 'A limited partner commits capital and pays it when called. Fund reporting should distinguish committed, drawn, distributed and still callable amounts. Buyout funds may use operating improvements, leverage and exit repricing to drive returns. Venture funds typically rely on a smaller number of successful exits while dealing with dilution from successive rounds. For a deal review, build the capitalisation table on a fully diluted basis and distinguish a new post-money headline valuation from proceeds available to a specific share class under the preference terms.'],
      ['Read the multiple alongside its cash flows', 'DPI measures distributions divided by paid-in capital, RVPI measures residual value divided by paid-in capital and TVPI is their sum on the same reporting basis. IRR uses the timing of investor cash flows and, for a continuing fund, generally treats the measurement-date residual value as a terminal inflow. An earlier distribution can lift IRR even when cash received and the final multiple are unchanged. Compare vintage, fee basis, currency and valuation date. To assess cash generation, read DPI and distribution sources separately from reported NAV and any borrowings.'],
      ['Apply the actual partnership terms', 'A distribution waterfall may return contributions, pay accrued preferred return, allocate a catch-up and split the remaining proceeds. Whether it applies to the fund as a whole or deal by deal changes the timing of carry and the need for later clawback. Record dates and amount signs from the investor’s perspective. Model the agreed waterfall with a tier-by-tier cash ledger, check that total allocations match proceeds, and compare the calculated result with the administrator’s statement before reporting net returns.']
    ],
    case: {
      title: '1.20 倍的基金，實際回收了多少現金',
      setup: "A private markets team is reviewing an interim capital account before an investment committee meeting. The limited partner has paid in HK$100 million, received HK$30 million in distributions and has a reported net asset value of HK$90 million. The figures cover the same partner and reporting date. Over half of the remaining value depends on a small group of private companies. A material company missed a financing milestone, so the valuation team asks the analyst to show a 15% reduction in aggregate residual NAV as a stress case.\n\nA committee member describes the reported multiple as cash returned. Another asks whether the fund can provide liquidity for next year’s commitments. The next distribution date has not been confirmed. The meeting note should distinguish audited cash received, the carrying value assumption and timing uncertainty, and request the minimum evidence needed to update the cash budget.",
      vocabulary: [
        ['paid-in capital', '實繳資本。比較基金時，須核對費用及現金流口徑。'],
        ['a markdown to residual NAV', '調低期末剩餘淨資產價值。'],
        ['cash proceeds available for distribution', '可供分配的現金款項。持倉估值仍須退出才可能成為現金。']
      ],
      questions: [
        ['What are reported DPI and TVPI?', ['DPI is 0.30× and TVPI is 1.20×.', 'DPI is 0.90× and TVPI is 1.20×.', 'DPI is 1.20× and TVPI is 0.90×.'], 0, 'DPI = 30 ÷ 100 = 0.30×；TVPI = (30 + 90) ÷ 100 = 1.20×。兩者使用相同實繳資本，但只有 DPI 的分子來自已收現金。'],
        ['What changes in the 15% NAV stress?', ['DPI falls to 0.255× because cash is marked down.', 'Stressed TVPI becomes 1.065× and DPI stays at 0.30×.', 'Stressed DPI rises to 1.065× because valuation becomes cash.'], 1, 'NAV = 90 × 85% = HK$76.5m；TVPI = (30 + 76.5) ÷ 100 = 1.065×。已收分配沒有改變。']
      ],
      task: '寫英文投委會摘要，列出兩個回報倍數、估值壓力測試與現金預算所需資料。',
      model: 'The reported 1.20× TVPI includes 0.90× of residual value, while only 0.30× has been distributed. A 15% markdown to residual NAV would lower TVPI to 1.065× without changing cash received. I would exclude unconfirmed distributions from the committed cash budget and request dated exit estimates, any restrictions on distribution and the next capital-call schedule.'
    },
    lab: {
      title: 'Reconcile a fund distribution waterfall',
      scenario: 'This simplified whole-fund agreement credits 8% annual simple preferred return on unreturned LP capital, based on balance after each year-end flow. It returns contributed capital first, pays accrued preference next and splits residual profits 80% LP / 20% GP. There is no catch-up, fee or remaining NAV. All flows occur at integer years.',
      columns: ['Year', 'LP contribution (HK$m)', 'Gross proceeds (HK$m)'],
      rows: [['0', '80', '0'], ['1', '20', '0'], ['2', '0', '40'], ['3', '0', '95']],
      tasks: ['Calculate the accrued preference and allocate the year-three proceeds to returned capital, preference, LP residual and GP carry.', 'Calculate final DPI and TVPI. Use IRR on the four net LP cash flows.'],
      solution: ['Unreturned beginning balances for the three annual intervals are 80, 100 and 60 after the year-two distribution. Preference = 8% × (80 + 100 + 60) = HK$19.20m. Of the HK$95m at year three, HK$60m returns remaining capital and HK$19.20m pays preference. Of the HK$15.80m residual, the LP gets HK$12.64m and the GP gets HK$3.16m, reconciling to HK$95m.', 'Year-three LP receipt is 60 + 19.20 + 12.64 = HK$91.84m. DPI = (40 + 91.84) ÷ 100 = 1.3184×, which equals TVPI here because NAV is zero. Use IRR on −80, −20, +40, +91.84 for about 11.72%. The IRR is the annual rate that makes their discounted sum zero. For non-annual dates, use dated cash flows and specify the day-count method.'],
      deliverable: 'Draft a short reconciliation note to the fund administrator explaining the LP distribution, GP carry and the calculation basis.',
      model: 'On the stated annual, whole-fund basis, final LP proceeds are HK$91.84m and GP carry is HK$3.16m. The resulting LP DPI and TVPI are both 1.3184×, with an annual IRR of about 11.72%. Please confirm the capital and distribution dates before these figures are issued.'
    }
  },
  {
    id: 'c57', part: 9, lv: 3,
    zh: '房地產、基建與項目融資',
    t: 'Real Estate, Infrastructure and Project Finance',
    sub: 'Move from operating income to serviceable debt and test the downside contract by contract.',
    kw: [
      ['net operating income', '物業租金等經營收入減經營開支，簡稱 NOI'],
      ['capitalisation rate', '物業收益資本化率'],
      ['cash flow available for debt service', '可用於償債的現金流，簡稱 CFADS'],
      ['debt service coverage ratio', '可供償債現金除以到期本金與利息，簡稱 DSCR'],
      ['offtake agreement', '購買項目產出的承購合約'],
      ['debt service reserve account', '指定用於償債的儲備帳戶'],
      ['distribution lock-up', '當合約條件觸發時限制向股東分派']
    ],
    sec: [
      ['Separate property economics from leverage', 'Net operating income is property revenue less property operating expenses on a stated basis, before financing. Check vacancy, rent-free periods, tenant incentives and whether recurring repair costs appear above or below the reported line. For stabilised property, an approximate capitalisation valuation divides annual NOI by a market-consistent cap rate. A lease with material renewals, rent resets or major refurbishment may require a full discounted cash flow. The result is an asset value estimate. To reach equity value, reconcile debt and other claims separately.'],
      ['Follow contracts to cash available for debt service', 'Project finance lenders focus on cash generated by a specific project company. Under limited recourse, the project assets, contracts and cash flows form much of the credit support. Map construction risk, completion tests, operating obligations, demand, tariff and off-taker credit before modelling cash flow. One approach to CFADS starts from accrual operating income before depreciation, then adjusts for working capital, cash taxes and defined maintenance spending. The financing agreement determines the actual definition, relevant period and permitted exclusions.'],
      ['Test coverage, liquidity and remedies separately', 'Divide CFADS by scheduled principal and interest to calculate period DSCR. A distribution lock-up may be triggered while DSCR remains above 1.00×, because cash to pay debt and permission to distribute are different conditions. A reserve draw can fund a cash gap but may leave the covenant measurement unchanged. Stress delays, occupancy, volume and refinancing under separate scenarios, and document what entity provides each support, when funds may be drawn and whether proposed remedies require approval.']
    ],
    case: {
      title: '物業有正數 NOI，為何仍觸發分派限制',
      setup: "A Hong Kong property vehicle collects HK$25 million of rent over the relevant period and pays HK$7 million of property operating expenses. The facility definition deducts a required HK$3 million maintenance provision from this NOI when determining CFADS. There are no other adjustments in the training example. Scheduled principal and interest total HK$14 million. The loan agreement restricts distributions if coverage is below 1.20×. The property manager presents NOI divided by debt service and says the ratio clears the test.\n\nThe credit team also asks for a stress case in which rent falls by 10%, with operating expenses, maintenance provision and debt service unchanged. No new sponsor money is included. The note must distinguish a distribution restriction from an immediate inability to make all scheduled debt payments.",
      vocabulary: [
        ['on the facility definition', '按融資協議所定口徑。'],
        ['scheduled principal and interest', '合約排定的本金及利息付款。'],
        ['fall below the lock-up threshold', '低於限制股東分派的合約門檻。']
      ],
      questions: [
        ['What is the base-case coverage and implication?', ['1.29×, therefore distributions can proceed.', '1.07×, therefore the lock-up applies even though stated cash covers debt service.', '0.86×, therefore both debt payment and distribution fail.'], 1, 'NOI = 25 − 7 = HK$18m；CFADS = 18 − 3 = HK$15m；DSCR = 15 ÷ 14 ≈ 1.07×，低於 1.20×，但 HK$15m 足以覆蓋 HK$14m 排定償債。'],
        ['What is the stressed shortfall against scheduled debt service?', ['HK$1.5m, before reserves or sponsor support.', 'HK$2.5m, because every dollar of lost rent is an immediate debt shortfall.', 'Zero, because NOI remains positive.'], 0, '租金降至 HK$22.5m，CFADS = 22.5 − 7 − 3 = HK$12.5m，較 HK$14m 付款少 HK$1.5m，DSCR 約 0.89×。']
      ],
      task: '用英文寫信給信貸主管，交代兩種情境、分派後果及應先查閱的合約資料。',
      model: 'On the facility definition, base DSCR is 1.07×, so the 1.20× distribution lock-up applies even though base cash covers scheduled debt service. A 10% rent decline takes coverage to about 0.89× and leaves a HK$1.5m cash shortfall. I would confirm reserve access, the covenant testing date and any cure rights before relying on sponsor support or promising a distribution.'
    },
    lab: {
      title: 'Build a CFADS bridge for a solar project',
      scenario: 'All amounts are HK$m for one year. The lender’s illustrative agreement sets a 1.15× minimum for shareholder distributions. A designated reserve has HK$5m available on the payment date if withdrawal conditions are met. Reserve withdrawals are excluded from measured CFADS.',
      columns: ['Cash bridge item', 'Base', 'Downside'],
      rows: [['Operating revenue (accrual)', '48', '38'], ['Operating costs before depreciation', '14', '14'], ['Cash taxes', '3', '2'], ['Increase in working capital', '1', '2'], ['Maintenance capex', '4', '4'], ['Scheduled principal', '13', '13'], ['Scheduled interest', '7', '7']],
      tasks: ['Calculate CFADS and DSCR for both scenarios.', 'Calculate the downside gap to the distribution threshold separately from the gap to scheduled debt service.', 'Assess whether the reserve can cover the cash gap and explain the effect on the distribution test.'],
      solution: ['Base CFADS = 48 − 14 − 3 − 1 − 4 = HK$26m. Downside CFADS = 38 − 14 − 2 − 2 − 4 = HK$16m. Debt service is 13 + 7 = HK$20m in either scenario. DSCR is 1.30× in the base and 0.80× in the downside.', 'The threshold requires 1.15 × HK$20m = HK$23m CFADS, so the downside covenant gap is HK$7m. The cash gap against scheduled payments is HK$20m − HK$16m = HK$4m.', 'If permitted and available before payment, a HK$4m reserve draw covers the cash gap and leaves a HK$1m reserve balance. The draw is outside CFADS, so the ratio remains 0.80× and restrictions on shareholder distributions still apply. Check required replenishment and the next period’s liquidity.'],
      deliverable: 'Write a three-sentence lender update on downside coverage, reserve draw approval and the next monitoring action.',
      model: 'Downside CFADS of HK$16m gives 0.80× coverage and a HK$4m payment gap. An authorised reserve draw can fund the payment, but distributions remain locked and only HK$1m would remain in the reserve. We will check draw conditions today and obtain the updated receipts and reserve replenishment forecast.'
    }
  },
  {
    id: 'c58', part: 9, lv: 3,
    zh: '金融建模、資料品質與回測',
    t: 'Financial Modelling, Data Controls and Backtesting',
    sub: 'Reproduce a decision-time model and quantify what information or trading assumptions changed the result.',
    kw: [
      ['point-in-time data', '僅包含當時已可取得信息的資料'],
      ['look-ahead bias', '把決策當時未知的信息納入模型造成的偏差'],
      ['survivorship bias', '樣本只包含現今仍存在的標的造成的偏差'],
      ['out-of-sample test', '使用樣本外資料測試'],
      ['walk-forward validation', '按時間向前滾動地訓練、驗證及測試'],
      ['implementation shortfall', '實際成交結果相較決策價格的成本差異'],
      ['data lineage', '從原始來源至結果的資料處理軌跡']
    ],
    sec: [
      ['Model what the analyst actually knew', 'Separate the effective date, publication time and time of ingestion. Using current histories of revised economic series can introduce knowledge that was unavailable at the decision date. Securities data also needs point-in-time membership, corporate actions and delisting treatment. In a spreadsheet, give inputs explicit timestamps and units, separate sourced inputs from transformations and outputs, and add checks for missing values, duplicate keys, inconsistent currency and row counts. Preserve source exports and versions so another analyst can rebuild the identical result.'],
      ['Protect the experiment from re-use of the test set', 'Write the hypothesis, universe, signal, trading rule and evaluation metrics before testing. Choose parameters on earlier data, use a later validation block for model selection and reserve the final test block until the specification is fixed. With a walk-forward process, every training window ends before the test interval starts. Where target horizons overlap, prevent information leakage across boundaries. If repeated searches over many models or parameter choices drove selection, report that process and judge results after fees, spreads, plausible capacity limits and financing.'],
      ['Put the execution and review controls in the report', 'Translate scores to orders using only information available before submission, then simulate realistic fills and rebalance lag. Track gross and net results, turnover, drawdown, exposure and benchmark on a consistent basis. An independent reviewer can rerun an assumption change, trace one row from raw input to trade, and confirm that the trading schedule is feasible. Record failed checks and changes as part of the model history. A paper-trading period can test reproducibility and execution assumptions before any deployment decision.']
    ],
    case: {
      title: '回測使用了三個交易日後才公布的資料',
      setup: "A research analyst reports a net return from a monthly equity filter. The worksheet links each observation to the last business day of its reference month. The economic release used in the filter is first published three trading days into the following month, and some observations are subsequently revised. The vendor download contains the latest revisions without first-release timestamps. The simulation applies the filter to a trade placed at the prior month-end close. The backtest also uses today’s index constituents for its entire history.\n\nThe model owner says that moving the trade three days later will resolve both concerns. The reviewer is asked to specify which data and clock logic to change, which bias will remain if the current universe is kept, and how to label the return in an investment committee pack before independent validation.",
      vocabulary: [
        ['the data available at the decision cut-off', '在決策截點當時已公布且可取得的資料。'],
        ['the contemporaneous investment universe', '各歷史時點實際可選的投資標的範圍。'],
        ['rerun with first-release vintages', '用當時首次公布的資料版本重跑。']
      ],
      questions: [
        ['What is needed to remove the timing and revision leak?', ['Keep the latest revised dataset and shift every trade three days.', 'Use archived release versions, enforce the verified publication cut-off and trade at a feasible later price.', 'Use the month-end reference date because it describes the economic period.'], 1, '把資料觀察月份、實際公布時間與可成交時點分開。只延後交易仍可能用到後來修訂的數字，必須核對歷史版本和執行滯後。'],
        ['What bias remains if today’s constituent list is used throughout?', ['Survivorship and selection bias from conditioning on present membership.', 'Only currency conversion risk from observing the latest index.', 'No bias once share prices are split-adjusted.'], 0, '歷史選股需用當時成分及退市資料。股價公司行動調整不會補回被現今成分名單排除的歷史標的。']
      ],
      task: '寫英文模型審查紀錄，列出兩項偏差、重跑要求和目前結果的狀態。',
      model: 'The current result is provisional. Some signals use information released after the simulated trade, and the universe is conditioned on present index membership. Please rebuild with dated release vintages, feasible entry prices and point-in-time constituent records including delistings. I would keep the result out of performance comparisons until an independent reviewer replicates the corrected run.'
    },
    lab: {
      title: 'Audit a four-week signal and turnover ledger',
      scenario: 'A schematic strategy holds +1 or −1 unit of benchmark exposure during the next week. Start at zero exposure, charge 10 bp for each one-unit change and leave the final position open. The revised signal column is available only after the affected trades. Use arithmetic weekly return sums in this short exercise.',
      columns: ['Week', 'Available signal', 'Later revised signal', 'Next-week benchmark return'],
      rows: [['1', '+1', '+1', '+2.00%'], ['2', '−1', '+1', '+1.00%'], ['3', '+1', '−1', '−1.00%'], ['4', '−1', '−1', '−2.00%']],
      tasks: ['Calculate gross arithmetic return, units traded and cost using only available decisions.', 'Repeat using revised signals. Compute the net performance gap and identify the publishable experiment.'],
      solution: ['Available signals give 2.00% − 1.00% − 1.00% + 2.00% = 2.00% gross. Changes from zero are 1, 2, 2 and 2 units, totalling 7 at 10 bp each. Net arithmetic return = 2.00% − 0.70% = 1.30%.', 'Revised signals give 2.00% + 1.00% + 1.00% + 2.00% = 6.00% gross. Changes total 1 + 0 + 2 + 0 = 3 units, at 0.30% cost, so net is 5.70%. The gap is 4.40 percentage points. Only the available-signal experiment respects the stated timing, and even that four-week arithmetic total requires validation before performance claims.'],
      deliverable: 'Write a reviewer comment explaining why the 5.70% result cannot be used and name a release control.',
      model: 'The revised run uses observations unavailable at order time, overstating the feasible net result by 4.40 percentage points in this sample. Keep a release timestamp alongside each source observation and add a test that rejects data published after the order cut-off.'
    }
  },
  {
    id: 'c59', part: 9, lv: 3,
    zh: '抵押品、保證金與中央清算違約管理',
    t: 'Collateral, Margin and Central Clearing Defaults',
    sub: 'Check settlement cash, eligible collateral and the loss-allocation sequence on separate ledgers.',
    kw: [
      ['initial margin', '初始保證金，用於覆蓋平倉期間的潛在未來風險'],
      ['variation margin', '變動保證金，反映最新市價造成的已出現價格變動'],
      ['collateral haircut', '從抵押品市值扣減的估值折扣'],
      ['default fund', '按規則承擔特定清算違約損失的資源'],
      ['default waterfall', '按清算所規則排列的違約損失承擔次序'],
      ['porting', '在條件許可時把客戶倉位轉移至另一參與者'],
      ['close-out', '按合約及規則結束未平倉部位並結算']
    ],
    sec: [
      ['Read the margin statement by purpose and currency', 'Variation margin addresses the current mark-to-market movement, commonly by cash payment. Initial margin is calibrated for potential exposure over an assumed close-out period. Clearing terms determine eligible collateral, haircuts and deadlines. Reconcile each call by account, currency, amount, calculation date and due time. The market value of pledged assets, their accepted post-haircut value and the cash that can settle an intraday call are separate fields and can diverge quickly under stress.'],
      ['Connect the default process to risk containment', 'A central counterparty interposes between participants under its rules. After a participant default, the clearing house needs to stop the growth of obligations, determine the net portfolio, manage customer positions and hedge, auction or close residual positions as its rulebook allows. Client porting depends on the account structure, receiving member consent and sufficient collateral. A loss waterfall describes how realised losses are allocated across authorised financial resources. Its exact order and available amounts depend on the clearing service and applicable rules.'],
      ['Run a cash ladder next to the loss waterfall', 'Credit resources may ultimately absorb losses while being temporarily unavailable in the settlement currency. Build a cash ladder for the relevant deadline, using balances confirmed by the settlement agent and committed lines that can draw in time. Record asset conversion lags, concentration limits and any pledge or priority claims. During an exercise, escalate immediately when eligible cash falls below due payments, give owners for each next action and preserve an independent record of the facility draw and payment approvals.']
    ],
    case: {
      title: '初始保證金有足夠債券，變動保證金卻缺現金',
      setup: "A training clearing member receives two calls due at noon. It must pay HK$16 million of variation margin in cash. It must also post an extra HK$5 million of initial margin. Its terms allow this initial margin call to be met with eligible bonds, subject to a 20% collateral haircut. Treasury has HK$8 million of free cash and HK$11 million at market value of unencumbered eligible bonds. The bonds can be delivered for margin before noon, but confirmed conversion to cash would settle only after noon. There are no approved overdrafts shown in the morning cash report.\n\nAn analyst adds the bonds at market value to the cash balance and proposes marking both calls funded on that basis. The manager asks for a two-line funding calculation and a handover before noon.",
      vocabulary: [
        ['eligible at a 20% haircut', '合資格但須按市值折減 20% 才可計入抵押價值。'],
        ['settlement currency', '付款交收規定使用的幣種。'],
        ['meet the call by the cut-off', '在付款或抵押品交收截點前完成追繳。']
      ],
      questions: [
        ['Which calls can be met from the stated resources by noon?', ['Both are funded because the bonds and cash total HK$19m.', 'Only the initial margin top-up. The cash variation margin gap is HK$8m.', 'Only variation margin. The initial margin can never be posted with bonds.'], 1, '合資格債券抵押值 11 × 80% = HK$8.8m，足夠補 HK$5m IM。VM 要 HK$16m 現金，可用 HK$8m，因此中午前仍差 HK$8m。'],
        ['What should the handover prioritise?', ['Report both paid and wait for the cash conversion in the afternoon.', 'Use collateral twice, once for IM and a second time at par for VM.', 'Escalate the cash gap now, confirm approved pre-cut-off funding and separately confirm bond delivery.'], 2, '兩類資源和截點不同。即時確認獲授權融資、交收銀行可用現金與債券質押狀態，避免一項資產重複計算。']
      ],
      task: '用英文寫四句流動性報告，說明保證金性質、資源及追蹤責任。',
      model: 'Eligible bonds cover the HK$5m initial margin top-up after the stated haircut. No more than HK$8m of free cash is confirmed for the HK$16m cash variation margin call, leaving a HK$8m shortfall at noon. Treasury will confirm whether approved cash funding can settle before that deadline. Collateral Operations will separately confirm bond delivery and escalate any rejected pledge.'
    },
    lab: {
      title: 'Allocate a cleared loss and test settlement funding',
      scenario: 'A hypothetical clearing service records HK$52m of realised loss after prior variation settlement. Read the first four rows as the exercise’s agreed loss order. Separately, HK$35m in cash is due by 11:00. Only confirmed opening cash and an approved line can settle by then. These balances are for a separate liquidity schedule.',
      columns: ['Resource or obligation', 'Amount (HK$m)', 'Purpose / timing'],
      rows: [['Defaulter’s usable initial margin', '23', 'Loss layer 1'], ['Defaulter’s prefunded contribution', '7', 'Loss layer 2'], ['Designated CCP capital', '4', 'Loss layer 3'], ['Surviving members’ prefunded fund', '22', 'Loss layer 4'], ['Confirmed settlement cash', '17', 'Before 11:00'], ['Approved drawable credit line', '10', 'Before 11:00'], ['Cash available from collateral conversion', '12', 'At 12:30']],
      tasks: ['Allocate the HK$52m across the stated layers and calculate the remaining layer-four capacity.', 'Calculate the 11:00 liquidity gap and identify the earliest stated cash conversion time.', 'Explain why the credit waterfall and cash ladder cannot be reported as one interchangeable balance.'],
      solution: ['Use HK$23m, HK$7m and HK$4m in layers 1–3, then HK$52m − HK$34m = HK$18m of layer 4. HK$22m − HK$18m = HK$4m remains in the last layer.', 'Only HK$17m + HK$10m = HK$27m is confirmed by 11:00. The gap is HK$35m − HK$27m = HK$8m. The stated collateral conversion completes at 12:30, after the deadline, so escalate for verified pre-cut-off cash or the approved contingency procedure.', 'Loss allocation applies to eligible financial resources under stated rules. Liquidity applies to cash in the settlement currency by a hard deadline. Verify each balance’s timing, restrictions and any overlap before counting it. A covered loss does not resolve the HK$8m cash timing gap.'],
      deliverable: 'Give the default manager a two-line English message separating final loss allocation from the immediate liquidity escalation.',
      model: 'The stated waterfall absorbs the full HK$52m, including HK$18m from surviving members’ prefunded resources. At 11:00 we still face a HK$8m cash shortfall, so please invoke the approved liquidity escalation while Treasury confirms payment timing.'
    }
  },
  {
    id: 'c60', part: 9, lv: 3,
    zh: '香港金融營運、對帳與金融犯罪控制',
    t: 'Hong Kong Financial Operations, Reconciliation and Financial Crime Controls',
    sub: 'Triage operational breaks and screening alerts with an auditable record of evidence, ownership and decisions.',
    kw: [
      ['reconciliation break', '來源相符口徑下仍未對上的差異'],
      ['maker-checker control', '經辦與覆核由不同人執行的控制'],
      ['transaction monitoring', '按客戶及交易背景識別需調查的活動'],
      ['screening alert', '名單篩查提示，待按內部流程核實'],
      ['false positive', '觸發提示後經核證的非匹配結果'],
      ['exception ageing', '按差異未解決天數追蹤及升級'],
      ['audit trail', '記錄資料、經辦人、時間、覆核人與決定的可追溯紀錄']
    ],
    sec: [
      ['Design a reconciliation that can be re-performed', 'Compare orders, confirmations, settlement messages, custody records, bank statements and the ledger on a common date, currency and amount basis. Choose a stable transaction identifier and handle one-to-many matches explicitly. Start with opening balance plus movement equals closing balance, then investigate breaks such as duplicates, timing differences or missing fees. Retain the independent evidence and record ownership, materiality and the age of outstanding items. A matching aggregate can conceal offsetting breaks, which is why row-level matching matters.'],
      ['Keep settlement exceptions and screening evidence distinct', 'A cash break concerns a discrepancy in the flow of funds or records. Screening concerns potential matches against relevant lists. Monitoring evaluates activity against the customer and transaction context. An alert initiates review and does not establish misconduct. Consider relevant identity evidence in the approved case system, record exactly what is confirmed or remains unresolved, and escalate ambiguous or material findings to the authorised team. Share sensitive case information only through approved channels and with authorised colleagues.'],
      ['Document the decision and test the control', 'Separate the person raising or adjusting a transaction from the person approving it. Record reference IDs, timestamps, source exports, amounts, evidence, rationale, reviewer and follow-up date. Confirm the responsible desk before communicating loss estimates or repair times. A quality review can select a closed case and recreate both the reconciliation and any screening decision. Measure coverage, repeated exceptions and time to resolution alongside the number of alerts, because a low alert count alone cannot demonstrate that the control works.']
    ],
    case: {
      title: '兩個回報訊息、一次扣帳和未結案的篩查提示',
      setup: "The Hong Kong operations team at a fictional investment intermediary identifies two similarly sized payment issues. For instruction PX-12, the internal system received two acknowledgements carrying the same unique message ID. The external bank statement shows one debit of HK$420,000. The customer ledger has two debits at that amount. The originals are attached to the exception file. The case owner must distinguish a confirmed duplicate booking from evidence of a second external payment.\n\nA separate instruction, PX-18, is still pending. It has a name screening alert and one identity field needed for review has not been verified. There is no external debit on the bank statement. The firm’s training policy requires unresolved screening matches to go to an authorised review queue. The analyst must write a status update for the two owners and record what would support closure without disclosing customer details in a general message.",
      vocabulary: [
        ['an internal duplicate booking', '同一實際交易被內部帳簿重複記帳。'],
        ['the screening disposition is pending', '篩查結果及處理決定仍待覆核。'],
        ['close out the exception with evidence', '以可獨立核證的證據及覆核完成差異結案。']
      ],
      questions: [
        ['What does the evidence support for PX-12?', ['The internal ledger is overstated by HK$420,000 against the external debit, and the duplicate requires authorised correction.', 'The bank paid twice because the ledger contains two entries.', 'The external bank statement can be replaced with its acknowledgement count.'], 0, '有同一訊息 ID、帳簿兩宗 HK$420,000 及銀行一宗扣帳，支持內部重複入帳；應保留原始證據並由獲授權人士覆核調整。'],
        ['How should the unresolved alert be handled?', ['Close it because there is no cash debit yet.', 'Keep it pending under the stated training policy and escalate to the authorised queue with the missing evidence recorded.', 'Notify all customer-facing staff of the person’s identity to seek views.'], 1, '未扣帳只表示交收狀態，並不能解決身分匹配。須在受控系統記錄待確認資料、交負責團隊，避免向非獲授權人員披露。']
      ],
      task: '向營運和合規負責人寫簡短英文交接，分開交代兩宗狀況、證據及下一個動作。',
      model: 'PX-12 shows one bank debit and two internal postings for the same message ID, leaving a HK$420,000 ledger overstatement. Operations should arrange an independently checked correction and re-run the reconciliation. PX-18 remains pending with an unresolved screening alert. I have routed the case to the authorised queue and recorded the missing verification in the restricted file.'
    },
    lab: {
      title: 'Reconcile four payments and build an exception log',
      scenario: 'Amounts are HK$m and debits are shown as positive. The figures share the same cut-off. The training firm requires an independent checker for ledger corrections and uses an authorised queue for unresolved screening alerts.',
      columns: ['Payment', 'Ledger debits', 'Bank debits', 'Evidence on file'],
      rows: [['A01', '1.20', '1.20', 'Verified identity evidence supports a non-match. Checker sign-off pending.'], ['B02', '1.60', '0.80', 'Two internal entries share one unique message ID. The statement has one debit.'], ['C03', '0.50', '0.00', 'Instruction pending. Screening evidence incomplete.'], ['D04', '0.70', '0.60', 'Fee explanation suggested. Independent confirmation missing.']],
      tasks: ['Compute the ledger-minus-bank control total. Reconcile the difference by ID and classify each component.', 'Assign next action and evidence required for each item, keeping cash matching separate from screening disposition.'],
      solution: ['Ledger total = 1.20 + 1.60 + 0.50 + 0.70 = HK$4.00m. Bank total = 1.20 + 0.80 + 0 + 0.60 = HK$2.60m. The HK$1.40m gap comprises HK$0.80m duplicate booking, HK$0.50m pending cash timing and HK$0.10m unconfirmed fee or other break. A01 cash matches.', 'A01 needs checker sign-off of the supported screening disposition in the case system. B02 needs an independently approved ledger correction and a fresh reconciliation. C03 needs two separate actions: track pending payment and escalate unresolved screening to the authorised reviewer. D04 stays an open break until fee and settlement documentation verifies the difference or someone identifies a different cause.'],
      deliverable: 'Write an English exception update giving the control total, the largest confirmed cause and the owners of the two unresolved items.',
      model: 'The ledger exceeds settled bank debits by HK$1.40m. A documented repeat posting explains HK$0.80m, pending independent correction. Payment Operations will track C03 and obtain independent evidence for D04. Compliance will review C03’s unresolved alert in the restricted workflow.'
    }
  }
];
