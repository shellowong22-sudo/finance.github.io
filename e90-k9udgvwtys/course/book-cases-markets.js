// Original fictional cases for the existing markets and valuation chapters.
const BOOK_CASES_MARKETS = {
  c25: {
    title: "另類投資｜帳面增值與可動用現金",
    setup: `The finance committee of an education charity is reviewing two alternatives. It committed HK$10 million to a closed-end private equity fund. The manager has called HK$4 million and returned HK$1 million to the charity. Its latest quarterly statement shows a remaining net asset value of HK$4.6 million, after fund-level fees. Assume distributions cannot be recalled and that no amount of the commitment has been cancelled. Most of the remaining value is attributed to two businesses. Neither has received an offer since the last valuation.

The charity also has a holding in an open-ended hedge fund. Its agreement normally allows quarterly redemptions with advance notice, but the fund can limit withdrawals on a dealing date. The treasurer wants HK$3 million available in four months for a building payment. One trustee points to the private equity fund’s total value multiple and says the investments will cover it. The operations team must prepare a cash forecast and find out what happens if a new call coincides with a limited redemption.`,
    vocabulary: [
      ["distribution", "基金實際派給投資者的現金或資產，和期末估值分開記錄。"],
      ["unfunded commitment", "已承諾但尚未被要求繳付的金額，要納入未來流動性預算。"],
      ["redemption gate", "限制某個贖回日可以提取的金額，名義上有贖回日仍可能拿不到全數。"]
    ],
    questions: [
      ["What are the total value multiple and the distributions-to-paid-in multiple?", ["1.40× and 1.15×", "1.40× and 0.25×", "1.15× and 0.10×"], 1,
        "以已繳的 400 萬作分母。總價值倍數是 (100 萬已派款＋460 萬剩餘估值) ÷ 400 萬 = 1.40 倍，已派款倍數是 100 ÷ 400 = 0.25 倍。460 萬是剩餘帳面估值。"],
      ["Which assumption should the cash forecast explicitly stress?", ["One fund requests more capital while the other limits withdrawals.", "The charity can always withdraw the remaining private equity NAV.", "The building payment can be covered by the unrealised gain alone."], 0,
        "尚未繳付的承諾為 1,000 萬 − 400 萬 = 600 萬。若資本通知與贖回限制同時發生，可用現金會雙向受壓。報告中的剩餘估值不能直接當作四個月內可動用的款項。"]
    ],
    task: "給財務委員會寫簡短英文備忘，分開說明基金表現、四個月內的現金需要，以及需要向兩個基金經理核對的資料。",
    model: "The private equity holding shows a 1.40× total value multiple, but only HK$1 million has been distributed. The remaining NAV is a valuation and should not be assumed available for the building payment. Please confirm the uncalled commitment, likely timing of further calls and the hedge fund’s notice deadline and redemption limits. The cash forecast should include a scenario in which a capital call arrives before a restricted redemption. If verified liquid resources cannot cover both obligations, we need a separate funding plan."
  },
  c9: {
    title: "外匯與商品｜把兩種價格風險分開",
    setup: `A fictional cable manufacturer in Hong Kong must pay a US supplier for 50 tonnes of copper in three months. The contract fixes the quantity but sets the US dollar price per tonne on the delivery date. The company sells the cable locally in Hong Kong dollars. At the planning meeting, copper is USD 8,100 per tonne and USD/HKD is 7.80. Management uses those figures as its initial HKD budget and considers a forward purchase of USD 405,000 at HKD 7.81 per dollar. The team assumes the forward matures on the invoice date and ignores fees.

Suppose the delivery-date copper price is USD 8,500 per tonne and the exchange rate is HKD 7.86 per dollar. A buyer says the firm has locked the full invoice cost because the forward quantity matched the original estimate. The treasurer asks the analyst to show how much currency still has to be bought at spot and to explain how the picture changes if the copper price falls before delivery.`,
    vocabulary: [
      ["base currency", "貨幣對前面的一種貨幣。USD/HKD 7.80 指一美元等於 7.80 港元。"],
      ["open exposure", "尚未被對沖或超出原定對沖額的風險金額。"],
      ["overhedge", "對沖名義額超出實際需要，例如商品價下跌令發票所需美元減少。"]
    ],
    questions: [
      ["How many US dollars must the company buy at spot under the scenario?", ["USD 15,000", "USD 25,000", "USD 20,000"], 2,
        "實際發票為 50 × 8,500 = USD 425,000。遠期只提供 USD 405,000，差額 USD 20,000 要按即期匯率買入。"],
      ["What is the HKD cost of the invoice, including the forward settlement?", ["HKD 3,320,250", "HKD 3,162,000", "HKD 3,340,500"], 0,
        "遠期部分 405,000 × 7.81 = HKD 3,163,050，即期部分 20,000 × 7.86 = HKD 157,200，合計 HKD 3,320,250。全數按即期買美元才是 425,000 × 7.86 = HKD 3,340,500。"]
    ],
    task: "用英文向採購主管解釋現有遠期鎖定的金額，交代尚未鎖定的風險，並說明銅價下跌時要檢查甚麼。",
    model: "The forward fixes the exchange rate on USD 405,000, the invoice amount estimated when the hedge was booked. At USD 8,500 per tonne, we would owe USD 425,000 and buy the remaining USD 20,000 at spot. Copper price risk therefore still affects our HKD cost. If the copper price falls, the forward may deliver more dollars than the invoice requires. We should check the revised payable and settlement dates before changing the hedge or making plans for any surplus dollars."
  },
  c10: {
    title: "期貨與遠期｜比較基差和補按金壓力",
    setup: `A coach operator estimates it will buy 50,000 litres of fuel in June. It buys five futures contracts, each representing 10,000 litres, at a futures price of HK$2.10 per litre. The contracts reference a wholesale fuel index. The operator will instead pay a supplier quote that includes local delivery costs. For this exercise, the futures are closed at the same time as the physical purchase. At that time, the supplier quote is HK$2.38 and the futures price is HK$2.31. Ignore commissions and interest on cash balances.

During May, the futures price briefly falls to HK$1.90. The clearing broker settles futures gains and losses daily, so the operator must be ready to meet the cash outflow even if the position later recovers. A bank offers a bilateral forward linked to the supplier’s reference, with settlement at maturity under the proposed terms. The finance team wants to compare price tracking, interim liquidity and counterparty terms before choosing an instrument for future purchases.`,
    vocabulary: [
      ["basis risk", "實貨價格與對沖工具的價格差可能改變，對沖後仍有剩餘價格風險。"],
      ["variation margin", "依每日市價變化結算的款項。最終對沖有盈利，期間仍可能要先付錢。"],
      ["matching reference", "兩份合約以相同價格指標計算，還需要核對結算日、數量及條款。"]
    ],
    questions: [
      ["What is the hedge-adjusted fuel cost per litre when the operator closes the futures?", ["HK$2.10", "HK$2.17", "HK$2.59"], 1,
        "買入期貨獲利每公升 2.31 − 2.10 = HK$0.21。實貨成本扣除期貨收益是 2.38 − 0.21 = HK$2.17。期貨價格與供應商報價不同，因此未鎖定在 2.10。"],
      ["What is the cumulative futures cash loss at HK$1.90 relative to entry, before any recovery?", ["HK$20,000", "HK$0", "HK$10,000"], 2,
        "長倉由每公升 2.10 跌至 1.90，每公升累計虧損 0.20。5 張 × 10,000 公升 × 0.20 = HK$10,000。這是期貨浮動結算造成的累計現金流出，最初按金另計。"]
    ],
    task: "以英文向財務總監解釋對沖後每公升成本、期間現金流及比較遠期前必須問銀行的兩個問題。",
    model: "The futures offset HK$0.21 per litre of the supplier’s invoice, leaving an effective cost of HK$2.17 per litre. The residual reflects the difference between the supplier quote and the wholesale index. We would also have needed HK$10,000 in cumulative variation margin at the interim low. Before comparing the proposed forward, I would confirm exactly how its reference follows the supplier quote and check collateral, early termination and counterparty arrangements. A maturity-only settlement would change the timing of cash flows."
  },
  c11: {
    title: "期權入門｜保護性認沽的底價與成本",
    setup: `A trainee analyses a fictional holding of 200 shares bought at HK$48 each. The team buys two European put contracts with a strike price of HK$45. Each contract covers 100 shares. The premium is HK$2 per share, paid at the start. For this case, assume the puts are cash-settled at expiry and have no residual value after settlement. Ignore commissions, dividends and interest. The team can compare outcomes using the original stock purchase and option premium as its combined cost basis.

An intern tells the portfolio committee that the puts guarantee a sale price of HK$45, so the position cannot lose more than HK$3 per share. Another analyst points out that the options pay cash and asks for a table under two expiry prices: HK$37 and HK$50. The analysis must show the stock value, the put payoff and the net profit or loss. The committee also wants the trainee to explain how the expiry date limits the protection.`,
    vocabulary: [
      ["strike price", "合約訂定的行使價。現金結算的認沽按行使價與到期市價的差額計算。"],
      ["option payoff", "合約到期的收益額，尚未扣除已支付的權利金。"],
      ["net position loss", "合併持股盈虧和期權收益，再扣除取得保護所花的權利金。"]
    ],
    questions: [
      ["At an expiry share price of HK$37, what is the combined net loss?", ["HK$1,000", "HK$600", "HK$2,200"], 0,
        "持股每股虧 48 − 37 = 11 港元，認沽每股收益 45 − 37 = 8 港元，權利金每股 2 港元。合計每股 −11＋8−2 = −5 港元，200 股共虧 1,000 港元。"],
      ["At an expiry share price of HK$50, what is the combined net profit or loss?", ["HK$400 profit", "HK$1,000 loss", "Break-even"], 2,
        "持股每股升 2 港元，認沽到期價外，收益是零，最初支付的權利金同樣是每股 2 港元。因此整體剛好打和。"]
    ],
    task: "用英文糾正委員會對「45 港元底價」的理解。解釋結算如何運作、權利金的作用和保障期限。",
    model: "For the covered 200 shares, the expiry payoff offsets the drop below HK$45. The puts are cash-settled, so the holding itself is not sold. Relative to our HK$48 stock entry and HK$2 premium, the combined maximum loss at expiry is HK$5 per share. At a HK$50 expiry price, the stock gain just covers the premium. The analysis applies at this contract’s expiry. Keeping protection beyond that date would require deciding whether to buy new protection and at what cost."
  },
  c12: {
    title: "期權策略｜牛市價差的盈虧與上限",
    setup: `In a classroom simulation, a product team compares buying a call outright with entering a bull call spread. The share trades at HK$100. The team can buy the HK$100 strike call for HK$6.40 per share and sell the HK$110 strike call for HK$2.10. The contracts are European, settle in cash on the same expiry date and cover 100 shares each. Assume the trade is executed at those premiums with no commission. Jordan believes that a modest rise is more plausible than a large one but has not specified how the team would respond if the share rallied well beyond HK$110.

One colleague argues that the short call makes the trade profitable whenever the share finishes above HK$100. Another says the spread should be compared with the outright call across several outcomes because the short call changes both the entry cost and the upside. The discussion is about the expiry diagram. Any early close would instead depend on live bid and ask prices, remaining time and volatility.`,
    vocabulary: [
      ["net debit", "兩邊權利金相抵後，建倉時實際付出的金額。"],
      ["break-even at expiry", "計入最初淨權利金後，到期損益為零時的標的價格。"],
      ["capped upside", "標的再上升也不會再增加到期利潤，因為高行使價的短認購開始抵銷升幅。"]
    ],
    questions: [
      ["What are the expiry break-even price and maximum net profit per contract?", ["HK$100.00 and HK$1,000", "HK$104.30 and HK$570", "HK$106.40 and HK$360"], 1,
        "淨支出每股 6.40 − 2.10 = 4.30。到期打和價 100＋4.30 = HK$104.30。價差最高收益每股 110 − 100 = 10，扣權利金後最高每張 (10 − 4.30) × 100 = HK$570。"],
      ["At an expiry price of HK$108, what is the spread’s net result?", ["HK$160 profit", "HK$800 profit", "HK$370 profit"], 2,
        "低行使價認購每股有 HK$8 價值，高行使價認購到期價外。扣每股淨支出 4.30，乘 100 股，得到 HK$370。HK$160 是單買 100 認購的利潤。"]
    ],
    task: "用英文向同事比較價差與單買認購。解釋何時價差較合適，以及哪一種結果會使短認購成為明顯代價。",
    model: "The spread lowers the entry cost from HK$6.40 to HK$4.30 per share. In the HK$108 expiry scenario, it earns HK$3.70 per share, compared with HK$1.60 for the outright call. In exchange for the lower cost, the spread stops earning additional payoff above HK$110. If the thesis depends on a very large rally, the cap becomes a material trade-off. These comparisons are for expiry. An early exit would require executable prices for both legs."
  },
  c32: {
    title: "期權實戰｜事件方向正確仍可能虧損",
    setup: `A trainee studies an earnings event in a simulated options market. Before the release the share is HK$100. A call and a put both have a strike of HK$100 and the same expiry, three trading days after the announcement. Buying both costs HK$12 per share. One contract of each covers a combined position based on 100 shares. The team expects a large move but has not forecast the direction. It notes that option prices already include expectations about the event.

After the release the share rises to HK$106. The best bids available to sell the two options total HK$10 per share. Implied volatility is lower than before the release. A colleague says the stock is up and the call is in the money, so the position must have a profit. The trainee has to compare selling both legs now with holding to expiry if the share stays at HK$106. Assume the bids are executable for the full position and ignore fees.`,
    vocabulary: [
      ["long straddle", "同時買入相同行使價和到期日的認購與認沽，兩邊權利金都要支付。"],
      ["implied volatility compression", "市場定價反映的不確定性下降，可以令仍未到期的期權跌價。"],
      ["executable bid", "當下賣出實際有機會成交的買價，和螢幕上的中間價不同。"]
    ],
    questions: [
      ["What is the net result if both legs are sold at the stated bids immediately after the release?", ["HK$200 loss", "HK$400 profit", "HK$600 loss"], 0,
        "賣兩腿共收每股 10 港元，最初成本每股 12 港元，100 股合計 (10 − 12) × 100 = −HK$200。此數字按可成交買價計算。"],
      ["What if the share instead stays at HK$106 until expiry?", ["The position loses HK$200.", "The position loses HK$600.", "The position breaks even."], 1,
        "若持有至到期，認購收益每股 106 − 100 = 6，認沽為零。權利金共 12，故整體虧 (12 − 6) × 100 = HK$600。到期打和價是 88 和 112 港元。"]
    ],
    task: "用英文寫一段交接，解釋為何事件後上漲未帶來盈利，並比較即時平倉與持到到期的兩個情境。",
    model: "The upward move gives the call intrinsic value, but the straddle cost HK$12 per share. Closing both legs at the available bids would realise a HK$200 loss. If the stock finishes at HK$106, the combined expiry payoff is HK$6 per share and the loss is HK$600. The difference reflects the remaining time and possible future price moves. We should document the remaining risk and available exit quotes rather than judge success from the direction of the stock alone."
  },
  c23: {
    title: "希臘字母｜拆解價格、波動率和時間的影響",
    setup: `The risk team marks two long call contracts in a model portfolio. Each contract represents 100 shares. The starting delta per share is 0.45 and gamma is 0.03 per HK$1 change in the underlying price. Vega is HK$0.12 per share for each one-percentage-point change in implied volatility. Theta is a loss of HK$0.04 per share for one calendar day. For the exercise, apply these sensitivities at their starting values, with half gamma times the squared price change. Ignore cross-effects and transaction fees.

Over the next day, the underlying gains HK$2 and implied volatility drops three percentage points. The trader wants to explain the difference between the stock effect and the full estimated move. A second team had sold 90 shares when entering the options, to offset starting delta. The committee asks whether the hedge cancels all exposure, and whether the team can rely on the same calculation for a substantially larger move.`,
    vocabulary: [
      ["delta hedge", "以反方向標的倉位抵銷起點的價格敏感度，行情改變後要重新檢視。"],
      ["percentage-point shock", "兩個百分比的絕對差距。波動率由 25% 降至 22% 是跌 3 個百分點。"],
      ["local approximation", "以起點的敏感度估算小幅變動，較大變動要重新定價。"]
    ],
    questions: [
      ["What is the approximate profit on the two unhedged calls?", ["HK$180", "HK$100", "HK$112"], 2,
        "每股的 delta 影響是 0.45 × 2 = 0.90，gamma 修正為 0.5 × 0.03 × 2² = 0.06，vega 為 −3 × 0.12 = −0.36，theta 為 −0.04。合計每股 0.56，乘 200 股為 HK$112。"],
      ["What is the approximate result if the team kept the 90-share short hedge unchanged?", ["HK$68 loss", "Zero because the entry delta was hedged", "HK$112 profit"], 0,
        "90 股短倉遇每股升 HK$2，虧 HK$180，與期權約 HK$112 的盈利合計 −HK$68。短倉抵銷初始 delta，期權仍受曲率、波動率和時間流逝影響。"]
    ],
    task: "寫英文風險交接，拆解未對沖與對沖後的損益，並說明在較大市場衝擊下怎樣重新確認數字。",
    model: "The calls gained approximately HK$112 on the starting sensitivities. The stock move and positive gamma helped, while lower implied volatility and one day of decay reduced the gain. The initial short hedge lost HK$180, leaving about a HK$68 combined loss. The hedge was designed to neutralise the starting delta. It leaves exposure to other factors and may need rebalancing. I would reprice both legs and update the Greeks under a larger shock before using these numbers for risk limits."
  },
  c39: {
    title: "進階衍生工具｜用可成交價驗證平價偏離",
    setup: `A derivatives analyst checks whether displayed prices are consistent across a fictional share and its options. The share midpoint is HK$100, with a bid of HK$99.85 and an ask of HK$100.15. European calls and puts with a common strike of HK$103 and the same expiry have midpoints of HK$8.80 and HK$9.90. The call bid and ask are HK$8.65 and HK$8.95. The put bid and ask are HK$9.75 and HK$10.05. Assume the share pays no dividend before expiry and a cash amount of HK$103 at expiry can be bought or sold today for HK$100.94. Ignore commissions. Check the shares and options on both sides of the market.

At midpoints, a junior analyst sees a difference and proposes buying the synthetic stock and shorting the physical share. A colleague notes that a concurrent futures curve shows a higher back-month futures price. She asks the analyst to isolate what can be tested in the parity calculation rather than read the futures curve as a guarantee of a future spot move.`,
    vocabulary: [
      ["put–call parity", "在明確股息、融資及合約條件下，同到期日及行使價的認購與認沽應符合的價格關係。"],
      ["synthetic stock", "同條款的長認購加短認沽，再加可於到期支付行使價的現金組合，複製無股息標的的到期價值。"],
      ["execution friction", "買賣差價、借貨或融資等實際成本，使中間價偏離未必可以交易。"]
    ],
    questions: [
      ["How cheap does the synthetic stock appear relative to the physical share at midpoints?", ["HK$1.10 cheaper", "HK$0.94 cheaper", "HK$0.16 cheaper"], 2,
        "中間價合成股價為 8.80 − 9.90＋100.94 = HK$99.84，較實股中間價 HK$100.00 低 HK$0.16。1.10 與 0.94 是兩個差額各自的大小。"],
      ["Which conclusion follows from prices at which the team can trade?", ["The proposed trade locks in HK$0.16 per share.", "Neither direction shows an executable gain.", "Buy physical and sell synthetic for HK$0.29 per share."], 1,
        "買合成倉要付認購賣價、收認沽買價，成本 8.95 − 9.75＋100.94 = 100.14。實股只能以買價 99.85 賣出，差額是 −0.29。反方向賣合成倉所得 8.65 − 10.05＋100.94 = 99.54，仍低於實股買入成本 100.15。"]
    ],
    task: "用英文回覆提出交易的同事。說明表面偏離在哪裏、實際成交後的差額，以及還要核對的執行條件。",
    model: "The midpoint synthetic is HK$0.16 below the cash share. Buying the call at the ask and selling the put at the bid raises the synthetic cost to HK$100.14. The cash bid is only HK$99.85, so the proposed trade would start with a HK$0.29 shortfall per share. The reverse comparison also fails. I would verify that the expiry, dividend assumption and financing terms match, then check borrow availability and simultaneous execution before treating any apparent gap as actionable."
  },
  c13: {
    title: "掉期與結構性票據｜用現金流檢查「鎖定利率」",
    setup: `A fictional firm owes interest on a HK$20 million loan. The loan charges a quarterly reference rate plus 1.20 percentage points. Treasury arranges a swap on the same HK$20 million notional. It pays a fixed 4.00% annual rate and receives the loan’s reference rate. For the classroom example, assume a quarter is exactly one fourth of a year, the reset and payment dates match and principal is not exchanged. The loan and swap initially use a reference rate of 4.80%.

At renewal, the bank offers to change the loan to a different reference without changing the spread. In a stress scenario, the loan’s new rate is 5.10% before the spread, while the swap still receives 4.80%. The bank also illustrates a separate structured note quoting a 6.00% conditional coupon. Under its example terms, the coupon is not paid if a share index ends below a specified level. Treasury must explain what the swap fixes and why the note’s headline coupon does not resolve the change in the loan’s reference.`,
    vocabulary: [
      ["pay-fixed, receive-floating", "掉期中支付固定利率並收取浮息。借款的浮息要和收取的浮息條款相同，才能完整抵銷。"],
      ["notional", "用來計算掉期付款的名義本金。本案例的掉期不交換本金。"],
      ["conditional coupon", "只有合約條件成立才派付的票息，不能視為必定收到的現金。"]
    ],
    questions: [
      ["What is the first quarter’s combined financing cost with matching references?", ["HK$260,000", "HK$240,000", "HK$300,000"], 0,
        "貸款每年 4.80%＋1.20% = 6.00%，掉期每年淨收 4.80% − 4.00% = 0.80%。合併為年率 5.20%，季度支出為 2,000 萬 × 5.20% ÷ 4 = HK$260,000。"],
      ["What is the combined quarterly cost in the changed-reference scenario?", ["HK$260,000", "HK$275,000", "HK$315,000"], 1,
        "貸款變為 5.10%＋1.20% = 6.30%，掉期仍淨收 0.80%。合併年率 5.50%，季度成本為 2,000 萬 × 5.50% ÷ 4 = HK$275,000。多出的 HK$15,000 由不同參考利率的 0.30 個百分點造成。"]
    ],
    task: "用英文向司庫交代新參考利率如何留下風險，並用一句話解釋結構性票據的條件票息為何不宜直接與貸款成本相抵。",
    model: "With matching references, the swap offsets the loan’s floating component and leaves an annualised cost of 5.20%, including the loan spread. In the renewal stress, the loan reference is 30 basis points above the swap receipt, so quarterly cost rises from HK$260,000 to HK$275,000. We should compare the reset conventions and test that spread under several scenarios before changing the loan. The structured note pays a conditional coupon and does not match the timing or reference rate of our borrowing."
  },
  c14: {
    title: "基本面估值｜由呈報盈利還原可比較盈利",
    setup: `A fictional distributor sells for HK$18 per share. Its annual report shows earnings per share of HK$2.40. A broker’s fact sheet describes the shares as trading at 7.5 times earnings. That year included a HK$24 million after-tax gain from selling a surplus warehouse. The company had 40 million weighted-average shares throughout the year. The analyst has also identified recurring technology spending that the company capitalised. For this simplified exercise, treating that spending as an expense would reduce that year’s after-tax earnings by HK$12 million, with no double-counted amortisation. Assume both adjustments are independent.

The apparent peer trades at 11 times reported earnings, but it carries less debt and serves a broader customer base. One colleague proposes rating the distributor as cheaper using the reported multiples. Another wants an adjusted comparison and a sensitivity to lower sales, then a check of whether past operating cash flows support the proposed normal earnings level. The analyst must send a short note before an internal valuation discussion.`,
    vocabulary: [
      ["normalised earnings", "按一套說明清楚的假設調整非經常項目及經常成本後的盈利。"],
      ["capitalised spending", "先列入資產的開支。本期損益表可能未反映相關現金流出。"],
      ["comparable multiple", "在相近的業務、風險、期間及盈利口徑下才有比較意義的估值倍數。"]
    ],
    questions: [
      ["What are adjusted EPS and the price-to-adjusted-earnings multiple?", ["HK$1.80 and 10×", "HK$2.10 and about 8.6×", "HK$1.50 and 12×"], 2,
        "售倉收益每股 2,400 萬 ÷ 4,000 萬 = HK$0.60。按題設重列經常開支的影響每股 HK$0.30。調整後每股盈利 2.40 − 0.60 − 0.30 = HK$1.50，股價 HK$18 ÷ 1.50 = 12 倍。"],
      ["What must be checked before interpreting the gap with the peer?", ["Whether the reported transaction gain can be repeated indefinitely.", "Whether both earnings measures use comparable adjustments, and how debt and customer concentration affect risk.", "Whether a higher adjusted multiple always predicts stronger growth."], 1,
        "分銷商用調整後盈利，同行暫時只知呈報盈利，口徑未對齊。加上負債及客戶集中度差異，不能單憑兩個數字判定相對價值。應補調整資料及下行情境。"]
    ],
    task: "撰寫英文估值簡報段落，解釋為何 7.5 倍改為 12 倍，再列出比較同業前應驗證的事項。",
    model: "At HK$18 the shares trade at 7.5× reported earnings. Excluding the warehouse gain and treating the recurring technology cost as an expense reduce our adjusted EPS to HK$1.50, implying 12×. The peer’s 11× is based on reported earnings, so the comparison is incomplete. I would rebuild the peer’s earnings on the same basis and compare cash conversion, customer concentration and debt. A lower-sales sensitivity will show how much of the adjusted valuation depends on stable revenue."
  },
  c40: {
    title: "會計質素｜比較租賃口徑一致的企業價值倍數",
    setup: `A fictional services company has a market capitalisation of HK$240 million, bank debt of HK$105 million, lease liabilities of HK$30 million and excess cash of HK$15 million. Treat excess cash as deductible in both versions of enterprise value. Its reported EBITDA is HK$42 million. This includes a one-off litigation reimbursement of HK$6 million but excludes HK$5 million of recurring software maintenance costs that management capitalised. For the case, treat those costs as an operating expense and assume there are no other adjustments.

The team can use an enterprise value that includes lease liabilities and an EBITDA figure measured before lease rent. A peer comparison instead excludes lease liabilities from enterprise value and uses earnings after annual cash rent. The company’s relevant cash rent is HK$4 million, which is not in reported EBITDA. A colleague divides the lease-inclusive enterprise value by the after-rent denominator. The manager asks for two internally consistent multiples, then wants the cash flow statement reconciled to the way the recurring software cost was recorded.`,
    vocabulary: [
      ["lease-inclusive enterprise value", "企業價值包含租賃負債，須配以同一租賃口徑的盈利分母。"],
      ["one-off reimbursement", "一次性補償，可能抬高本期盈利，要檢查是否有重複性。"],
      ["cash flow reconciliation", "把會計盈利、資產入帳處理與實際現金支付逐項對比。"]
    ],
    questions: [
      ["What is the lease-inclusive multiple using EBITDA before lease rent, after normalising the two items?", ["About 11.6×", "About 8.6×", "About 13.3×"], 0,
        "企業價值 240＋105＋30 − 15 = 360 百萬。租金前調整 EBITDA 為 42 − 6 − 5 = 31 百萬。360 ÷ 31 ≈ 11.6 倍。"],
      ["What is the consistent multiple for the peer comparison that excludes lease liabilities and deducts rent?", ["About 10.6×", "About 12.2×", "About 13.3×"], 1,
        "排除租賃負債後的企業價值 240＋105 − 15 = 330 百萬。以租金後盈利作分母為 31 − 4 = 27 百萬，330 ÷ 27 ≈ 12.2 倍。13.3 倍錯在把含租賃負債的企業價值 360 與租金後分母配對。"]
    ],
    task: "以英文回覆分析主管，交代兩組倍數、各自採用的口徑，及如何檢查經常開支對現金的影響。",
    model: "Normalised EBITDA before cash rent is HK$31 million after removing the litigation reimbursement and charging recurring software maintenance. The lease-inclusive EV of HK$360 million implies 11.6×. On a lease-exclusive basis, EV is HK$330 million and earnings after rent are HK$27 million, giving 12.2×. I would retain both reconciliations in the workbook and use the latter for this peer table. I would also trace the software payment through cash flow and check whether similar costs recur in prior years."
  },
  c29: {
    title: "公司金融｜用敏感度檢驗投資及資金安排",
    setup: `A logistics firm is assessing an automated sorting machine in a classroom simulation. It would pay HK$1.2 million at installation and tie up HK$100,000 of working capital at the same time. The base case yields an incremental after-tax cash benefit of HK$460,000 at the end of each of the next three years. The company expects to recover the working capital and receive HK$150,000 of after-tax resale proceeds at the end of year three. Use a 10% discount rate and assume there are no other project cash flows.

Operations says the first year’s cash benefit could be HK$40,000 lower if training takes longer. The working capital and salvage assumptions would stay the same in that stress. Finance also needs to fund an upcoming cash commitment. An executive points to the undiscounted total benefits and proposes approving the machine and a distribution in the same meeting. The analyst is asked to distinguish the project’s economic value from the timing of cash available for either decision.`,
    vocabulary: [
      ["incremental cash flow", "因接受項目而增加或減少的稅後現金流，用於評估投資。"],
      ["working capital release", "項目完結時收回原先佔用的營運資金，按回收時點折現。"],
      ["financing headroom", "扣除已知付款及所需現金儲備後，尚可動用的資金空間。"]
    ],
    questions: [
      ["What is the project’s approximate base-case NPV at 10%?", ["HK$331,800", "HK$131,800", "HK$31,800"], 2,
        "以千港元計，期初流出 1,300，第 1、2 年分別流入 460，第 3 年流入 460＋100＋150 = 710。折現後 460/1.10＋460/1.10²＋710/1.10³ − 1,300 ≈ 31.8 千港元。"],
      ["What changes if the year-one benefit is HK$40,000 lower?", ["NPV becomes about negative HK$4,600.", "NPV rises to about HK$68,100.", "NPV is unchanged if the machine is still sold in year three."], 0,
        "現值減少 40,000 ÷ 1.10 ≈ HK$36,364，由約 HK$31,781 降至約 −HK$4,583。期初資金需要仍是 HK$130 萬，派息前要另做現金壓力測試。"]
    ],
    task: "寫英文投資決策備忘，交代基本及壓力情境，並提出分開審視項目與派息的理由。",
    model: "The base case produces a positive NPV of about HK$31,800, including discounted recovery of working capital and resale proceeds. A HK$40,000 shortfall in the first year’s benefit makes NPV slightly negative. The forecast therefore needs stronger evidence on the training schedule and first-year savings. Regardless of the appraisal outcome, installation requires HK$1.3 million upfront. I would assess the upcoming cash commitment and minimum reserve separately before deciding whether there is room for a distribution."
  },
  c33: {
    title: "投資論點｜把收入預測變成可證偽的假設",
    setup: `A fictional device supplier reported HK$160 million of hardware sales and HK$30 million of subscription revenue in its latest year. December’s recurring contracts represented HK$36 million of annual recurring revenue, or ARR, at the reporting date. For this case, ARR annualises the recurring contract amount in place on that date. It does not include one-off hardware sales. A presentation predicts that consolidated revenue will grow 12% next year and suggests that the December ARR already supports the forecast. Assume, for the analyst’s sensitivity, that hardware revenue remains flat and there are no other revenue streams.

The analyst also checks a renewal tracker. Of 15 customer contracts due for renewal next quarter, 12 have been signed and three remain open. The tracker shows counts, but it does not give contract values or the dates on which revenue starts. A colleague treats the signed count as proof that the forecast is secure. The analyst is preparing a note that separates measured progress, what the valuation appears to require and evidence that would change the thesis.`,
    vocabulary: [
      ["annual recurring revenue", "把某一時點的經常合約金額年化，與下一年度按服務期確認的收入有別。"],
      ["revenue bridge", "列出由已報收入到預測收入的組成變動，例如續約、新客、流失及起算日期。"],
      ["falsifiable thesis", "先訂下哪些營運證據出現時會改變判斷的投資論點。"]
    ],
    questions: [
      ["If hardware sales stay at HK$160 million, how much subscription revenue is needed for 12% total growth?", ["HK$36.0 million", "HK$52.8 million", "HK$42.8 million"], 1,
        "本年總收入 160＋30 = HK$190 百萬。明年目標 190 × 1.12 = HK$212.8 百萬。扣除不變的硬件收入 160，所需訂閱收入為 HK$52.8 百萬。36 百萬 ARR 不是已確認的收入。"],
      ["Which evidence would most directly test whether the required subscription revenue is credible?", ["The share price rising after the forecast is published.", "The number of signed renewals without values or dates.", "A contract-level bridge showing renewal values, start dates, churn and expected new revenue."], 2,
        "12/15 是已簽合約宗數比例，沒有反映金額權重、開始提供服務的日期或新收入。用合約層面的銜接表才能檢查 52.8 百萬假設。"]
    ],
    task: "用英文寫一段研究交接，說明 12% 增長假設需要甚麼、還缺哪些證據，以及看見甚麼結果會下調預測。",
    model: "With flat hardware sales, the 12% group growth forecast requires HK$52.8 million of recognised subscription revenue. December ARR was HK$36 million, a run-rate measure based on contracts in force at that date. I would build a bridge from existing contracts to next year’s revenue, using renewal values, effective dates, churn and realistic new sales. If the three open renewals account for a large share of value, or new contracts start later than assumed, I would reduce the forecast."
  },
  c15: {
    title: "技術分析｜檢查樣本外表現和止蝕滑點",
    setup: `In a simulated study, an analyst tests a moving-average breakout rule. The analyst compares several lookback windows on the same year of data and selects the best result, a twelve percent gain before costs. That rule is then frozen and applied to the following year. It loses two percent after costs. The benchmark gain in that second year is one percent after the same assumed trading costs. Nobody has checked performance against the benchmark in the first year.

The team also inspects a single transaction from the simulation. It bought 400 shares at HK$50 and entered a stop-market sell with a trigger of HK$49.50. After a gap down, the order filled at HK$48.80. Round-trip fees for the transaction were HK$8. One colleague wants to cite the planned stop loss as the actual loss in a risk report. Another asks the desk to evaluate whether the rule performed outside the period used to choose it and to document how the next simulation should handle gaps and execution costs.`,
    vocabulary: [
      ["out-of-sample test", "用未參與選定規則的資料驗證同一規則，測試期間不重新挑選參數。"],
      ["stop trigger", "觸發交易指令的價格。止蝕市價單觸發後按可成交價格執行。"],
      ["slippage", "實際成交價偏離預期價格，跳空及流動性不足時差額可能較大。"]
    ],
    questions: [
      ["What was the realised loss on the 400-share trade, including fees?", ["HK$208", "HK$488", "HK$280"], 1,
        "實際每股虧 50 − 48.80 = HK$1.20。400 股共 HK$480，再加 HK$8 = HK$488。若成交在觸發價才是 HK$208，滑點令結果多虧 HK$280。"],
      ["How should the two yearly results be reported?", ["The first-year result proves the selected rule is reliable.", "Average the twelve percent and negative two percent to obtain an unbiased expected return.", "The rule was selected on the first year and underperformed the benchmark by three percentage points out of sample after costs."], 2,
        "首年用來挑選參數且未扣費，結果可能有選擇偏差。次年在固定規則、相同成本假設下，規則 −2% 對比基準＋1%，落後 3 個百分點。"]
    ],
    task: "以英文交代給風險主管，列出樣本外結果、真實成交損失，以及下一輪測試要事先定下甚麼。",
    model: "The first year was used to choose the rule, so its best gross return is a development result. In the following year the frozen rule lost 2% after costs, three percentage points behind the benchmark. The gap-down example also produced a HK$488 loss including fees, compared with HK$208 if the stop had filled at the trigger. For the next simulation, I would predefine the rules, cost model, benchmark and treatment of gaps, then run a fresh holdout period."
  }
};
