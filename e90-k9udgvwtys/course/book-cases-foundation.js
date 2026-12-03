const BOOK_CASES_FOUNDATION = {
  c1: {
    title: '資金時間值｜先把收款放回同一天',
    setup: "A training team is comparing two settlement choices for a fictional invoice. The buyer will pay HK$103,000 today or HK$112,360 exactly two years from today. There are no interim payments. For a first calculation, assume that either payment is certain, that there are no fees or taxes, and that the relevant annual discount rate is 6 percent, compounded annually. The operations analyst points out that the delayed choice pays HK$9,360 more in nominal terms. A colleague argues that the extra amount is irrelevant unless it compensates for waiting.\n\nThe finance manager also asks for a sensitivity check at 4 percent. She does not want a single answer presented as universal because the team has not agreed which rate reflects what it gives up by tying up cash. A credit reviewer adds that the buyer has asked to extend other invoices. That does not prove the promised payment will be missed, but the assumption of equal certainty needs review.",
    vocabulary: [
      ['discount a future cash flow', '把未來現金按指定折現率換算為今天的價值，與商戶減價的 discount 不同。'],
      ['nominal cash amount', '合約列出的款額，尚未反映等待時間或通脹的影響。'],
      ['run a sensitivity check', '改變一項假設再計一次，看看比較結果會否改變。']
    ],
    questions: [
      ['At 6 percent, what is the delayed payment worth today and which option has the higher present value?', ['About HK$106,000, so the delayed payment leads.', 'HK$100,000, so the immediate payment leads.', 'HK$112,360, so the delayed payment leads.'], 1, '兩年一次過收款，要除以 (1.06)²。112,360 ÷ 1.1236 = 100,000，今天收 103,000 多 3,000。'],
      ['What changes under the 4 percent sensitivity, while both payments are still assumed certain?', ['The delayed option is about HK$103,883 in present value and slightly leads.', 'The immediate option still leads because the nominal difference is unchanged.', 'The result proves the delayed payment can be collected in full.'], 0, '112,360 ÷ 1.04² ≈ 103,883，比 103,000 約多 883。這是兩筆款項均確定時的計算。能否收回仍須另外核實。']
    ],
    task: '向財務主管作一段英文口頭匯報，交代基準結果、會改變比較的假設，以及決定前要查的付款資料。',
    model: 'At a six percent annual discount rate, the two-year payment is worth HK$100,000 today, compared with HK$103,000 if we collect now. At four percent the ranking reverses, but the delayed option leads by less than HK$900. That small margin depends on assuming we will collect the full amount on time. I would confirm the appropriate discount rate and check the buyer’s recent payment history before relying on the delayed figure.'
  },
  c2: {
    title: '銀行營運｜把收益、資金成本與流動性分開',
    setup: "A fictional bank reports average interest-earning assets of HK$2 billion over a year. It earns HK$90 million in interest and pays HK$48 million in interest. The treasurer expects HK$120 million of current funding to be replaced for a full year at a rate two percentage points higher, with all other balances and rates held constant. The lending manager is pleased that repayments remain on schedule and says the extra funding cost should have little effect on profitability. The analyst is asked to quantify the effect before commenting.\n\nThe cash desk raises a separate question about next week. It has HK$70 million in readily available cash. Forecast inflows are HK$25 million and forecast outflows are HK$105 million over the same period. The cash desk has identified a facility, but the required document has not yet been accepted by the provider. The team must distinguish steady loan repayments from the bank’s capacity to make payments when they fall due.",
    vocabulary: [
      ['net interest margin', '這個案例用淨利息收入除以平均生息資產，與貸款利率和存款利率的單一差距不同。'],
      ['replace funding at a higher rate', '用更高成本續接原有資金。'],
      ['readily available cash', '需要時可動用的現金，與尚待批准的融資額度有別。']
    ],
    questions: [
      ['Under the treasurer’s assumptions, what happens to annual net interest margin?', ['It rises from 2.10 percent to 2.22 percent.', 'It falls from 4.50 percent to 4.38 percent.', 'It falls from 2.10 percent to 1.98 percent.'], 2, '原淨利息收入 = 90 − 48 = 42 百萬元，42 ÷ 2,000 = 2.10%。額外成本 120 × 2% = 2.4 百萬元。39.6 ÷ 2,000 = 1.98%。'],
      ['What should the cash desk report before the facility is confirmed?', ['A forecast shortfall of HK$10 million, with facility availability still to be confirmed.', 'A cash surplus of HK$10 million because loan repayments are on schedule.', 'No liquidity shortfall because both inflows and outflows occur next week.'], 0, '70 + 25 − 105 = −10 百萬元。融資文件未獲接納，不能把額度當成現金。整週淨額以外也要查每日到期次序。']
    ],
    task: '給資金主管寫英文短訊，講清利差變化和下週現金缺口，並分別指出下一步要核實的事。',
    model: 'On unchanged balances, replacing the existing funding would add HK$2.4 million to annual interest expense and reduce net interest margin from 2.10 to 1.98 percent. Separately, the current cash forecast shows a HK$10 million shortfall next week before any facility draw. I would confirm the replacement rate with Treasury and ask the cash desk to check the timing of the largest payments and obtain written confirmation of facility availability.'
  },
  c3: {
    title: '利率與港元｜分開匯價、利率和生效日期',
    setup: "The finance team of a fictional Hong Kong importer is preparing its cash forecast. The company expects to buy USD1 million to settle a supplier invoice. On Monday the team used an indicative quote of HK$7.81 per US dollar. The indicative quote is now HK$7.84 per US dollar. The supplier’s dollar amount is unchanged and the company has not yet booked an exchange deal. The buyer says the invoice itself has become more expensive. The analyst wants to distinguish the invoice currency from the cost of obtaining it.\n\nOver the same week, an overseas policy rate rose by 50 basis points, while the local reference rate used in the company’s revolving loan rose by 25 basis points. The HK$5 million loan resets next month. If the latest local reference rate holds at reset, assume the increase applies for one 90-day period on a 360-day basis and the contractual spread is unchanged. A manager asks whether both changes can simply be attributed to the overseas policy announcement.",
    vocabulary: [
      ['HK dollars per US dollar', '報價方向是每一美元所需港元。數字上升即需要更多港元買同樣多美元。'],
      ['indicative quote', '當時的參考報價，並非已成交、已鎖定的匯率。'],
      ['reset at the local reference rate', '在指定重訂日按本地合約指標更新計息，而非海外息率一動便立即轉價。']
    ],
    questions: [
      ['What changes in the HK-dollar cash forecast if the company can transact at the new indicative quote?', ['The USD amount rises by USD30,000.', 'The forecast HK-dollar cost rises by HK$30,000.', 'The forecast HK-dollar cost falls by HK$30,000.'], 1, '美元賬單仍為 1,000,000。港元需求改為 7,840,000，較原先 7,810,000 多 30,000。使用的是未鎖定報價。'],
      ['If the local rate increase is in effect at reset, what is the extra interest for that 90-day period?', ['HK$6,250, based on the overseas rate movement.', 'HK$12,500, based on the local annualised movement without a time adjustment.', 'HK$3,125, based on the local movement for one quarter.'], 2, '5,000,000 × 0.0025 × 90/360 = 3,125。合約連結本地指標，海外 50 基點不是貸款實際重訂幅度。時間先後也不足以證明因果。']
    ],
    task: '用英文更新資金預測。分開美元發票、預計港元支出和下月貸款重訂的影響，說明兩個尚未固定的輸入。',
    model: 'The supplier is still owed USD1 million. If we deal at the latest quote, we will need HK$30,000 more than in Monday’s forecast, but the rate is still indicative. The borrowing forecast is separate. A 25-basis-point increase at the next local reset would add HK$3,125 over 90 days on the stated balance. I would update both forecasts after checking the executed FX rate and the reference fixing, without attributing either change to the overseas announcement alone.'
  },
  c4: {
    title: '財務報表｜由利潤對賬至營運現金流',
    setup: "A fictional packaging company’s revenue rose from HK$100 million to HK$120 million, and net profit rose from HK$12 million to HK$16 million. Cash generated from operating activities fell from HK$14 million to HK$6 million. A director describes the latest year as stronger in every respect and proposes putting the profit figure at the top of the board paper. The analyst opens the operating cash flow reconciliation.\n\nFor the current year, start with net profit of HK$16 million, add back HK$4 million of depreciation, subtract an HK$11 million increase in receivables and an HK$8 million increase in inventories, then add an HK$5 million increase in trade payables. Assume there are no other reconciliation items. The sales team says rising receivables reflect large orders late in the year. Credit control reports that some older customer invoices also moved past their payment terms. The warehouse says part of the inventory increase was deliberate, in anticipation of a campaign. The board wants to know which explanations are supported and what should be checked in the next reporting period.",
    vocabulary: [
      ['add back a non-cash expense', '現金流量表由利潤出發時，加回減低利潤但本期未支付現金的費用。'],
      ['an increase in receivables absorbed cash', '已確認收入但未收到款項，使利潤與營運現金流出現落差。'],
      ['ageing of trade receivables', '把欠款按未收天數分組，用來區分新開發票與逾期舊數。']
    ],
    questions: [
      ['Which reconciliation gives the reported operating cash flow in HK$ millions?', ['16 + 4 − 11 − 8 + 5 = 6.', '16 − 4 − 11 + 8 + 5 = 14.', '16 + 4 + 11 − 8 − 5 = 18.'], 0, '折舊是已記賬的非現金費用，要加回。應收和存貨上升佔用現金，應付上升表示部分款項尚未付出，方向為正。'],
      ['What evidence would best test whether the receivables increase is a timing issue rather than deteriorating collections?', ['The year-end cash balance and the number of new orders alone.', 'The next quarter’s sales budget and the amount of depreciation.', 'Invoice ageing at year-end and subsequent cash collections by customer.'], 2, '賬齡可以分開年尾新單和久未付清的舊單。期後回款可檢驗客戶有否按期付款。應收上升本身不能斷定是哪一種原因。']
    ],
    task: '向董事會寫英文摘要。先交代利潤與現金流方向，再指出兩個主要拖累及下一季應取的證據。',
    model: 'Revenue and net profit rose, but operating cash flow fell from HK$14 million to HK$6 million. The cash flow bridge shows that higher receivables and inventories absorbed HK$19 million, partly offset by higher payables and the depreciation add-back. Late orders could explain some receivables, but the overdue invoices need a separate check. I would request customer-level ageing, post-year-end collections and sell-through on the inventory bought for the campaign.'
  },
  c28: {
    title: '金融數字｜同一報表的基點、相對變動與實際宗數',
    setup: "A payment company’s analyst must correct a fictional dashboard before an overseas call. Its average service fee rose from 2.40 percent to 2.70 percent. One draft calls that an increase of 0.30 percent and another labels it a 30-basis-point rise. The team wants wording that makes the denominator explicit. It also wants to distinguish a change in the fee rate from a change in the total amount of fees earned. The dashboard does not give the transaction values on which the fee is charged.\n\nSeparately, payment attempts increased from 10,000 to 12,400. The completion rate fell from 95.0 percent to 93.5 percent, measured on all attempts in each period. The operations lead says fewer payments must have completed because the rate declined. The commercial lead argues that higher volumes can offset a slightly lower rate. For this exercise, the percentages are exact and an attempt cannot complete more than once. The chair asks the analyst to read out the key figures and state one thing the dashboard cannot establish.",
    vocabulary: [
      ['a 30-basis-point increase', '變動 0.30 個百分點，單位是基點而非相對百分比。'],
      ['an increase of 12.5 percent relative to the original rate', '以原費率為分母所計出的相對升幅。'],
      ['the number of completed payments', '成功宗數，與成功宗數除以總嘗試次數得出的完成率不同。']
    ],
    questions: [
      ['Which description of the rate movement is correct?', ['Up 0.30 percentage points, or 30 basis points, equivalent to a relative rise of 12.5 percent.', 'Up 0.30 percent relative to the original rate, equivalent to 3 basis points.', 'Up 12.5 percentage points, equivalent to 30 basis points.'], 0, '2.70% − 2.40% = 0.30 個百分點 = 30 基點。相對變幅為 0.30 ÷ 2.40 = 12.5%。'],
      ['How did the number of completed payments change?', ['It fell by 1.5 percent because the completion rate fell by 1.5 percentage points.', 'It rose from 9,500 to 11,594, an increase of 2,094.', 'It rose from 9,500 to 11,780 because both periods use the 95 percent rate.'], 1, '原本 10,000 × 0.95 = 9,500。新一期 12,400 × 0.935 = 11,594。完成率下跌與成功宗數增加可同時發生。']
    ],
    task: '在英文電話會議上讀出正確數字，解釋為何完成率下降但成功宗數仍升，以及為何無法推斷總收費。',
    model: 'The average service fee rose by thirty basis points, from two point four to two point seven percent. That is a twelve point five percent rise relative to the original rate. We recorded eleven thousand five hundred and ninety-four completed payments, compared with nine thousand five hundred before. Higher attempt volumes explain how the count could rise while the completion rate fell. We still need the value of the charged transactions to work out the effect on total fee income.'
  },
  c5: {
    title: '股票市場｜市值相同，成交能力可以不同',
    setup: "Two fictional listed companies each have 100 million shares outstanding and a last traded price of HK$8.40. Their market capitalisations are therefore equal. In Company A, 30 million shares are available for trading by public investors. In Company B, that figure is 75 million. A dealer wants to explain why the two companies’ equal market values do not tell a client how easily a six-figure order can be executed.\n\nOn a simplified, frozen order book, A shows 20,000 shares offered at HK$8.42 and another 80,000 at HK$8.47. B shows 100,000 shares offered at HK$8.42. Assume the shares and prices stay available while the order executes, there are no comparator fees, and the buyer takes the cheapest displayed offers first. Actual orders can face changes or cancellation of quotes. The dealer must explain the difference between the last traded price, a displayed offer and the average execution price. The compliance reviewer also asks the team to avoid treating public float as a guarantee of execution capacity at any one instant.",
    vocabulary: [
      ['shares outstanding', '已發行並由股東持有的總股數，可用來計市值。'],
      ['free float', '可供公眾買賣的股數或比率，與當前掛盤股數不同。'],
      ['volume-weighted average execution price', '把每段成交價按該段成交股數加權，反映整張單平均成本。']
    ],
    questions: [
      ['In the frozen order book, what average price would the buyer pay for 100,000 shares of Company A?', ['HK$8.42, because the whole order uses the cheapest displayed offer.', 'HK$8.46, after weighting both offers by shares filled.', 'HK$8.445, the unweighted average of the two quotes.'], 1, '20,000 × 8.42 + 80,000 × 8.47 = 846,000。總成交額除 100,000 = 8.46。不能把兩個報價各當一半。'],
      ['What can the dealer infer from the figures without overclaiming?', ['A’s smaller float guarantees a wider spread during every trading session.', 'Equal market capitalisations imply identical execution costs.', 'B had greater displayed depth at HK$8.42 in this snapshot, while future liquidity still needs checking.'], 2, '這刻 B 在 8.42 有 100,000 股，A 只有 20,000 股。市值和流通股是存量，掛盤則可能改變，要分開表達。']
    ],
    task: '用英文回覆客戶。交代兩家市值、A 的平均成交價與 B 的盤面差別，注明哪些結論只在此快照成立。',
    model: 'Both companies have a market capitalisation of HK$840 million at the last trade. That figure does not describe current order-book depth. In the frozen snapshot, 100,000 shares of A would average HK$8.46, while B displayed that full quantity at HK$8.42. The cheaper displayed execution for B holds only if the quotes remain available. I would check live depth and the order limit before estimating the cost of a new trade.'
  },
  c6: {
    title: '股票估值｜市盈率低，先核對盈利口徑',
    setup: "Two fictional distributors are being compared for an internal research note. Atlas trades at HK$24 per share and reported earnings of HK$3.00 per share. Its earnings include a one-off property disposal gain of HK$1.20 per share. For this simplified exercise, assume the gain is already stated after tax and can be removed directly from reported EPS. Beacon trades at HK$30 and reported earnings of HK$2.50 per share. Its finance team reported no comparable disposal gain. The first draft calls Atlas cheaper because its reported price-to-earnings ratio is lower.\n\nAtlas paid an annual dividend of HK$0.90 per share, and Beacon paid HK$1.20. The team compares historical yields and notes that both payouts are subject to change. A senior analyst asks whether excluding the gain proves that Beacon is the better investment. She wants the conclusion limited to the adjustment made, because there is no information about future growth, debt maturity or earnings stability. She also wants to distinguish the lack of a disclosed adjustment at Beacon from evidence that its earnings are sustainable.",
    vocabulary: [
      ['trailing earnings per share', '按已公布歷史期間計的每股盈利，與預測每股盈利不同。'],
      ['strip out a one-off gain', '先扣除一次性收益，建立更可比較的盈利口徑。'],
      ['historical dividend yield', '歷史每股派息除以指定股價，不代表未來保證收益。']
    ],
    questions: [
      ['What is Atlas’s earnings multiple after excluding the stated disposal gain?', ['8.0 times.', '10.0 times.', 'About 13.3 times.'], 2, '正常化 EPS = 3.00 − 1.20 = 1.80。24 ÷ 1.80 ≈ 13.3 倍。原先 8 倍只用未調整盈利。Beacon 為 30 ÷ 2.50 = 12 倍。'],
      ['What is the most defensible revision to the note?', ['On the stated measures, Beacon has a lower adjusted comparable P/E and a slightly higher historical yield. Further analysis is needed.', 'Atlas must be cheaper because stock prices should not be compared after an earnings adjustment.', 'Beacon’s 4 percent historical yield shows that its next dividend will be larger than Atlas’s.'], 0, 'Beacon 歷史收益率 1.20 ÷ 30 = 4%，Atlas 為 0.90 ÷ 24 = 3.75%。調整後倍數排名逆轉。未有增長及負債資料，不能推為投資質素排名。']
    ],
    task: '給研究主管寫一段英文估值備註，指出為甚麼排名逆轉、比較采用哪個口徑，以及需要甚麼資料才能作進一步判斷。',
    model: 'Atlas appears cheaper on reported earnings at eight times, but its EPS includes a HK$1.20 disposal gain. Excluding that gain raises its multiple to about 13.3 times, compared with Beacon’s 12 times reported EPS. Beacon’s historical dividend yield is also slightly higher. I would describe the multiple comparison as provisional until we check Beacon’s earnings for other unusual items, then assess sustainable growth, leverage and the cash backing of both payouts.'
  },
  c30: {
    title: '公司行動｜供股後價差、權利價值及攤薄',
    setup: "A fictional company has 100 million shares outstanding and trades at HK$6.00 before a one-for-four rights issue at HK$4.00 per new share. For the textbook calculation, assume all rights are taken up, no other news affects the price, there are no fees and the old shares and new shares carry the same economic rights. An existing shareholder holds 4,000 shares. An operations colleague says that a theoretical drop in the share price after the rights detach represents an immediate loss to that shareholder. Another colleague points out that the rights are a separate benefit, assuming the shareholder can use or sell them.\n\nThe training note must distinguish the theoretical ex-rights price from an actual market price. It must also explain the difference between paying to take up rights, selling transferable rights, and doing neither. Assume the rights in this exercise are transferable. The account manager asks for customer-facing wording that states the number of new shares available and what would happen to the ownership percentage if the client lets the rights lapse while the issue is otherwise fully subscribed.",
    vocabulary: [
      ['a one-for-four rights issue', '每持有四股舊股可按指定價格認購一股新股，並非免費派股。'],
      ['theoretical ex-rights price', '按供股條款推算權利分離後股價，供比較之用，並非市場保證成交價。'],
      ['let the rights lapse', '在期限前沒有行使或出售權利，讓權利到期失效。']
    ],
    questions: [
      ['What is the theoretical ex-rights price and how much is one entitlement to buy a new share worth in this model?', ['HK$5.00 and HK$1.00.', 'HK$5.60 and HK$1.60.', 'HK$5.60 and HK$0.40.'], 1, '(4 × 6 + 1 × 4) ÷ 5 = 5.60。可用 4 元認一股價值 5.60 元的新股，所以每份對應一股新股的權利值 1.60。0.40 是每股舊股的理論價格下降。'],
      ['What happens if the investor does nothing and the issue is fully subscribed?', ['They still hold 4,000 shares, but their ownership percentage falls by 20 percent relative to their former percentage.', 'They automatically receive 1,000 shares but pay for them at HK$5.60.', 'Their holding is diluted by 25 percentage points.'], 0, '供股後全公司由 100 百萬變 125 百萬股。4,000 ÷ 125 百萬是原 4,000 ÷ 100 百萬的 80%。這是相對減少 20%，不是 20 個百分點。']
    ],
    task: '給持有 4,000 股的客戶寫英文解釋。列出可認購股數和款額，以及出售或不處理權利的分別，提醒查實際期限。',
    model: 'Your 4,000 shares give you the right to subscribe for 1,000 new shares at HK$4 each, for a total of HK$4,000. In this example, the rights can also be sold while they are transferable. If you let them expire and the issue is fully subscribed, your share count stays the same but your percentage ownership falls. The theoretical ex-rights price of HK$5.60 is a calculation. Please check the actual dealing price and instruction deadlines.'
  },
  c38: {
    title: '港股實務｜按金追繳是資金問題，與持倉觀點分開',
    setup: "A fictional trading desk is rehearsing how to handle several instructions on a busy morning. A client bought 10,000 shares at HK$20, using HK$100,000 of personal cash and borrowing the remaining HK$100,000 from the broker. The share price is now HK$16. Under the fictional training agreement, account equity is market value minus the loan. The required maintenance ratio is equity divided by the market value of the shares, and the minimum is 40 percent. Ignore interest and fees. Assume any cash supplied for the margin call immediately reduces the loan balance.\n\nThe same client wants to reserve HK$25,000 for an IPO application and asks whether this reservation can count toward the broker’s margin calculation. The practice agreement says only funds applied to the margin loan count for this calculation. The client also asks about shorting another share. The dealer has not yet verified the stock borrow or its rate. The supervisor wants a short call that states the margin shortfall, deals separately with the proposed IPO and short sale, and avoids treating a margin response as a recommendation about the price direction.",
    vocabulary: [
      ['maintenance margin ratio', '用合約指定的維持按金口徑計出的比率。這個案例以賬戶權益除以持倉市值計算。'],
      ['apply cash against the loan balance', '把新增現金用作減低欠券商的本金，與預留現金作其他用途不同。'],
      ['confirm the stock borrow', '核實能否借入股票及條款，與取得賣出報價有別。']
    ],
    questions: [
      ['At HK$16 per share, how much cash would have to be paid against the loan to reach 40 percent under the given assumptions?', ['None, because the client originally supplied half the purchase price.', 'HK$6,400, equal to four percent of the market value.', 'HK$4,000, reducing the loan from HK$100,000 to HK$96,000.'], 2, '市值 160,000，賬戶權益為 60,000，比率 37.5%。要到 40%，權益須達 64,000，差額 4,000。按題設先減貸款餘額。'],
      ['What should the dealer say about the other two instructions?', ['The IPO reservation meets the margin requirement and the short order can proceed at the quoted sale price.', 'The IPO reservation remains separate, and the broker must first confirm borrow availability and charges for the short sale.', 'The IPO reservation automatically increases account equity, but the short should be rejected because of the fall in the first share.'], 1, '練習合約列明只有已用於還款的現金可計入此口徑。借貨可用性和費用未核實，不能把報價當成已可執行的沽空。']
    ],
    task: '用英文作客戶電話覆述。說清按金缺口、價格若再變的影響，以及目前可確認和未能確認的指示。',
    model: 'At HK$16, the holding is worth HK$160,000 and the margin ratio is 37.5 percent under this agreement. Applying HK$4,000 to the loan would bring it to 40 percent at that price. A further price move would change the required amount. The cash set aside for the IPO has not been applied to the loan. I will check borrow availability and charges separately before confirming whether the short instruction can be accepted.'
  },
  c7: {
    title: '債券｜票息率、當期收益率與到期收益率',
    setup: "A fictional company has two years remaining on a fixed-rate bond. It has a face value of HK$1,000, pays a coupon of 4 percent of face value once a year and is quoted at HK$980 immediately after a coupon date. Assume the bond repays its full face value at maturity and all remaining coupons are paid as scheduled. Ignore transaction costs, accrued interest and taxes. An analyst has to explain the quote to a colleague who thinks a four percent coupon means every buyer earns exactly four percent on the price paid.\n\nA research intern also compares it with another bond quoted above its face value. He assumes that a higher price necessarily means a higher expected return. The team lead asks the analyst to list the first bond’s two promised cash flows and then distinguish current yield from the discount rate that makes the present value of those cash flows equal to its price. The lead warns that the latter calculation uses promised payments and cannot predict the return from an early sale or from a missed payment.",
    vocabulary: [
      ['coupon rate', '票息除以面值，發行條款固定後不因二手成交價變動。'],
      ['current yield', '全年票息除以現時價格，只看票息與買入價，不計到期贖回差額。'],
      ['yield to maturity', '使全部承諾現金流現值等於現價的折現率，依賴按時足額還款的假設。']
    ],
    questions: [
      ['Which description fits the first bond at the quoted price?', ['Coupon 4.00 percent; current yield about 4.08 percent; yield to maturity about 5.08 percent.', 'Coupon about 4.08 percent; current yield 4.00 percent; yield to maturity below 4 percent.', 'All three measures are 4 percent because the coupon is fixed.'], 0, '每年收 40 元，40 ÷ 980 ≈ 4.08%。到期收益率 y 使 40 ÷ (1+y) + 1,040 ÷ (1+y)² = 980，約 5.08%。980 買入、1,000 償還的差額也計入。'],
      ['Which fact would require changing the realised return calculation rather than merely restating the coupon rate?', ['The bond’s original face value was HK$1,000.', 'The investor sells after one year at an unknown market price.', 'The scheduled annual coupon remains 4 percent of face value.'], 1, '一年後出售時只會收已到手的票息和實際賣價。第二年承諾給當時持有人，不能沿用兩年期現金流來計實收回報。']
    ],
    task: '用英文向新同事說明第一年、第二年的現金流，區分收益率的用法，再解釋提前出售會改變甚麼。',
    model: 'There are two promised payments: HK$40 in one year, then HK$1,040 at maturity. The four percent coupon is calculated on face value. At a price of HK$980, current yield is about 4.08 percent. Yield to maturity is higher, at about 5.08 percent, because it includes repayment above the purchase price. If the bond is sold early, we must work with the coupons received and the actual sale price to calculate the return.'
  },
  c41: {
    title: '進階債券｜利率衝擊、凸性及提前贖回',
    setup: "Two fictional bonds are being compared in an interest-rate risk meeting. Both are quoted at 100. Bond A cannot be called early. Its modified duration is 3.0 and its conventional convexity is 18. Assume a parallel shift in its yield and use the duration-convexity approximation: proportional price change equals minus duration times the yield change, plus one half of convexity times the squared yield change. Enter a 100-basis-point move as 0.01. The price is a clean quote and the exercise excludes any passage of time or spread movement.\n\nBond B can be called by the issuer. A separate scenario model gives its price as 101.50 when yields fall by 100 basis points and 97.00 when yields rise by 100 basis points. These are model outputs under fixed exercise assumptions, not market guarantees. An analyst initially says the two bonds should rally by the same amount because their starting prices match. The risk manager asks her to quantify A’s two stress values and explain why B’s response can be different when falling rates make refinancing attractive.",
    vocabulary: [
      ['a parallel yield shift', '整條利率曲線各年期以同一幅度移動的假設。'],
      ['the convexity adjustment', '用變幅平方修正只用存續期估算的直線價格變化。'],
      ['upside capped by call risk', '跌息有利債價時，發行人提前收回債券的可能性可限制升幅。']
    ],
    questions: [
      ['With the given approximation, what is Bond A’s price after yields rise by 100 basis points?', ['97.00.', '97.09.', '96.91.'], 1, '存續期部分為 −3 × 0.01 = −0.03，凸性修正為 0.5 × 18 × 0.01² = 0.0009。合計 −2.91%，即由 100 降至 97.09。'],
      ['What does the falling-rate comparison illustrate?', ['A and B both gain 3.09 because matching initial prices determine matching sensitivities.', 'A gains 1.50, while B gains 3.09 because the call provides an extra gain to the holder.', 'A reaches about 103.09 and B reaches 101.50, consistent with the call limiting B’s upside in that scenario.'], 2, 'A 利率下跌時一階效果 +3%，凸性仍加 0.09%。B 模型只升 1.50。跌息時較有誘因再融資，但實際會否提前贖回仍取決於條款與成本。']
    ],
    task: '為風險會議準備英文簡報。報兩個利率情境，解釋可贖回債券為何非對稱，指出一項會影響模型的條件。',
    model: 'Under a 100-basis-point rise, the non-callable bond falls to about 97.09. An equivalent fall lifts it to about 103.09. The callable bond rises only to 101.50 in the falling-rate scenario, consistent with the issuer having a greater incentive to refinance. These are estimates under separate model assumptions, not executable prices. I would also test a non-parallel rate move and changes in the issuer’s credit spread before comparing the positions.'
  },
  c31: {
    title: '貨幣市場與證券化｜利差能補多少，保護層能承受多少',
    setup: "The treasury team of a fictional company has HK$2 million available for 90 days. It compares an illustrative 90-day bill at an annualised simple yield of 3.30 percent with 90-day unsecured commercial paper at 3.85 percent. Both yields use 90 days over a 360-day year. For the income comparison, assume both pay as promised and ignore fees. The operations manager expects a project payment on day 60 and asks what would happen if the company needed the cash early. The higher-yielding paper has fewer active dealers in this exercise. There is no committed resale price.\n\nThe same meeting studies a separate HK$10 million securitised receivables pool. A HK$400,000 junior layer absorbs principal losses before they reach the senior layer. Ignore interest and recoveries in the example. A stress scenario puts pool losses at 6 percent. A junior analyst argues that the first-loss cushion makes the senior layer immune to any plausible loss. The treasurer wants the incremental paper income and the loss transferred to the senior layer calculated independently.",
    vocabulary: [
      ['a 55-basis-point yield spread', '兩項工具以同一報價和年化口徑比較時的收益率差。'],
      ['unsecured commercial paper', '以發行人信用為基礎的短期票據，未有指定資產作抵押。'],
      ['absorbs the first losses', '較次級的一層先承擔資產池損失，超過該層後才傳到較優先的一層。']
    ],
    questions: [
      ['How much additional promised income does the commercial paper offer over 90 days?', ['HK$2,750.', 'HK$11,000.', 'HK$19,250.'], 0, '價差 3.85% − 3.30% = 0.55 個百分點。2,000,000 × 0.0055 × 90/360 = 2,750 元。以年化差直接乘本金會漏了期限。'],
      ['What principal loss reaches the senior layer in the stated stress case?', ['HK$600,000, because the senior layer takes all pool losses.', 'HK$200,000, after the junior layer absorbs HK$400,000.', 'Zero, because senior claims are always protected by the first-loss layer.'], 1, '10,000,000 × 6% = 600,000 元損失，扣掉先行吸收的 400,000 元，餘下 200,000 元到優先層。']
    ],
    task: '向財資主管用英文報告票據多出的利息、預計第 60 天可能缺現金，以及優先層壓力測試結果。',
    model: 'The commercial paper offers HK$2,750 more in promised income over 90 days. Before valuing that pickup, I would confirm how much cash we need on day 60 and what executable resale quotes are available. The extra income is conditional on payment as promised. The securitisation is a separate calculation. A six percent pool loss is HK$600,000 and exceeds the junior layer’s HK$400,000 protection, so HK$200,000 would reach the senior layer in this stress.'
  },
  c24: {
    title: '信貸與貿易融資｜現金償債力與單據核對',
    setup: "A fictional components distributor requests a term loan and a separate trade-finance line. The credit team estimates HK$24 million of annual cash available to service debt in its base case. The proposed annual principal and interest payments are HK$18 million. Under a downside case, a big buyer pays more slowly and available cash falls to HK$19 million. Debt payments are held constant. The lender’s fictional internal threshold requires debt service coverage of at least 1.20 times in that downside case. Ignore timing differences within the year for the ratio calculation, but note that payment dates still matter for liquidity.\n\nFor the trade line, the parties propose a documentary credit requiring an invoice and a transport document with the same shipment date. At review, the two dates differ by one day. The supplier says the goods arrived safely. An analyst asks whether a satisfactory delivery is enough to assume the documents meet the stated condition. The credit manager wants two independent work streams: one for the borrower’s repayment capacity and another for verifying the trade documentation before processing.",
    vocabulary: [
      ['cash available for debt service', '可實際用於繳付利息和歸還本金的現金。報表盈利本身不等同可用現金。'],
      ['debt service coverage ratio', '以可償債現金除以該期應付本息的倍數。'],
      ['a discrepancy in the documents', '單據彼此或與規定不符，跟貨品有否安全抵達是不同的檢查。']
    ],
    questions: [
      ['Does the proposed debt service meet the fictional downside threshold, and what is the greatest annual debt service that meets it?', ['Yes. The downside ratio is 1.33 times and the limit is HK$20 million.', 'No. The downside ratio is around 1.06 times and the limit is about HK$15.83 million.', 'No. The downside ratio is 0.79 times and the limit is HK$19 million.'], 1, '下行情境 19 ÷ 18 ≈ 1.06 倍，低於 1.20 倍。維持至少 1.20 倍時，本息上限 = 19 ÷ 1.20 ≈ 15.83 百萬元。'],
      ['What should the trade team report on the stated shipment condition?', ['The transport document is unnecessary if the supplier confirms delivery.', 'The two dates can be treated as identical because they are only a day apart.', 'There is a document discrepancy that requires clarification under the stated terms.'], 2, '案例條款要求兩份單據日期相同，收貨本身未更正日期差異。應交由負責同事按該安排查清，而不是自動視為合格。']
    ],
    task: '寫一封英文內部短郵件，提出可覆核的償債測試結果，並獨立地交代貿易組需跟進的問題。',
    model: 'The base case covers annual debt service 1.33 times. In the downside it falls to about 1.06, below our exercise threshold of 1.20. Annual debt service would need to be no more than approximately HK$15.83 million at that cash level. I would check the timing of receipts and instalments before proposing any revision. Separately, the shipment dates do not match as required. Please refer the documents to the trade team for clarification before processing.'
  },
  c8: {
    title: 'ETF、基金與 REIT｜成交溢價與派息的解讀',
    setup: "A fictional investment committee reviews three ways to obtain a market exposure: an index ETF, an open-ended fund with the same benchmark, and a listed property trust. The ETF shows a net asset value of HK$100 per unit while units trade at HK$101. Assume the NAV is current and directly comparable with the quoted price. The team runs an illustration in which the NAV stays at HK$100 and the unit price returns to HK$100 before any distribution. Fees and trading charges are ignored. An analyst suggests the ETF must produce the same realised return as its underlying assets because it follows an index.\n\nThe open-ended fund would execute under its terms at its next calculated NAV. The property trust paid HK$0.60 per unit over the previous year and trades at HK$10. A colleague calls that a six percent guaranteed annual return. The trust’s notice says one large lease ends soon and the future distribution is not yet declared. The committee asks the analyst to distinguish the instruments’ quoted figures, explain the position of an ETF buyer who pays a premium, and identify what should be checked about future trust income.",
    vocabulary: [
      ['trade at a premium to NAV', '成交價高於每單位資產淨值，溢價以 NAV 為比較基準。'],
      ['premium compression', '相對資產淨值的溢價收窄。即使資產價值不變，買入者仍可能虧損。'],
      ['trailing distribution yield', '過往一段期間的每單位派息除以指定市價，不是已承諾的未來總回報。']
    ],
    questions: [
      ['What return would the ETF buyer realise in the illustration if they sold at HK$100 after buying at HK$101?', ['Zero, because the NAV stayed at HK$100.', 'Minus 1.00 percent, because the initial premium was 1 percent of NAV.', 'About minus 0.99 percent, because the HK$1 loss is divided by the HK$101 purchase price.'], 2, '資產淨值、溢價和投資者回報要用對分母。溢價 = 1 ÷ 100 = 1%，實收價格回報 = (100 − 101) ÷ 101 ≈ −0.99%。'],
      ['Which statement is supported about the property trust?', ['Its trailing distribution yield is 6 percent, while future income needs separate analysis.', 'Its future total return is guaranteed to be 6 percent because the past distribution is known.', 'Its 6 percent is a NAV discount and can be compared directly with the ETF premium.'], 0, '0.60 ÷ 10 = 6%，這是過往派息收益率。要了解下一期現金收入，需要查到期租約、重租條件和派息安排。']
    ],
    task: '向委員會交一段英文簡報，說明 ETF 的買價帶來哪項額外風險，並回答「Is the property trust’s six percent locked in?」。',
    model: 'At HK$101, the ETF trades one percent above the stated NAV. If the premium disappears with NAV unchanged and we sell at HK$100, our price return is about minus 0.99 percent. Trading cost and execution timing should be checked for both index vehicles. The property trust’s six percent is based on distributions already paid, so it is not locked in. I would review lease expiry, expected rental income and the next distribution announcement.'
  }
};
