const BOOK_EXPANSION_INSTITUTIONS = [
  {
    id: 'c49', part: 8, lv: 3,
    t: 'Bank Treasury, Asset–Liability Management and Liquidity',
    zh: '銀行司庫、資產負債管理與流動性',
    sub: 'Read the same rate shock through earnings, economic value and the cash ladder.',
    kw: [
      ['net interest income (NII)', '淨利息收入'],
      ['economic value of equity (EVE)', '股權經濟價值'],
      ['repricing gap', '利率重定價缺口'],
      ['deposit beta', '存款利率傳導率'],
      ['unencumbered collateral', '未被抵押或受限的抵押品'],
      ['contingency funding plan', '應急融資計劃']
    ],
    sec: [
      ['Separate earnings, value and cash', 'Net interest income is interest income minus interest expense over a stated period. An NII sensitivity compares two scenarios over the same horizon, often incorporating how balances actually reprice, run off or renew. EVE compares the change in the present value of banking-book assets, liabilities and relevant off-balance-sheet cash flows. Long fixed-rate assets can lose value when rates rise even as immediate loan repricing improves near-term NII. Neither measure tells treasury how much cash is available before the next payment deadline. Maintain a third view that tracks cash by currency, legal entity and settlement time.'],
      ['Build a repricing and deposit model', 'Map each loan, security, deposit and hedge by next reset and final maturity. Pay attention to caps, floors, prepayments and reference-rate differences. A non-maturity deposit needs assumptions about runoff, rate pass-through and migration to higher-cost term deposits. An estimated deposit beta of 0.4 means a 100 bp reference-rate move is modelled as a 40 bp move in the rate paid. When the composition of deposits changes, a beta estimated from an old mix can be misleading. Give the asset–liability committee a base model, an adverse alternative and the observed data that would trigger recalibration.'],
      ['Turn the cash ladder into decisions', 'Start from settled cash. Enter expected payments and receipts by time and currency. Show uncommitted funding, encumbered assets and conditional receipts separately. For each unencumbered security, record its haircut, eligible counterparties, legal ownership and earliest monetisation time. Subtract concentrated depositor withdrawals, maturing funding and stress margin calls in the relevant buckets. Report the first negative cumulative gap alongside next actions and owners. Reconcile the ladder against statements and settlement queues so that cash pledged to one counterparty is not counted again in another facility.']
    ],
    case: {
      title: '盈利改善，但下午付款仍然缺現金',
      setup: 'A fictional bank treasury submits an earnings estimate after a 100 bp parallel rate increase. Over the next twelve months its HK$400 million book of floating-rate loans passes through 80% of the move for the full year. The bank pays a 40% deposit beta on HK$500 million of balances for the full year. Wholesale funding of HK$120 million reprices by the full 100 bp after six months. The forecast assumes that balances stay in place. A separate full-life valuation model produces an adverse EVE change of HK$7 million. The committee also has a same-day Hong Kong dollar cash ladder. Free cash is HK$42 million and confirmed outgoing flows are HK$57 million before 3 p.m. The treasury team expects to raise another HK$20 million from repo, but the securities deliver into the account only at 4 p.m. There is no confirmed intraday line. The desk needs to decide what to report before the payment cut-off.',
      vocabulary: [
        ['earnings sensitivity', '在指定期間比較情境對盈利的影響，報告時應附上期間與變動假設。'],
        ['the first negative liquidity bucket', '首個累計流動性為負的時段，應列出金額、幣種與付款截止時間。'],
        ['to monetise eligible collateral', '將合資格抵押品變現，須考慮折扣、交付和資金實際到帳時間。']
      ],
      questions: [
        ['What is the change in twelve-month NII under the stated assumptions?', ['A gain of HK$0.6m.', 'A gain of HK$1.2m.', 'A loss of HK$7m.'], 0, '貸款利息增加 400 × 0.8% = HK$3.2m，存款利息增加 500 × 0.4% = HK$2m，批發融資增加 120 × 1% × 0.5 = HK$0.6m。淨增 HK$0.6m。'],
        ['What is the funding gap at the 3 p.m. cut-off?', ['Zero because the bank expects HK$20m from repo.', 'HK$15m short until the desk confirms earlier funding.', 'HK$7m short because that is the EVE loss.'], 1, '57 − 42 = HK$15m，4 p.m. 才到帳的款項不能用於 3 p.m. 的付款。EVE 變動也不等於現金。']
      ],
      task: '用英文向資產負債管理委員會匯報盈利、經濟價值及付款缺口，指明最先需要確認的資金來源。',
      model: 'The rate shock adds HK$0.6 million to projected twelve-month NII but reduces EVE by HK$7 million. Our immediate problem is a HK$15 million cash shortfall before the 3 p.m. cut-off. The expected repo proceeds arrive too late. Treasury will confirm an executable bridge or earlier collateral delivery, with operations tracking the cash credit before release.'
    },
    lab: {
      title: 'Rebuild three treasury measures from the same shock',
      scenario: 'A teaching balance sheet faces a +100 bp parallel shock. Amounts are HK$ millions. All income items use simple annual accrual. The cash view includes only amounts executable by the cut-off.',
      columns: ['View', 'Position or flow', 'HK$m', 'Timing or sensitivity'],
      rows: [
        ['12m income', 'Floating assets', '180', 'Immediate full passthrough'],
        ['12m income', 'Deposits', '160', 'Immediate, beta 0.4'],
        ['12m income', 'Wholesale funding', '70', 'Full move after 3 months'],
        ['Value', 'Asset present value', '250', 'Modified duration 4.0'],
        ['Value', 'Liability present value', '220', 'Modified duration 2.3'],
        ['Cash', 'Free cash', '20', 'Already available'],
        ['Cash', 'Eligible collateral', '35', 'Executable repo, haircut 20%'],
        ['Cash', 'Payments through cut-off', '52', 'Confirmed']
      ],
      tasks: [
        'Calculate the year-one NII change and show the fraction of the year used for wholesale funding.',
        'Estimate the change in EVE using −modified duration × present value × change in yield for each side.',
        'Calculate the cash gap after the repo and name one control that prevents counting conditional cash.'
      ],
      solution: [
        'ΔNII = 180 × 0.01 − 160 × 0.004 − 70 × 0.01 × 9/12 = 1.800 − 0.640 − 0.525 = +HK$0.635m. The result assumes the full balance remains outstanding.',
        'ΔPV assets = −4.0 × 250 × 0.01 = −10.00. ΔPV liabilities = −2.3 × 220 × 0.01 = −5.06. ΔEVE = −10.00 − (−5.06) = −HK$4.94m. The duration approximation omits convexity and changes in cash-flow behaviour.',
        'Maximum cash from repo = 35 × (1 − 0.20) = 28. Net cash = 20 + 28 − 52 = −HK$4m. Verify the repo value date, bank account credit and available collateral with operations before relying on the HK$28m.'
      ],
      deliverable: 'Write a three-line committee update reporting each result, its time horizon and the immediate cash action.',
      model: 'Year-one NII improves by HK$0.635m, while the duration estimate shows HK$4.94m of EVE loss. Confirmed cash and executable repo cover HK$48m of HK$52m due. Secure HK$4m of funded capacity before the cut-off and check actual repo credit.'
    }
  },
  {
    id: 'c50', part: 8, lv: 3,
    t: 'Credit Underwriting, Pricing and Expected Credit Loss',
    zh: '信貸審批、貸款定價與預期信貸虧損',
    sub: 'Test repayment capacity, price the exposure and separate approval from accounting.',
    kw: [
      ['debt service coverage ratio (DSCR)', '償債覆蓋比率'],
      ['probability of default (PD)', '違約概率'],
      ['loss given default (LGD)', '違約損失率'],
      ['exposure at default (EAD)', '違約風險承擔'],
      ['expected credit loss (ECL)', '預期信貸虧損'],
      ['covenant headroom', '契約指標的緩衝空間']
    ],
    sec: [
      ['Underwrite repayment before collateral', 'Identify the legal borrower, guarantors and the cash flows available for debt service. Build a bridge from reported earnings to cash available after taxes, operating needs and maintenance capital expenditure. Use consistent periods and obligations in the debt service coverage ratio. For example, divide recurring cash available for debt service by scheduled principal and cash interest over the next twelve months. Run downside sensitivities for customer loss, margin compression, FX and refinancing. Verify covenant definitions and test dates in the draft agreement. A strong collateral value may reduce loss after default while leaving the borrower unable to meet this month’s payment.'],
      ['Estimate loss on the drawn and undrawn book', 'A transparent one-period approximation multiplies probability of default, loss given default and exposure at default. For a revolving facility, expected exposure can include an estimate of drawings before default. LGD should reflect recoveries after costs and the time needed to realise collateral. A fuller model uses expected cash shortfalls, probability-weighted scenarios, forward-looking information and appropriate discounting. For instruments under the general IFRS 9 impairment approach, 12-month ECL covers lifetime losses caused by defaults possible in the next twelve months. Lifetime ECL covers defaults possible across the relevant life; assess increases in credit risk using evidence and the applicable policy.'],
      ['Write an approval that can be monitored', 'Price against a funding curve plus credit risk, operating costs, required capital return and contractual optionality. Carefully define whether a quoted spread applies to drawn balances or committed capacity. A pricing hurdle and the accounting allowance have different purposes and can use different assumptions. Record the source and date of every material input. If the downside case breaches the proposed covenant, change transaction structure or reject the requested terms. Assign an owner and date for the next financial review; define information and escalation triggers that the servicing team can actually measure.']
    ],
    case: {
      title: '報價達標，還款壓力仍然存在',
      setup: 'A fictional logistics group requests a HK$30 million term loan. Its next-year forecast shows HK$15 million of operating cash before maintenance capital expenditure and tax. The analyst deducts HK$3 million of maintenance capex and HK$2 million of tax. Scheduled interest and principal total HK$8 million in the same period. The draft minimum cash DSCR is 1.20 times. In a downside scenario, one contract is not renewed and operating cash falls by HK$2 million, with other inputs unchanged. The treasury pricing worksheet shows that the proposed interest rate clears a modelled funding and return hurdle under its base assumptions. The borrower has also offered a warehouse. The registered valuation is two years old, there may be a prior lien, and management has not provided an up-to-date title search. The credit committee asks whether the base ratio and the indicative collateral value are sufficient to approve the facility as requested.',
      vocabulary: [
        ['cash available for debt service', '可用於償債的現金，須列明稅款、維持性資本開支等調整。'],
        ['a prior lien', '較早順位的抵押權，會影響貸款人的預計回收金額。'],
        ['to clear the pricing hurdle', '達到定價門檻；表示模型回報達標，不能單憑這點判斷可否放貸。']
      ],
      questions: [
        ['What happens to the ratio in base and downside?', ['It falls from 1.88× to 1.63×, staying above the covenant.', 'It falls from 1.25× to 1.00×, below the proposed minimum.', 'It falls from 1.25× to 1.20×, precisely at the minimum.'], 1, '基準現金為 15 − 3 − 2 = HK$10m，除以 8 得 1.25×。壓力情境現金降至 HK$8m，得 1.00×。'],
        ['What evidence would support a conditional approval?', ['A current title and valuation check, verified downside cash flows, and a structure that improves coverage.', 'Only the pricing sheet because it already includes credit risk.', 'Only a higher interest rate, because a larger spread improves the borrower’s DSCR.'], 0, '應驗證抵押順位、估值和現金流，再考慮較低貸款額、不同還款曲線或其他可查證的還款來源。提高利率會增加償債額。']
      ],
      task: '用英文寫信貸委員會建議。列明兩個 DSCR、放款條件及需要的抵押證據。',
      model: 'Base cash DSCR is 1.25 times against a proposed 1.20 times minimum. It falls to 1.00 times in the lost-contract scenario, so I would not approve the current repayment schedule. Verify the contract cash flows, obtain a current valuation and confirm lien priority. Bring back a smaller or restructured facility with downside headroom.'
    },
    lab: {
      title: 'Separate a loss estimate from a pricing decision',
      scenario: 'A HK$25m revolver is drawn to HK$20m. Use the supplied scenario assumptions for a simplified one-year model and ignore discounting. Each scenario models the share of undrawn commitment likely to be used before default.',
      columns: ['Scenario', 'Weight and PD', 'LGD', 'Undrawn conversion'],
      rows: [
        ['Base', '70% weight, 2% PD', '40%', '50%'],
        ['Downside', '30% weight, 6% PD', '55%', '80%']
      ],
      tasks: [
        'Calculate EAD and unweighted expected loss for each scenario, then calculate the weighted one-year loss.',
        'For a rough spread check, add 110 bps funding, 50 bps operating and 125 bps capital-return charges to the weighted loss rate on HK$20m drawn. Does a 420 bps offer clear the hurdle?',
        'Name the missing input that prevents using this worksheet as a lifetime ECL or a final risk-adjusted price.'
      ],
      solution: [
        'Undrawn = 25 − 20 = HK$5m. Base EAD = 20 + 5 × 50% = HK$22.5m and unweighted loss = 22.5 × 2% × 40% = HK$0.180m. Downside EAD = HK$24m and loss = 24 × 6% × 55% = HK$0.792m. Weighted loss = 0.70 × 0.180 + 0.30 × 0.792 = HK$0.3636m.',
        'HK$0.3636m / HK$20m = 1.818%, or 181.8 bps. Add 110 + 50 + 125 to get 466.8 bps on the stated simplified basis. The 420 bps offer falls short by 46.8 bps. This check assumes the charges are incremental and all expressed on the drawn-balance denominator.',
        'A lifetime accounting estimate needs a term structure of possible defaults and discounted recoveries. A final price should also use expected utilisation and fees over time, the actual funding curve and a consistent capital and return methodology.'
      ],
      deliverable: 'Write a credit note giving the weighted loss, the spread shortfall and a condition for reopening the quote.',
      model: 'Weighted one-year loss is HK$363,600 under the supplied scenarios. On the drawn balance, the spread hurdle is about 467 bps, 47 bps above the offer. Reopen the quote once facility terms, usage and fees are verified. This estimate does not establish a lifetime accounting allowance.'
    }
  },
  {
    id: 'c51', part: 8, lv: 3,
    t: 'Insurance Underwriting, Reserving and Reinsurance',
    zh: '保險承保、準備金與再保險',
    sub: 'Follow premium, ultimate claims, treaty recoveries and cash collections.',
    kw: [
      ['earned premium', '已賺保費'],
      ['ultimate claims', '最終賠款'],
      ['incurred but not reported (IBNR)', '已發生但未報案賠款'],
      ['combined ratio', '綜合成本率'],
      ['attachment point', '再保起賠點'],
      ['reinsurance recoverable', '應收再保險款']
    ],
    sec: [
      ['Translate underwriting into earned results', 'Premium charged before cover starts becomes earned as the insurer provides protection. For a simplified non-life portfolio, divide incurred claims and underwriting expenses by earned premium to calculate a combined ratio. Always state the accounting basis, expense definition and whether results are gross or net of reinsurance. A ratio below 100% on that basis implies a positive underwriting result before investment income and other items. For life and long-duration contracts, future premiums, expenses, lapse behaviour, guarantees and discount assumptions matter; a short-period non-life ratio does not describe their economics adequately.'],
      ['Read a claim triangle against operational evidence', 'In a development triangle, rows represent accident periods and columns show claim amounts at comparable ages. Calculate age-to-age cumulative factors only where both observations exist and use a selected tail factor when late development matters. A change in claims reporting, settlement inflation or policy mix can break a previously stable pattern. Keep paid claims, case estimates and IBNR distinct. In a review pack bridge ultimate claims from the last valuation, explain movement in assumption-sensitive lines and show how alternative factors or large losses change the result.'],
      ['Apply treaty wording to gross losses and cash', 'Quota-share reinsurance cedes a stated proportion of covered losses and premium, subject to the agreement. An excess-of-loss layer responds to covered losses above an attachment point up to its limit. Verify risk versus occurrence wording, aggregation, exclusions, reinstatements and annual limits before calculating a recovery. Maintain separate columns for gross claims, ceded estimates, billed recoveries and cash collected. The cedant generally still pays the insured under the primary policy and can face a timing gap if the reinsurer pays later. Track disputes, security and reinsurer concentration as distinct from the underlying insured peril.']
    ],
    case: {
      title: '應收再保款不能用來支付今天的賠款',
      setup: 'A fictional property insurer faces a storm with HK$44 million of covered claims. The treaty provides a HK$25 million occurrence layer in excess of HK$12 million, subject to its wording. Assume a single accepted occurrence, no exclusion and no other event affecting that layer. The insurer must pay HK$18 million this week, followed by HK$26 million in later months. The cedant expects the reinsurer to reimburse the covered layer after document review in six weeks. It has HK$14 million of unrestricted cash available for the week’s claims after allowing for commitments to other policyholders. An analyst subtracts the expected final recoverable from this week’s payment, arguing that no cash bridge is needed. The claims manager has confirmation of the treaty terms but has not received confirmation of expedited payment. The senior underwriter wants a two-figure briefing showing both retained event exposure and the earliest liquidity shortfall.',
      vocabulary: [
        ['a layer in excess of', '超過某個起賠點的保障層，先扣起賠點，再受層限額限制。'],
        ['a retained event loss', '保險人承擔的事件淨損失，須按適用再保條款計算。'],
        ['a recovery pending documentation', '待文件核查的再保回收，預計可收不等於已收。']
      ],
      questions: [
        ['What are the expected treaty recovery and retained claims?', ['HK$25m recovery and HK$19m retained.', 'HK$32m recovery and HK$12m retained.', 'HK$44m recovery and no retention.'], 0, '44 − 12 = HK$32m 超越起賠點，但層限額 HK$25m，所以回收 25，保留 44 − 25 = HK$19m。'],
        ['What should the liquidity report show for this week?', ['No shortfall because retained claims are assessed on a net basis.', 'HK$4m short unless funds arrive before this week’s payment.', 'HK$11m surplus after netting the whole treaty recovery against this week’s claims.'], 1, '本周付款 18 減可用現金 14，缺口 HK$4m。預計六周後到帳的再保款不能填補現時缺口。']
      ],
      task: '用英文向財務及理賠主管報告總賠款、預計回收、淨損失與本周資金安排。',
      model: 'The event generates HK$44m of gross claims and an expected HK$25m treaty recovery, leaving HK$19m retained. This week’s HK$18m payment still exceeds available cash by HK$4m. Confirm a funding bridge and the reinsurance presentation timetable. Record the recoverable and the actual cash receipt separately.'
    },
    lab: {
      title: 'Project claims and reconcile gross and net underwriting',
      scenario: 'An insurer has accumulated paid claims by accident year. All figures are HK$ millions. Select the ratio from Year A for 12→24 months and use a supplied 24-to-ultimate factor of 1.10. For this exercise, Year B earned premium is HK$18m and expenses are HK$4m. One covered Year B event has an ultimate loss of HK$9m already included in the Year B projection. A per-event treaty provides HK$5m in excess of HK$3m, with HK$2m of ceded earned premium. Ignore other reinsurance terms and commissions.',
      columns: ['Accident year', 'Paid at 12m', 'Paid at 24m'],
      rows: [
        ['Year A', '8', '12'],
        ['Year B', '10', '—']
      ],
      tasks: [
        'Project Year B ultimate claims and the unpaid amount on the paid basis.',
        'Calculate recovery, net earned premium, gross combined ratio and net combined ratio on the exercise assumptions.',
        'Identify one reason to adjust the selected development factor and one report that distinguishes cash from recovery estimates.'
      ],
      solution: [
        '12→24 factor = 12 / 8 = 1.50. Year B ultimate = 10 × 1.50 × 1.10 = HK$16.5m. Unpaid estimate = 16.5 − 10 = HK$6.5m, which can include case reserves and IBNR. This estimate does not allocate them.',
        'Recovery = min(5, max(9 − 3, 0)) = HK$5m. Net ultimate claims = 16.5 − 5 = 11.5. Net earned premium = 18 − 2 = 16. Gross combined ratio = (16.5 + 4) / 18 = 113.89%. Net combined ratio = (11.5 + 4) / 16 = 96.88%. The exercise assumes unchanged expenses and abstracts from commissions and collection timing.',
        'A major change in claim settlement speed or inflation can invalidate a factor selected from a single year. A reinsurance ageing report should separate estimated recoverables from bills issued, disputed balances and amounts collected.'
      ],
      deliverable: 'Write an underwriting update that reports both ratios and explains why cash still needs a separate view.',
      model: 'Projected Year B claims are HK$16.5m, with HK$6.5m unpaid. The assumed treaty reduces the combined ratio from 113.89% gross to 96.88% net on the stated basis. Verify development against a longer history and confirm amounts collected before treating recoverables as available cash.'
    }
  },
  {
    id: 'c52', part: 8, lv: 3,
    t: 'Pension Funding and Liability-Driven Investing',
    zh: '退休金資金狀況與負債驅動投資',
    sub: 'Measure funded status and interest-rate exposure alongside collateral survival.',
    kw: [
      ['defined benefit (DB) plan', '界定福利計劃'],
      ['defined contribution (DC) plan', '界定供款計劃'],
      ['funded ratio', '資金充足比率'],
      ['liability-driven investing (LDI)', '負債驅動投資'],
      ['hedge ratio', '對沖比率'],
      ['variation margin', '變動保證金']
    ],
    sec: [
      ['Start from promised benefits and a consistent valuation', 'A defined benefit plan promises benefits under a formula. Assumptions about retirement, longevity, wage or pension indexation, and discounting affect the value of the payments. Defined contribution members accumulate individual pots whose value depends on contributions and investment performance. For a DB funded ratio use asset value divided by the present value of liabilities on a named basis and date. If the accounting, funding and insurer buyout bases differ, label them clearly and reconcile the sources of movement rather than comparing the headline ratios without context.'],
      ['Size the rate hedge from signed sensitivity', 'Cash-flow matching allocates assets that pay when benefits are due. A duration-based LDI hedge targets sensitivities when exact cash-flow matching is impractical. Use asset and liability DV01 on the same discount convention and currency, and state whether DV01 means the value gain when yields fall by one basis point or the change under an upward shock. Nominal rates and inflation sensitivities require separate estimates where benefits are linked to inflation. Check key tenors, inflation bases and convexity because a single overall DV01 can conceal offsetting mismatches.'],
      ['Make collateral liquidity part of the mandate', 'Receive-fixed swaps can supply duration with less initial cash than buying an equivalent bond portfolio. Rising rates can reduce the value of those swaps and trigger variation margin even if the funded ratio improves as liabilities fall. Use a same-day and multi-day collateral ladder with eligible securities, time to settle and conservative haircuts. Define who approves sales, who can move collateral and when liquidity will be restored. Test operational readiness by carrying a stress call from the manager’s notice through the custodian’s actual transfer process.']
    ],
    case: {
      title: '資金比率改善，當天保證金仍未足夠',
      setup: 'A fictional defined benefit plan starts with assets of HK$480 million and liabilities valued at HK$500 million. Using absolute sensitivities for a rise in yields, the assets fall by HK$0.22 million per basis point, including an overlay of receive-fixed interest-rate swaps. The liabilities fall by HK$0.40 million per basis point. The risk team uses a simple linear approximation for a +50 bp shock. Separately, the counterparty has issued an HK$8 million same-day variation margin call on the swaps, in cash only. The plan holds HK$5 million of cash that can be transferred today and a large position in a fund that settles redemptions two days later. No other collateral source has been confirmed. The investment report owner wants the funded position and the funding issue shown in separate lines. The day’s mark-to-market asset estimate already includes the swap loss. The cash margin transfer should not be treated as a second investment loss.',
      vocabulary: [
        ['a duration hedge', '對沖利率敏感度的持倉。列明現金流年期和所用利率假設。'],
        ['an improved funding ratio', '資金充足比率上升。即使資產跌，負債跌得更多也可出現。'],
        ['cash-only collateral', '只接受現金的抵押要求；可出售資產仍要考慮結算時間。']
      ],
      questions: [
        ['What happens to the funded ratio under the linear shock?', ['It falls from 96.0% to 93.8%.', 'It rises from 96.0% to about 97.7%.', 'It stays at 96.0% because both sides lose value.'], 1, '資產降至 480 − 0.22 × 50 = HK$469m。負債降至 500 − 0.40 × 50 = HK$480m。比率由 96.0% 升至約 97.7%。'],
        ['What is the immediate action?', ['Cover a HK$3m same-day margin gap and verify bridge funding before the deadline.', 'Wait two days because the funded ratio improved.', 'Deduct HK$8m from asset value again, then decide only from the funded ratio.'], 0, '現金 HK$5m，當日要交 HK$8m，須在截止前補 HK$3m。衍生工具市值損失已入資產估值；不要因保證金轉移重複扣減。']
      ],
      task: '給受託人寫英文短報，解釋為何資金充足比率上升與當日現金缺口可以同時出現，並交代下一步。',
      model: 'The estimated funded ratio rises from 96.0% to 97.7% because liability value falls faster than asset value. Meanwhile, the HK$8m cash margin call exceeds transferable cash by HK$3m. Confirm a same-day bridge before the deadline and test a future collateral buffer against actual settlement times.'
    },
    lab: {
      title: 'Test a liability hedge and the collateral waterfall',
      scenario: 'Use a first-order +75 bp shock. The physical assets are worth HK$610m before the shock. The swap overlay starts at zero market value. The asset and liability figures under the shock are measured before moving collateral.',
      columns: ['Item', 'Value or cash amount', 'Rate sensitivity or timing'],
      rows: [
        ['Physical portfolio', 'HK$610m', 'HK$0.26m DV01'],
        ['Receive-fixed overlay', 'HK$0m initial mark', 'HK$0.16m DV01'],
        ['Liabilities', 'HK$640m', 'HK$0.60m DV01'],
        ['Free transferable cash', 'HK$8m', 'Today'],
        ['Monetisable bonds', 'HK$9m market value', 'Tomorrow, with 10% haircut'],
        ['Cash variation margin', 'HK$12m', 'Today at noon']
      ],
      tasks: [
        'Calculate total asset DV01, the rate hedge ratio and the incremental DV01 needed to reach an 80% hedge.',
        'Calculate the funded ratio before and after the shock. State what went into the change in asset value.',
        'Calculate today’s collateral gap. Would the cash plus repo proceeds be sufficient if the repo could be brought forward?'
      ],
      solution: [
        'Total asset DV01 = 0.26 + 0.16 = HK$0.42m per bp. Hedge ratio = 0.42 / 0.60 = 70%. The 80% target equals 0.48m per bp, requiring another HK$0.06m per bp of matching sensitivity.',
        'Starting ratio = 610 / 640 = 95.31%. Assets including the overlay lose 75 × 0.42 = HK$31.5m, leaving HK$578.5m. Liabilities fall by 0.60 × 75 = HK$45m to HK$595m. The new ratio is 578.5 / 595 = 97.23%. This linear estimate holds all other assumptions constant.',
        'Today’s cash gap = 12 − 8 = HK$4m. The repo could raise 9 × 90% = HK$8.1m, enough if credited before noon. Tomorrow’s proceeds are outside the deadline under current terms.'
      ],
      deliverable: 'Write a trustee note that recommends an order for addressing the margin gap and the hedge-policy gap.',
      model: 'The estimated funded ratio rises to 97.23%, but a HK$4m same-day margin shortfall needs action before noon. Confirm earlier repo or committed funding first. Review the extra HK$0.06m per bp of targeted duration only after checking how additional margin would affect liquidity.'
    }
  },
  {
    id: 'c53', part: 8, lv: 3,
    t: 'Working Capital, Documentary Trade and Receivables Control',
    zh: '營運資金、跟單信用證與應收帳控制',
    sub: 'Reconcile invoice data, payment conditions and the lender’s borrowing base.',
    kw: [
      ['cash conversion cycle', '現金轉換週期'],
      ['documentary credit', '跟單信用證'],
      ['documentary discrepancy', '單據不符點'],
      ['borrowing base', '借款基礎額'],
      ['advance rate', '融資預付成數'],
      ['receivables dilution', '退貨、折扣或抵銷造成的應收帳減損']
    ],
    sec: [
      ['Map cash to the order-to-collection cycle', 'The cash conversion cycle is commonly approximated by inventory days plus receivables days minus payables days. Use comparable average balances, a consistent day count and matching denominators. Credit sales are the natural denominator for receivables days, while inventory days typically uses cost of sales. Seasonal businesses and periods with large prepayments can make average ratios misleading. Inspect customer-level ageing and reconcile receipts to invoice and credit-note records to identify the real cash bottleneck. A timing improvement is meaningful only if it does not cause offsetting discounts, supply disruption or higher return rates.'],
      ['Choose a structure and check what triggers payment', 'Under an open-account sale the seller relies on the buyer’s agreed payment obligation. Receivables discounting can advance cash on eligible invoices; recourse or non-recourse terms determine which risks remain with the seller. Under a documentary credit, a bank examines stipulated documents against the applicable terms and rules. A deal subject to UCP 600 relies on documentary compliance for the bank undertaking; quality of the underlying goods is a separate commercial issue. Check the credit, amendments, shipping date, expiry, presentation location, required documents and discrepancy resolution. Each payment arrangement has a different combination of document, buyer, bank and country risk.'],
      ['Maintain a disciplined collateral ledger', 'A working borrowing base starts from invoice-level data and excludes receivables that fail tests such as age, dispute or related-party status. Apply concentration limits and relevant reserves in the order stated by the facility. Separately check assignments, payment instructions and double-financing risk. Match invoices to orders, shipment events and cash received; obtain independent validation if a customer requests changed payment instructions. Calculate availability as the applicable advance against eligible balances, subject to the maximum commitment and after subtracting funded drawings. Report covenant breaches and unresolved evidence in the lending file.']
    ],
    case: {
      title: '帳面應收帳足夠，借款可用額仍不足',
      setup: 'A Hong Kong trading company asks to draw HK$4 million from a fictional receivables facility. Its ledger displays HK$22 million, of which HK$3 million is outside the ageing limit, HK$2 million is disputed and HK$1 million is owed by an affiliate. These categories do not overlap. The lender then excludes HK$1 million of excess single-buyer exposure. The facility advances 80% of the remaining eligible invoices, subject to a HK$15 million commitment. HK$9.5 million is already drawn and there are no other blocks. Separately, the sales team assumes a new export will produce a same-day cash receipt under a documentary credit subject to UCP 600. The credit requires shipment no later than 16 April. The transport document for the shipment shows 18 April and there is no confirmed amendment or accepted resolution. The credit officer needs an available amount and a decision about relying on the expected export cash.',
      vocabulary: [
        ['over-age receivables', '超出融資合約所列期限的應收帳，要根據指定起算日核對。'],
        ['excess single-buyer exposure', '超過單一買家集中上限的應收金額。上限基準取決於融資文件。'],
        ['an unresolved late-shipment discrepancy', '仍未處理的遲付運單據不符點，不能預先視為已獲收款保證。']
      ],
      questions: [
        ['How much can be drawn under the stated borrowing base?', ['HK$4.0m, because the commitment is HK$15m.', 'HK$2.5m, leaving HK$1.5m of the request unfunded.', 'HK$3.3m, after excluding age, dispute and affiliate balances only.'], 1, '合資格應收 = 22 − 3 − 2 − 1 − 1 = HK$15m。80% 預付等於 HK$12m，低於承諾額。扣除已用 9.5，餘額 HK$2.5m。'],
        ['Can the expected documentary credit cash close the gap today?', ['Yes, because goods have already shipped.', 'Yes, if the beneficiary alone accepts the discrepancy.', 'No, on these facts the discrepancy remains unresolved and receipt timing is unconfirmed.'], 2, '單據載明的付運日期超出信用證期限。應向貿易融資團隊核實正式修訂或銀行處理結果和預計到帳日。']
      ],
      task: '寫一段英文回覆信貸主管，交代已核定可用額、尚缺金額，以及信用證款項入帳前需要的證據。',
      model: 'Eligible invoices support HK$12m of borrowing, leaving HK$2.5m available after existing drawings. The HK$4m request is short by HK$1.5m. The export receipt cannot yet fill that gap because the shipment document is late under the credit. Confirm a formal resolution and a value date before including the proceeds.'
    },
    lab: {
      title: 'Reconcile eligibility to customer ageing and commitment',
      scenario: 'Apply these illustrative terms in order. Exclude over-age and disputed balances. Next exclude any one buyer’s balance above 40% of the combined eligible balance before concentration limits. Advance 75% against the resulting base, capped at HK$14m. Drawings total HK$9m. Columns show HK$ millions.',
      columns: ['Buyer', 'Gross invoices', 'Over age', 'Disputed'],
      rows: [
        ['A', '12', '1', '0'],
        ['B', '8', '0', '2'],
        ['C', '7', '1', '1']
      ],
      tasks: [
        'Calculate the base before limits and the concentration cap in HK$m.',
        'Calculate advance capacity and availability. Can the company draw another HK$6m?',
        'Recalculate availability if the HK$2m dispute for Buyer B is formally resolved and the invoice remains otherwise eligible.'
      ],
      solution: [
        'Before limits, A = 11, B = 6 and C = 5, for HK$22m total. The single-buyer cap is 40% × 22 = HK$8.8m. Only A exceeds the cap, by HK$2.2m.',
        'Final eligible = 22 − 2.2 = HK$19.8m. The advance formula yields 19.8 × 75% = HK$14.85m, capped at HK$14m. Availability = 14 − 9 = HK$5m, so the HK$6m request falls short by HK$1m.',
        'Before concentration the base rises to 24 and the cap to HK$9.6m. Buyer A’s excluded amount falls to HK$1.4m. The final eligible base rises to HK$22.6m, of which 75% is HK$16.95m. The HK$14m commitment still binds, leaving availability unchanged at HK$5m. Check remittance or dispute closure and invoice ageing before reinstating it.'
      ],
      deliverable: 'Write a borrowing-base exception note explaining why resolving the dispute does not release any further availability.',
      model: 'Availability is HK$5m after HK$9m drawn. Clearing Buyer B’s dispute increases the eligible balance but does not change availability because the HK$14m commitment caps both scenarios. Do not fund the extra HK$1m without an approved increase or a separate facility.'
    }
  },
  {
    id: 'c54', part: 8, lv: 3,
    t: 'Corporate Treasury, Cash Forecasts and FX Hedging',
    zh: '企業司庫、現金預測與外匯對沖',
    sub: 'Convert operating forecasts into fundable payments and controlled hedges.',
    kw: [
      ['rolling cash forecast', '滾動現金預測'],
      ['value date', '起息日或交收價值日'],
      ['natural hedge', '自然對沖'],
      ['hedge ratio', '對沖比率'],
      ['overhedge', '過度對沖'],
      ['payment-versus-payment (PvP)', '支付對支付交收']
    ],
    sec: [
      ['Forecast spendable cash by date and legal entity', 'A short-horizon direct forecast starts with reconciled bank balances and projects receipts and payments in their original currency. A rolling thirteen-week view is useful for funding plans, while daily buckets are needed close to payroll, taxes, debt service and margin. Tag forecast quality, source and expected settlement date. Separate freely usable cash from restricted balances, surpluses trapped in subsidiaries and cash required to maintain minimum operating balances. Report variance against last week’s forecast by timing and amount, and assign a data owner to each material miss.'],
      ['Reduce the underlying exposure before trading', 'Match firm payables and receivables only when currency, entity, settlement timing and certainty support a natural offset. Fix the expected amount and value date, allow for already executed hedges, and define the hedge fraction for the remaining exposure. Forwards exchange currencies at a contracted rate and date. Options require a premium and can provide flexibility when a forecast payment may be cancelled or delayed. Estimate residual risk by moving the actual settlement spot rate and cash-flow amount. Record the commercial rationale and the line between an economic hedge and any accounting hedge designation.'],
      ['Control trade confirmation, funding and settlement', 'Separate deal approval and execution from confirmation, payment release and reconciliation where practicable. Check the quote orientation, contractual notional, maturity, currency calendar, counterparty exposure, trade confirmation and settlement instructions. Use an independent callback or another established channel for sensitive bank-detail changes. Where payment-versus-payment is available, it links final delivery of each currency to final delivery of the other; treasury still needs the currencies to settle on time. Record collateral, cut-offs and fallback funding. Escalate any trade or payment mismatch before the outgoing leg is released.']
    ],
    case: {
      title: '未確認的美元回款變成對沖不足',
      setup: 'A fictional Hong Kong importer must pay US$2 million on Friday. A customer had been expected to pay US$0.8 million into the same entity’s account on Thursday, and treasury had booked a forward to buy the remaining US$1.2 million at HK$7.82 per US dollar on Friday. On Wednesday the customer says the full US$0.8 million may be delayed until Monday. The procurement amount is unchanged. Assume the Friday spot price in the stress worksheet is HK$7.90 per US dollar and the first forward still settles in full and on time. The finance team has confirmed unrestricted HK$15.0 million for this payment after allowing for all other committed local payments, with no remaining dollar balances. The CFO asks whether a fully hedged label is still appropriate and whether the additional cash can be raised in time. Ignore fees and any early settlement or rollover cost.',
      vocabulary: [
        ['a natural offset', '收入與支出相抵後減少外匯需求，必須核對法人、幣種、日期和可靠程度。'],
        ['a residual unhedged amount', '計及已付或已對沖部分後仍暴露於現行匯價的金額。'],
        ['to source same-day funds', '取得可在當日指定時間前交付的資金，與預計可融資不同。']
      ],
      questions: [
        ['What is the stressed Friday cost if the receipt is delayed?', ['HK$9.384m because the forward is fully booked.', 'HK$15.704m because US$1.2m is covered and US$0.8m is bought at spot.', 'HK$15.800m because the full payment must be bought at spot.'], 1, '遠期部分 1.2 × 7.82 = HK$9.384m，未對沖部分 0.8 × 7.90 = HK$6.320m，合計 HK$15.704m。'],
        ['What should treasury escalate now?', ['A HK$0.704m funding shortfall and the need to confirm currency delivery and payment cut-off.', 'No amount, because the receipt will arrive next week.', 'A decision to cancel the existing forward because it fails to hedge the entire payment.'], 0, '15.704 − 15.000 = HK$0.704m。除補足港元外，還要確認交收時點與美元可交付性。保留已有的遠期部分仍可降低匯價風險。']
      ],
      task: '給財務總監寫一段英文，說明原先對沖邏輯、延遲後的剩餘風險和付款之前需要的安排。',
      model: 'The US$1.2m forward still covers the expected net payable if the client pays on time. If the receipt moves to Monday, Friday’s uncovered amount is US$0.8m. At the stress rate, Friday costs HK$15.704m, leaving a HK$704,000 funding gap. Confirm an executable dollar purchase and fund both legs ahead of the cut-off.'
    },
    lab: {
      title: 'Run a dated cash forecast with a partial FX hedge',
      scenario: 'A company has no opening USD cash and HK$15.5m of unrestricted opening cash. Its minimum closing buffer is HK$3m. All quoted FX rates are HKD per USD. Assume the Wednesday receipt arrives in the same account by the outgoing cut-off and ignore fees.',
      columns: ['Date', 'Confirmed flow', 'Amount', 'Treatment'],
      rows: [
        ['Monday', 'Domestic receipts', 'HK$2m', 'HKD cash inflow'],
        ['Tuesday', 'Payroll', 'HK$4m', 'HKD cash outflow'],
        ['Wednesday', 'Customer receipt', 'US$0.3m', 'Available in the paying account'],
        ['Wednesday', 'Supplier payment', 'US$1.8m', 'Pay from the same entity'],
        ['Wednesday', 'Existing USD buy forward', 'US$1.0m', 'HK$7.80 per US$1'],
        ['Wednesday', 'Stress spot', 'HK$7.95 per US$1', 'Buy remaining USD at spot']
      ],
      tasks: [
        'Find the firm net USD exposure, covered amount and residual. State the hedge ratio against the net exposure.',
        'Calculate the stressed Wednesday HKD closing balance and gap to the cash buffer.',
        'Recalculate the funding gap if the US$0.3m customer receipt slips by a day. Identify one evidence check before trade execution.'
      ],
      solution: [
        'Net USD need = 1.8 − 0.3 = US$1.5m. The forward covers US$1m and leaves US$0.5m for spot. Hedge ratio = 1.0 / 1.5 = 66.7%.',
        'USD purchases cost 1.0 × 7.80 + 0.5 × 7.95 = HK$11.775m. Wednesday closes at 15.5 + 2 − 4 − 11.775 = HK$1.725m, which is HK$1.275m below the buffer.',
        'Delayed receipt makes the spot amount US$0.8m. Total HKD cost = 7.80 + 0.8 × 7.95 = HK$14.16m, giving a closing balance of −HK$0.66m and a HK$3.66m gap to the buffer. Confirm cleared receipt, dealer value date and bank cut-off before treating the offset as available.'
      ],
      deliverable: 'Write a treasury instruction to the cash desk that distinguishes the minimum-buffer gap from the amount needed simply to make the payment.',
      model: 'With the receipt timely, Wednesday ends HK$1.275m below the buffer. A one-day receipt delay would leave HK$0.66m needed to make payment and HK$3.66m needed to restore the buffer. Confirm the receipt and value dates now, then pre-arrange committed capacity for the delayed scenario.'
    }
  }
];
