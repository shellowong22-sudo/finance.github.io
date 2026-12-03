const BOOK_CASES_PROFESSIONAL = {
  c34: {
    title: '突破訊號、跳空與持倉上限',
    setup: "A dealer on a training desk is reviewing a fictional share that has traded between HK$47 and HK$50 for three weeks. It closes at HK$51 after a broker counts 600,000 shares of trading, up from a typical daily volume of 400,000. A colleague calls it a confirmed breakout. The exchange file shows that 220,000 shares changed hands in a single negotiated print. The desk usually compares turnover in the continuous session from day to day, and the typical 400,000 figure excludes negotiated prints. A second colleague argues that the higher headline volume says little about ordinary participation.\n\nThe simulated order would enter at HK$51 with a stop trigger at HK$47. The desk allows HK$12,000 of planned price risk per idea, before dealing costs, and works in lots of 500 shares. The risk officer also tests a HK$44 opening after a disappointing announcement. The stop would turn into an order to sell at available prices, and the stress test assumes an exit at the opening price. The officer asks the dealer to separate the position limit from any claim about the signal.",
    vocabulary: [
      ['a breakout on comparable volume', '在可比成交量下的突破。先確認統計時段及納入的成交類別一致。'],
      ['a negotiated print', '一筆已記錄的大宗協議成交。其成交量未必代表一般買家廣泛參與。'],
      ['a gap-through risk', '開市跳過止蝕觸發價的風險。觸發價與實際成交價可不同。']
    ],
    questions: [
      ['What does the volume comparison actually show?', ['Comparable volume rose by 50%, confirming broad participation.', 'The comparable figure is 380,000 shares, below the typical 400,000.', 'The negotiated print accounts for all volume above the usual level and comparable volume exactly equals 400,000.'], 1, '600,000 − 220,000 = 380,000 股，較 400,000 股少 5%。收市價確實高於區間，但同口徑成交量未提供額外確認。'],
      ['At the maximum position allowed by the planned stop-distance budget, what is the simulated HK$44 exit loss?', ['HK$12,000 on 3,000 shares because the stop caps the loss.', 'HK$17,500 on 2,500 shares because one lot must be held back.', 'HK$21,000 on 3,000 shares before costs.'], 2, '按觸發價計，風險每股為 HK$51 − HK$47 = HK$4，所以可持 3,000 股，剛好六手。壓力情境每股虧 HK$7，共 HK$21,000。']
    ],
    task: '寫一段給交易主管的英文摘要。分開寫突破訊號的可信度、正常止蝕風險、跳空損失，以及你會要求哪項額外證據。',
    model: "The price closed above the recent range, but comparable volume was 5% below normal once the negotiated print was removed. I would wait for evidence of wider participation before calling it a confirmed breakout. At 3,000 shares, the HK$47 trigger implies HK$12,000 of planned price risk. An exit at HK$44 would cost HK$21,000 before fees. If the risk limit must hold under that gap scenario, we would need a smaller position or would pass on the trade."
  },
  c16: {
    title: '通脹放慢時，為何短債孳息反而上升',
    setup: "A morning briefing describes a fictional economy. Annual consumer price inflation slows from 4.0% to 2.8%, even though the local price index rises by 0.3% from the preceding month. A year earlier, a jump in utility prices had lifted the comparison base. A separate activity release shows growth of 1.3% in the quarter against a survey expectation of 0.8%. Shopkeepers say demand remains uneven, while some employers report that they are still finding it hard to hire.\n\nOn the release day, the two-year government bond yield moves from 3.10% to 3.35%. The ten-year yield moves from 3.50% to 3.55%. One analyst calls the inflation print a reason to expect immediate easing. Another says stronger activity and sticky services prices may have caused traders to price in fewer near-term cuts. The desk has only the closing yields and a short newswire, with no direct evidence of why individual investors traded. Its editor wants a brief that separates the observed moves from any explanation offered for them.",
    vocabulary: [
      ['a higher comparison base', '較高的比較基數。去年同期價格較高，可以拖低今年按年升幅。'],
      ['disinflation', '通脹率下降，物價仍可上升。deflation 指整體物價下跌。'],
      ['price in fewer rate cuts', '市場價格反映預期減息次數減少。這描述定價，不等於央行已決定。']
    ],
    questions: [
      ['How can the inflation readings both be correct?', ['The 2.8% annual rate means prices fell this month after adjusting for the base.', 'The annual rate slowed against a higher base, while prices still rose from the previous month.', 'The 0.3% rise must be a contribution to annual growth rather than a monthly reading.'], 1, '2.8% 按年和 0.3% 按月的比較期不同。去年同期的基數較高，可壓低按年增幅，但按月指數仍上升。'],
      ['What happened to the yield curve and what can the desk infer?', ['The two-to-ten-year spread narrowed by 20 basis points. Fewer anticipated cuts is a plausible interpretation.', 'The spread widened by 20 basis points. The moves confirm a near-term policy cut.', 'The spread stayed at 40 basis points because yields rose at both maturities.'], 0, '10 年減 2 年孳息差從 3.50% − 3.10% = 40 個基點，縮窄至 3.55% − 3.35% = 20 個基點。短端升得較多可反映市場調整政策預期，但日終數據不能單獨證明成因。']
    ],
    task: '用英文寫三至五句早會摘要，區分按月物價、按年通脹、曲線變化及你對短端變動的推測。補充一項可檢驗推測的資料。',
    model: "Annual inflation eased to 2.8%, but prices still rose by 0.3% on the month. The comparison with last year's utility price jump may have helped lower the annual rate. Two-year yields rose by 25 basis points versus five at ten years, narrowing the spread from 40 to 20 basis points. Stronger-than-expected activity may have led investors to anticipate fewer near-term cuts. I would check market-implied policy pricing around the release before assigning that explanation much weight."
  },
  c36: {
    title: '三張壓力表：匯率錯配、抵押折扣與提款',
    setup: "A risk trainer gives an analyst three fictional balance sheets to separate mechanisms often discussed in accounts of financial crises. In the first case, a company earns 120 million units of local currency and has an unhedged US$10 million payment due. The exchange rate moves from 10 to 14 local units per US dollar just before the payment. Its revenue does not change.\n\nIn the second case, a dealer has HK$100 million of collateral at an unchanged market value. Its lender raises the haircut from 10% to 25% at renewal. The debt outstanding is still HK$90 million, and the dealer has HK$6 million of free cash.\n\nIn the third case, a bank has long-dated bonds with a carrying amount of HK$100 million and an immediate market price of HK$92 million. Withdrawals due today exceed its free cash by HK$20 million. The practice incident note does not state whether the bank can borrow against the bonds, obtain new funding or sell only part of the holding. The trainee must identify which problem is visible today and which figures are insufficient for a judgement about capital or insolvency.",
    vocabulary: [
      ['an unhedged currency mismatch', '未對沖的幣種錯配。收入與還款幣種不同，匯率變動可放大償付壓力。'],
      ['a haircut increase', '抵押品折扣率上調。在市價不變下，亦可減少可融資金額。'],
      ['a cash shortfall', '到期現金不足。與資產總值不足以償還負債屬不同問題。']
    ],
    questions: [
      ['What are the immediate shortfalls in the company and dealer cases?', ['20 million local units for the company and HK$15 million after the dealer uses its free cash.', '40 million local units for the company and HK$9 million after the dealer uses its free cash.', '20 million local units for the company and HK$9 million after the dealer uses its free cash.'], 2, '公司付款由 100 升至 140，手上收入 120，差額 20 百萬當地貨幣。經紀的融資額降至 HK$100m × 75% = HK$75m，要補 HK$15m，扣除可用現金後欠 HK$9m。'],
      ['What can the analyst reliably say about the bank today?', ['The HK$8 million valuation gap establishes that the bank is insolvent.', 'The bank has a HK$20 million funding gap. Whether it must realise a loss depends on how that gap is met.', 'The bank must sell all its bonds and take a loss of exactly HK$8 million before the withdrawals can be paid.'], 1, '已知是當天現金短缺 HK$20m，未知抵押借款能否取得、是否只須出售部分債券及銀行整體資產負債。未能單靠兩個債券估值和提款額判定資本狀況。']
    ],
    task: '向風險委員會寫一段英文比較三宗個案，講清每個傳導機制及先取哪項補充資料。避免用同一個詞籠統說三家都「倒閉」。',
    model: "The company faces a currency mismatch and lacks 20 million local units for its dollar payment. The dealer faces a collateral funding squeeze. After using its cash, it still needs HK$9 million. The bank's immediate issue is a HK$20 million cash shortfall, while its capital position cannot be inferred from the bond figures alone. I would first confirm funding maturities, available collateral and binding borrowing facilities. Those details would show how quickly cash must be found and whether a sale loss is likely."
  },
  c17: {
    title: '相同期望回報，不同下行幅度與複利結果',
    setup: "An internal training note compares two fictional strategies. In the simplified annual model, each strategy has two outcomes with equal probability. Strategy A can return 12% or lose 4%. Strategy B can return 20% or lose 12%. The presenter calls them equivalent because their arithmetic expected annual returns are the same. A colleague points out that a loss may prevent a business from funding a payment, even when its investment can recover later. The investor starts with HK$100,000 and may need at least HK$90,000 at the end of the first year for equipment. The model assumes no distributions, fees or other available cash for that payment.\n\nThe committee also asks for one particular two-year illustration, with the positive outcome in year one and the negative outcome in year two for each strategy. It is a single path rather than a prediction or a list of all possible paths. The presenter must calculate the closing values and explain why an arithmetic expectation and a realised compounded return answer different questions.",
    vocabulary: [
      ['arithmetic expected return', '各結果的回報乘以機率再加總，用於說明單期模型平均數。'],
      ['a funding threshold', '為履行現金需要而必須保留的資產值。低於門檻便出現特定短缺。'],
      ['realised compound return', '按實際路徑將各期增長因子相乘後得到的累積回報。']
    ],
    questions: [
      ['Which feature distinguishes the strategies under the year-one funding condition?', ['Only B can end below HK$90,000 in the stated model, even though the two expected returns are equal.', 'Both can end below HK$90,000 because either can realise a loss.', 'A has a higher expected annual return and also has no funding risk in the model.'], 0, '兩者期望回報皆為 4%：(12% − 4%)/2 = (20% − 12%)/2。A 低位為 HK$96,000，B 低位為 HK$88,000，只有 B 在此模型下低於 HK$90,000。'],
      ['What are the final balances on the specified positive-then-negative paths, assuming the money stays invested?', ['HK$108,000 for each because the individual returns sum to 8%.', 'HK$105,600 for A and HK$107,520 for B.', 'HK$107,520 for A and HK$105,600 for B.'], 2, 'A 為 100,000 × 1.12 × 0.96 = 107,520。B 為 100,000 × 1.20 × 0.88 = 105,600。這是兩條指定路徑的期末值，並非多年期望值。']
    ],
    task: '向財務主管用英文解釋為何相同的 4% 模型回報仍不足以作資金安排，並指出模型在現實中少考慮了甚麼。',
    model: "Both strategies have a 4% arithmetic expected return, while only Strategy B falls below the HK$90,000 funding threshold in the model. If the money stays invested through the stated two-year path, A ends at HK$107,520 and B at HK$105,600. These balances are path illustrations, rather than two-year expectations. Before relying on either estimate, I would test a wider range of losses and check the actual payment date, dealing costs and any alternative source of cash."
  },
  c35: {
    title: '當日 VaR 未超標，壓力情境為何仍需升級',
    setup: "A training committee reviews a fictional bank's trading book. A historical model reports one-day 99% value at risk of HK$4.0 million against an internal limit of HK$5.0 million. The model is calibrated using recent data and assumes the portfolio itself stays fixed over the day. A separate shock scenario puts the loss at HK$11.5 million, combining a sharp spread move and an inability to unwind some positions at normal bid-offer spreads. The model owner argues that the two figures should not be expected to match because the shock is deliberately outside the typical calibration window.\n\nThe bank's own training policy requires escalation of any stress loss above HK$10 million, regardless of the daily VaR. On the same page, equity research estimates a 2% risk-free rate and a 5% equity risk premium for a separate stock with beta of 0.8. A manager tries to use the stock's implied CAPM return to argue that the trading book is safe. The committee asks the analyst to explain which measure applies to which decision and what additional analysis would make the stress result more useful.",
    vocabulary: [
      ['a loss quantile', '損失分佈的分位數。VaR 所給的門檻受期間、信心水平與模型假設影響。'],
      ['a stress escalation threshold', '壓力結果超過指定門檻便須上報。在本例與日常 VaR 上限獨立。'],
      ['model-implied expected return', '按模型和輸入推算的期望回報。可作比較基準，不能用作某日損失界限。']
    ],
    questions: [
      ['What should happen under the stated training policy?', ['Do not escalate because VaR is below its limit and takes precedence over the scenario.', 'Escalate the stress result while noting that ordinary VaR is within its separate limit.', 'Treat HK$11.5 million as a breach of the HK$5 million daily VaR limit.'], 1, 'VaR 為 HK$4m，低於 HK$5m。壓力損失 HK$11.5m 超過獨立門檻 HK$10m，應按題設政策上報壓力結果。'],
      ['What does the CAPM calculation support?', ['A 6% expected return for the separate stock under the model inputs.', 'An 8.4% expected return for the separate stock because beta multiplies the risk-free rate as well.', 'A 6% upper bound on daily losses for the trading book.'], 0, 'CAPM = 2% + 0.8 × 5% = 6%。它是另一隻股票的模型期望回報，並非交易組合的日損失門檻。']
    ],
    task: '為風險委員會寫英文上報。先交代哪項觸發門檻，再說 VaR、壓力損失及 CAPM 的用途，最後建議一項針對流動性的分析。',
    model: "I am escalating the HK$11.5 million stress loss because it exceeds the HK$10 million scenario threshold. The HK$4 million one-day VaR remains within its separate limit. That model quantile provides limited information about the size of losses beyond it. The 6% CAPM figure is an expected return for a different stock. I would rerun the stress with longer liquidation periods and wider dealing spreads, then show which positions account for the largest changes in projected loss."
  },
  c18: {
    title: '再平衡前先鎖定即將到期的現金需要',
    setup: "An investment committee uses a fictional HK$2 million portfolio to compare immediate rebalancing and a short delay. Its stated weights are 60% equities, 30% bonds and 10% cash. After a rally the current allocation is 66%, 24% and 10%. With prices held fixed for the exercise, a full rebalance would sell equities and buy bonds, keeping the cash amount unchanged. The cash account includes HK$120,000 earmarked for a payment due in three weeks. A trustee has suggested using that part of the cash to buy bonds now and then selling other assets closer to the due date. The agreement does not require taking any additional settlement risk for this payment.\n\nA stress scenario assumes equities fall 25%, bonds fall 5% and cash is unchanged. The analyst estimates losses on the full portfolio before the upcoming payment. Fees and taxes are omitted from the illustration. The trustees want the rebalancing trade size, the difference between the two stress results and an explanation of why an accounting cash weight can overstate the cash available for discretionary trades.",
    vocabulary: [
      ['allocation drift', '市價變動令實際權重偏離目標。持倉數目不變亦可出現。'],
      ['earmarked cash', '已預留給指定支出的現金，仍列入資產配置，但可自由動用的金額較少。'],
      ['rebalance to target', '透過買賣回復目標權重。實行前可先核對現金需要和成本。']
    ],
    questions: [
      ['What trade restores the stated weights at current prices without using the reserved cash?', ['Sell HK$120,000 of equities and buy the same amount of bonds.', 'Sell HK$80,000 of equities and use HK$40,000 of reserved cash to buy bonds.', 'Sell HK$240,000 of equities and buy the same amount of bonds.'], 0, '股票比目標高 6 個百分點，債券低 6 個百分點。HK$2,000,000 × 6% = HK$120,000；可一賣一買保持現金權重。'],
      ['What is the difference in the modelled stress loss?', ['The current allocation loses HK$330,000 and the target loses HK$354,000.', 'The current and target allocations both lose HK$330,000 because their cash weights are equal.', 'The current allocation loses HK$354,000, HK$24,000 more than the target.'], 2, '現有配置損失為 HK$2m × (0.66 × 25% + 0.24 × 5%) = HK$354,000。目標配置為 HK$2m × (0.60 × 25% + 0.30 × 5%) = HK$330,000，少 HK$24,000。']
    ],
    task: '向受託人寫英文短訊，說明再平衡交易、壓力損失變化和已預留現金。注明需要驗證交易成本及交收安排。',
    model: "At current prices, restoring the target requires moving HK$120,000 from equities to bonds. The estimated stress loss falls from HK$354,000 to HK$330,000 before fees or taxes. Total cash is HK$200,000, of which HK$120,000 is reserved for the payment. That leaves HK$80,000 available for other purposes. I would keep the reservation intact and confirm dealing costs and settlement dates before placing the rebalance trades. The stress result is conditional on the stated shocks."
  },
  c26: {
    title: '分開買入價、參考樣本與投資論點',
    setup: "An investment review uses a fictional company held at an original purchase price of HK$100. Its shares now trade at HK$86. In the latest update, recurring sales grew by 2% and the firm improved reported margin by selling a warehouse. Sales had been expanding by 8% when the team bought the share. One analyst argues that selling before the price returns to HK$100 would crystallise a mistake. Another presents twelve similar companies that are still listed and notes that eight recovered their former price within two years.\n\nA database analyst retrieves five comparable companies that were excluded because they were later delisted. None recovered to its earlier price before delisting. The extended sample still omits companies with no usable historical data and is too small for a robust probability forecast. The portfolio chair asks the team to set aside its entry price for the valuation discussion, separate recurring performance from the warehouse disposal and agree in advance on evidence that would invalidate the holding case.",
    vocabulary: [
      ['an entry-price anchor', '把買入價當成判斷基準。未來回報應按現價、估值及新證據重估。'],
      ['survivorship bias', '樣本只留下仍可觀察的個體，令結果偏向生還者。退市公司應按研究設計納入。'],
      ['a thesis invalidation criterion', '會推翻原先投資論點的預先定義條件，使團隊可一致跟進。']
    ],
    questions: [
      ['What does including the five delisted firms change?', ['The recovery count rises from eight to thirteen because the sample is larger.', 'The observed recovery rate drops from roughly 67% to 47%, while the outcome count remains eight.', 'The observed recovery rate drops to 29% because all five delistings are separate failures.'], 1, '原樣本復原率為 8/12 ≈ 66.7%。加入 5 家未復原公司後，分子仍為 8，分母變為 17，約 47.1%。這個整理示範生還者偏差，仍不足以當作預測。'],
      ['Which instruction most directly reduces the effect of anchoring?', ['Agree to hold whenever shares trade below the original HK$100 purchase price.', 'Treat the improved reported margin as evidence that the original recurring growth case is back on track.', 'Revalue the business from current recurring cash flows and predefine evidence that could invalidate the case.'], 2, '現價及往後現金流才影響前瞻選擇。出售倉庫的貢獻要另列，否則會用一次性項目支持原本經常性業績的論點。']
    ],
    task: '用英文建議組合主管怎樣重新審視持倉。說明樣本修正、一次性項目，以及一個清楚可量度的重審條件。',
    model: "I would rebuild the valuation using current recurring cash flows and exclude the warehouse sale from recurring performance. Including the delisted firms reduced the observed recovery rate from 67% to 47%, but the sample remains too limited for a forecast. The entry price is relevant to our investment history, not today's cash-flow assumptions. Before the next release, I would specify a review if recurring sales growth stays below 3% over the next two reporting periods."
  },
  c19: {
    title: '先算退休現金缺口，再比較保證與示例金額',
    setup: "A fictional household is preparing for retirement and wants to know how long its accessible savings will cover essential spending. The budget shows monthly essentials of HK$18,000. It also shows a guaranteed monthly pension of HK$10,000 during the period under review. Expenses and pension income are held constant in this case. The household has HK$192,000 in immediately accessible cash, with no other receipts or withdrawals in the illustration.\n\nA sample insurance proposal requires an upfront payment of HK$60,000 from that cash account. It advertises a projected non-guaranteed distribution beginning in month 25. The proposed contract pays no cash during the first 24 months, and its surrender value during that period is not supplied. One member of the household counts the projected distributions towards the first two years of essentials. The adviser wants to compare the accessible cash runway before and after the upfront payment. The review also has to separate cash-flow affordability from the policy's potential value as insurance, which would need further information about coverage, exclusions and surrender terms.",
    vocabulary: [
      ['a monthly funding gap', '每月開支扣除當期可用收入後的現金缺口。要核對收入有否保證及何時入賬。'],
      ['accessible cash runway', '現時可動用現金可填補開支缺口多少個月。未能按時提取的款項不能直接計入。'],
      ['an illustrated distribution', '產品示例所顯示的派發款項。須同時說明開始日期及是否有保證。']
    ],
    questions: [
      ['Ignoring interest and keeping the stated expenses and pension unchanged, how does the premium affect the cash runway?', ['It falls from 24 to 16.5 months.', 'It falls from 24 to 20.7 months because the premium is divided by total essential spending.', 'It remains 24 months because pension income continues.'], 0, '每月缺口 HK$18,000 − HK$10,000 = HK$8,000。原本 HK$192,000 ÷ HK$8,000 = 24 個月，付款後 HK$132,000 ÷ HK$8,000 = 16.5 個月。'],
      ['How should the projected distributions be handled in the comparison?', ['Add them to month-one income because the brochure shows a projected amount.', 'Treat early surrender as guaranteed emergency cash at the premium paid.', 'Exclude them from the 24-month liquidity calculation and assess coverage and surrender separately.'], 2, '派發由第 25 個月才可能開始，且不保證。首兩年沒有保單現金流，退保價值亦未知。保障本身的價值要另看條款和需要。']
    ],
    task: '寫一封英文跟進電郵，說清首兩年缺口及保費對現金可用期的影響。列一項要向保險公司確認、另一項要向客戶確認的資料。',
    model: "Your essential spending exceeds guaranteed pension income by HK$8,000 a month. Accessible cash covers 24 months at that rate, or 16.5 months if the upfront premium is paid. The illustrated distribution starts in month 25 and is not guaranteed. I would ask the insurer for the early surrender figures and the exclusions. I would also check which planned expenses or emergency reserves you want to keep separate. This review compares near-term cash flows and leaves the value of the coverage for a separate discussion."
  },
  c42: {
    title: '抵押品下跌時，帳面資產與可補倉現金不同',
    setup: "Two colleagues in a private wealth team review a fictional example involving pledged securities. An outstanding HK$900,000 loan is secured by a portfolio worth HK$1.8 million. The illustrative lending agreement allows borrowing up to 60% of eligible collateral value. The pledged assets are all eligible, their prices fall by 25% together and the loan outstanding remains unchanged. The borrower has HK$150,000 in outside cash. Of that, HK$120,000 is reserved for school fees due in a month. The borrower asks whether the team can treat the full outside balance as available.\n\nThe example agreement allows repayment or the addition of eligible collateral. For the calculation the analyst assumes unchanged lending percentages, no transaction charges, and no sale within the pledged portfolio. A colleague points out that selling pledged assets would reduce both the loan and the collateral if sale proceeds were used for repayment, so a simple cash repayment calculation would not apply to that choice. The team needs a comparison that explains which funds are immediately usable and which figures depend on how the shortfall is resolved.",
    vocabulary: [
      ['a collateral lending value', '抵押品市值按借貸率計出的融資上限，與市值不同。'],
      ['a cash paydown', '以現金償還部分貸款本金。在本例的假設下不減少抵押品市值。'],
      ['unencumbered cash', '沒有抵押的現金。當中可能有已預留支出，可自由動用的部分須另算。']
    ],
    questions: [
      ['How much cash repayment is required to restore the stated limit after the fall, assuming collateral is held unchanged?', ['HK$90,000, because the collateral supports HK$810,000 of borrowing.', 'HK$150,000, because that is the outside cash balance.', 'HK$450,000, because the collateral value fell by that amount.'], 0, '抵押品市值為 HK$1.8m × 75% = HK$1.35m，借貸上限為 × 60% = HK$810,000。現欠 HK$900,000，須用現金減債 HK$90,000。'],
      ['What is the gap after using only outside cash that is not reserved for school fees?', ['There is no gap because all outside cash is legally unpledged.', 'HK$30,000, calculated as the school-fee reserve less the paydown.', 'HK$60,000, subject to identifying another permitted way to restore the limit.'], 2, '可自由使用的戶外現金為 HK$150,000 − HK$120,000 = HK$30,000，對比補款 HK$90,000 後仍差 HK$60,000。是否可加抵押品需核對合資格資產及操作時限。']
    ],
    task: '為同事寫英文交接，列出抵押品市值、貸款上限、可用現金及尚欠金額。用條件式說明出售已抵押資產時為何需要另一套計算。',
    model: "After the 25% fall, eligible collateral is worth HK$1.35 million and supports borrowing of HK$810,000. The unchanged loan therefore needs a HK$90,000 paydown if all collateral is retained. With school fees reserved, only HK$30,000 of outside cash is available, leaving HK$60,000 still to address. We should check whether additional eligible collateral can be posted in time. If pledged assets are sold to repay debt, I would recalculate using both the lower loan balance and the lower collateral value."
  },
  c20: {
    title: '上市募集額如何分到公司與售股股東',
    setup: "A fictional manufacturer is preparing a practice IPO briefing. It has 80 million shares outstanding before the offer. The proposed transaction includes 20 million newly issued primary shares and 10 million existing secondary shares sold by a founding shareholder. The indicative offer price for this exercise is HK$12 per share. There are no other issuances, buybacks or stabilisation transactions in the numbers. The financial controller wants to fund an expansion and says the offer would bring HK$360 million into the company. An associate challenges that description because it combines proceeds for two different recipients. Transaction costs have not been assigned between the issuer and the selling shareholder.\n\nA second question concerns an employee trust with 800,000 shares. The trust is not selling or subscribing. It wants to understand whether the sale by the founder itself changes the percentage ownership of other existing holders. The project team asks for a simple reconciliation between offer size, company proceeds and issued share count, followed by wording that can safely appear on an internal slide before fees are known.",
    vocabulary: [
      ['issuer gross proceeds', '發行公司收到的新股發行款，尚未扣除應付發行費用。'],
      ['secondary sell-down', '現有股東出售原有股份。股數所有權轉移，並不創造新股。'],
      ['dilution of percentage ownership', '新股令已發行股份總數增加，原股東未追加時，其持有百分比下降。']
    ],
    questions: [
      ['What is the correct reconciliation at the indicative price before costs?', ['The company receives HK$360 million and the founder receives no cash.', 'The company receives HK$240 million and the founder receives HK$120 million. The total offer size is HK$360 million.', 'The company receives HK$120 million and the founder receives HK$240 million because the founder already owns shares.'], 1, '新股 20m × HK$12 = HK$240m 由公司收取；舊股 10m × HK$12 = HK$120m 由出售股東收取。兩者加總是發售規模，未知費用時不可稱為淨募資。'],
      ['What happens to the trust’s ownership percentage?', ['It stays at 1.0% because the trust does not trade.', 'It falls to about 0.73% because all 30 million offered shares are added to outstanding shares.', 'It falls from 1.0% to 0.8% because only 20 million shares are new.'], 2, '上市前 800,000 ÷ 80m = 1.0%；新股增至 100m 股總數，持有比例變成 800,000 ÷ 100m = 0.8%。舊股出售沒有增加分母。']
    ],
    task: '為項目副總裁改寫一張英文簡報，交代總發售規模、公司所得、售股股東所得，並用一句說明信託的攤薄。',
    model: "At an indicative price of HK$12, the gross offer size is HK$360 million. The issuer would receive HK$240 million from 20 million primary shares before expenses. The founder would receive HK$120 million from the secondary sell-down. Net proceeds cannot be stated until costs are allocated. Issued shares would rise from 80 million to 100 million. With no change in its shareholding, the employee trust would move from 1.0% ownership to 0.8%."
  },
  c21: {
    title: '秒級登記是否等於交收，排放強度下降是否等於減排',
    setup: "A fictional company is testing a tokenised bond platform and discussing an environmental claim for its factories. The prototype records a transfer of the bond token within two seconds. In the pilot, the payment instruction leaves a separate banking system later that day. An analyst observes an exception in which a token moves while the payment is held for review. The prototype has no rule linking completion of the token transfer to completion of the cash payment. A pitch deck calls the system instant settlement. The operations lead asks what would happen to the transaction if the payment did not complete.\n\nThe same deck says the factory business cut emissions. Its operational tonnes of carbon dioxide equivalent rose from 2,000 to 2,100 under a constant reporting boundary, while output grew from 100,000 to 120,000 units. The slide's selected metric is emissions per unit. Both slides must be rewritten to say what the available data demonstrate, which claim remains unsupported and what additional operational evidence the product committee should ask for.",
    vocabulary: [
      ['a ledger confirmation', '賬本記錄已更新；仍須另看現金或證券交付何時完成。'],
      ['delivery versus payment', '將證券交付與相應款項交收互相約束，以降低一方已交付、另一方未交付的風險。'],
      ['emissions intensity', '每單位產出的排放量。強度下降時，總排放仍可能增加。']
    ],
    questions: [
      ['What should replace the claim of instant settlement?', ['The securities-side record is fast. The pilot has yet to show linked completion of the cash and securities legs.', 'The bond has settled as soon as ownership is recorded, even if the buyer has not paid.', 'The entire trade settles at the time the payment instruction is sent to the bank.'], 0, '兩秒只證明代幣賬本記錄的速度。案例有先轉代幣、款項被擱置的例外。判斷兩端交收須核對付款結果，以及失敗時資產如何處理。'],
      ['How did emissions and intensity move?', ['Total emissions fell by 12.5%, while intensity rose by 5%.', 'Intensity fell by 12.5%, while total emissions rose by 5%.', 'Both fell by 12.5% because the reporting boundary remained constant.'], 1, '每件排放從 2,000t ÷ 100,000 = 20kg 變成 2,100t ÷ 120,000 = 17.5kg，下降 12.5%。總排放由 2,000t 增至 2,100t，上升 5%。']
    ],
    task: '寫一段英文回覆產品委員會，修改「instant settlement」和「cut emissions」兩個標題，並說明要怎樣補證據。',
    model: "The platform recorded the token transfer in two seconds, while the cash leg remained separate in the pilot. I would withhold the settlement claim until we test how the two legs complete or unwind when payment is held. Under the constant reporting boundary, emissions intensity fell from 20 to 17.5 kilograms per unit. Total emissions rose by 5% as output increased. The factory slide should disclose both measures and specify the period and boundary they cover."
  },
  c22: {
    title: '香港客戶活動中的利益衝突與例外記錄',
    setup: "A fictional Hong Kong wealth firm is selecting a vendor for an investor event. A relationship manager receives two complimentary concert tickets from one bidder three days before the selection panel meets. The manager's notes say the vendor described the invitation as ordinary hospitality. The manager is not the final decision maker, but submitted a written recommendation that is still in the panel pack. Other bidders have not offered hospitality. The firm uses a training policy requiring pre-clearance for vendor hospitality while a tender is active, regardless of value. Its incident guide also says a panel member should receive the full record of any declared conflict, and any decision about recusal belongs to the designated reviewer.\n\nThe event coordinator wants to delete the invitation from the calendar because the manager intends to decline. The procurement lead asks for a neutral record of the offer, timing, tender role and response. No evidence shows that accepting an offer influenced the score. The analyst must report verified facts, preserve a traceable record and avoid making unsupported accusations.",
    vocabulary: [
      ['a perceived conflict of interest', '旁人可能合理質疑判斷的公正性。這種觀感本身不證明已受到影響。'],
      ['pre-clearance', '在接受或作出行動前取得核准。本例指機構內部的模擬政策。'],
      ['an auditable record', '可追溯事實、時間、決定和批准人的紀錄，以便日後覆核。']
    ],
    questions: [
      ['What is supported by the stated facts and policy?', ['No declaration is needed because the manager is not the final decision maker.', 'The offer proves the manager changed the scoring in favour of the vendor.', 'The offer creates a potential or perceived conflict that should be declared and documented before the panel.'], 2, '經理的建議仍在評審材料，且招標進行中。訓練政策要求先審批，沒有資料證明分數受影響，所以應申報並由指定人員決定安排。'],
      ['What follow-up best fits the evidence?', ['Keep the invitation and response, disclose the recommendation already in the pack and seek a recusal decision.', 'Delete the calendar entry and describe the offer verbally only if the panel asks.', 'Rewrite the recommendation from memory, since the invitation is expected to be declined.'], 0, '保留時間、邀請、拒絕記錄和已提交建議，才可讓覆核人了解實際時序以及經理參與程度。是否迴避由指定人員決定。']
    ],
    task: '用英文向指定覆核人寫一封客觀上報電郵。寫明已知事實、已採取的暫時措施，以及你要對方決定哪一點。',
    model: "A bidder offered our relationship manager two complimentary tickets three days before the vendor selection panel. The invitation has not been accepted. The manager's recommendation is already in the panel pack, so I have retained the offer and notified procurement. I have not found evidence that the scoring changed in response to the invitation. Please confirm whether the recommendation should be independently reassessed and whether the manager should step away from any further involvement in the tender."
  },
  c37: {
    title: '配對成功、可用現金與交收完成的差別',
    setup: "A fictional securities operations team is reconciling trades for a client. A purchase of 4 million units at HK$8.50 creates a gross cash obligation of HK$34 million. An unrelated incoming sale is scheduled to deliver HK$12 million. The purchase and sale settle gross through different counterparties in this exercise. The sale instruction is still unmatched, and its proceeds cannot be spent until they arrive. The purchase is matched but not yet settled. Treasury has HK$30 million of confirmed cash ring-fenced for the purchase, and the internal cash-release cut-off is in 45 minutes.\n\nA draft status email says the net funding requirement is HK$22 million, so no additional cash is needed. The purchase platform links delivery of the securities to payment, but it does not provide overdraft funding or link the purchase to the client's separate sale. The operations manager asks for the gap under the confirmed cash position, a conditional update if the sale arrives in time and an escalation note if it does not.",
    vocabulary: [
      ['matched but unsettled', '雙方指示已配對，證券及現金仍未完成交收。'],
      ['gross settlement', '各項交易按自己的金額交收。在本例兩宗交易不能合併作淨額交收。'],
      ['ring-fenced cash', '已分配給指定用途、可核實的現金。不可將尚未到賬的款項視為已備妥。']
    ],
    questions: [
      ['What is the immediate funding gap against confirmed cash?', ['There is no gap because the expected net outflow is HK$22 million.', 'HK$4 million, since the purchase requires HK$34 million against HK$30 million confirmed.', 'HK$12 million, equal to the delayed sale proceeds.'], 1, '購入付款為 4m × HK$8.50 = HK$34m。已確認現金 HK$30m，缺 HK$4m。售出所得未到賬，不可先扣減付款要求。'],
      ['Which status description is accurate?', ['The purchase is settled, because it is matched and uses delivery versus payment.', 'The purchase is net funded at HK$22 million, regardless of the counterparty on the sale.', 'The purchase is matched but still awaits settlement. If the HK$12 million arrives before cut-off, available cash would rise to HK$42 million.'], 2, '配對是指示對得上，並不等於完成交收。若售出款在同一可用現金池及時到賬，確認金額才變成 HK$30m + HK$12m。'],
    ],
    task: '用英文寫一封交收異常通知，說明付款總額、已確認現金、目前缺口及截點。列出在甚麼條件下可以停止上報。',
    model: "The HK$34 million purchase is matched but has not settled. We have HK$30 million of confirmed cash, leaving a HK$4 million shortfall with 45 minutes to the cash-release cut-off. The separate HK$12 million sale is still unmatched and its proceeds are unavailable. Please escalate the funding gap to Treasury now. We can close the funding exception once usable cash of at least HK$34 million is confirmed. I will verify the actual settlement status separately."
  },
  c27: {
    title: '在截止時間前交接一份仍未核准的金融報告',
    setup: "A fictional finance team in Hong Kong is preparing a funding report for a client meeting. The relationship manager expects a final report at 4 p.m. The operations associate has reconciled 312 of 320 records by 3:15. Five outstanding items are timing differences confirmed by two source files. The remaining three were duplicated in a branch export and may overstate the total by as much as HK$2.4 million. The scale of the possible error is known, but the correct deduplicated total is not ready. A second analyst can verify the fixes at 4:30. The team's mock control policy allows an internal draft clearly marked unverified before sign-off, but bars sending an unverified external report.\n\nThe outgoing associate has a 3:30 handover and must name the next owner, summarise what was confirmed, flag the risk and tell the relationship manager what may be shared at four. The manager is under time pressure and asks whether they can remove the duplicate rows and label the client copy final. The incoming associate wants enough evidence and a decision record to continue without repeating the whole reconciliation.",
    vocabulary: [
      ['a timing difference', '由入賬、交收或報告期間不同造成的差異；須有來源證明。'],
      ['a reconciliation break', '仍待核對的差異或例外。識別來源與確認修正金額是兩個步驟。'],
      ['independent sign-off', '由另一位指定人員核實和批准。在本例未取得前不應把外發版本列為最終稿。']
    ],
    questions: [
      ['Which handover statement is supported?', ['All eight breaks are unresolved and nothing about the possible error is known.', '312 records are reconciled. Five breaks are explained by timing, and three may overstate the total by up to HK$2.4 million.', 'The total is confirmed once the associate deletes the three suspected duplicates.'], 1, '312 筆已核對，剩下 8 筆中 5 筆有兩個來源證明是時點差異，3 筆仍待修正及覆核。HK$2.4m 是潛在高估上限，不是已確認修正額。'],
      ['What should the team do at the 4 p.m. deadline under the stated policy?', ['Send the edited client copy as final because the likely source of the error is identified.', 'Release the external draft marked final and add a caveat in the covering email.', 'Provide a status update and keep any unverified draft internal until independent sign-off.'], 2, '指定覆核人在 4:30 才可核實，4:00 前不能有已核准的外發報告。可向經理交代進度和預計時間，內部草稿須清楚標示尚未驗證。']
    ],
    task: '給關係經理及接手同事寫英文交接，用四至五句交代進度、金額的性質、可外發範圍、負責人和預計更新時間。',
    model: "We have reconciled 312 of 320 records, and source files explain five remaining timing differences. Three possible duplicates could overstate the total by up to HK$2.4 million. That figure is an estimate, not a confirmed correction. Sam will have the revised extract independently checked at 4:30. For the 4 p.m. meeting, please share a status update rather than the unverified report. The draft will remain internal until sign-off. I have linked the source files and exception notes in the handover."
  }
};
