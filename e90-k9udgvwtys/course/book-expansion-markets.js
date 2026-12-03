// Original teaching chapters, fictional cases and reproducible calculations.
const BOOK_EXPANSION_MARKETS = [
  {
    id: "c43", part: 7, lv: 3,
    zh: "貨幣市場、國庫券與回購融資",
    t: "Money Markets, Treasury Bills and Repo",
    sub: "Compare yields on the same basis and model collateral calls",
    kw: [
      ["Treasury bill", "國庫券"], ["face value", "面值"], ["discount yield", "貼現收益率"],
      ["repurchase agreement (repo)", "回購協議"], ["haircut", "抵押品折扣率"],
      ["variation margin", "變動保證金"], ["rollover risk", "續期融資風險"]
    ],
    sec: [
      ["From face value to cash invested", "A Treasury bill promises its face value at maturity and usually pays no interim coupon. If it is bought below par and held to maturity, the difference between face and purchase price is the investor’s gross gain. Under the US bill discount convention, price equals face value multiplied by [1 − discount yield × days ÷ 360]. The quoted discount yield uses face value as its denominator. To compare that investment with a deposit quoted on simple ACT/360, divide the gain by the actual price and multiply by 360 divided by days. Write down the cash dates, denominator and day-count convention before comparing prices. A higher headline yield may compensate for a longer cash lock-up."],
      ["Cash legs, haircuts and price moves", "Under a repurchase agreement, the borrower of cash sells securities on the opening leg and agrees to buy equivalent securities back later. Economically, the paired transactions resemble collateralised borrowing. The cash lender sees the same transaction as a reverse repo. With a 2% haircut applied to collateral market value, eligible securities worth $100 provide $98 of cash. Interest is calculated on that $98 using the agreed day-count convention. Changes in collateral value can create a variation margin requirement under the contract. Timing, eligible substitution, thresholds and minimum transfer amounts determine the actual cash or securities movement."],
      ["Build a funding ladder", "A funding ladder groups cash receipts, outflows and maturities by date and currency. Record confirmed cash separately from expected proceeds, show how much collateral is unencumbered and identify overnight borrowing used against longer assets. A desk that can reprice overnight has rollover risk even when holding a high-quality Treasury bill. Stress higher haircuts, lower collateral prices, a missed settlement and a rejected substitution independently. Reconcile securities with the custody statement, then agree ownership and escalation times with cash operations. A lower funding rate is useful only within the available credit lines, liquidity buffers and settlement windows."]
    ],
    case: {
      title: "回購融資｜利率以外的抵押品缺口",
      setup: "A dealer finances USD 25 million of eligible securities for seven days through a repo at 4.20% simple ACT/360. The cash lender applies a 2% haircut to collateral market value. At the end of day two the securities are marked at USD 24.5 million. The treasury analyst tests the shortfall against the initial cash advanced, ignoring accrued interest, margin thresholds and transfer minimums for this exercise. Both teams agree to keep the same haircut. The desk proposes rolling the funding twice because the assets are expected to be sold in three weeks. The backup facility remains unconfirmed.",
      vocabulary: [["cash advanced", "回購第一段實際用抵押品換得的款項。"], ["margin shortfall", "按協定折扣重估後，抵押品可支持的資金低於現有貸款的差額。"], ["backup facility", "原融資不能續期時可動用的備用融資額度，須先確認條款及可用性。"]],
      questions: [
        ["How much cash is advanced, and what is seven-day repo interest?", ["USD 25 million and USD 20,416.67", "USD 24.5 million and USD 20,008.33", "USD 24.5 million and USD 28,583.33"], 1, "現金為 2,500 萬 × 98% = 2,450 萬美元。利息按實收現金計算，即 2,450 萬 × 4.20% × 7 ÷ 360 = 20,008.33 美元。"],
        ["What is the collateral-supported funding shortfall after the mark?", ["USD 490,000", "USD 500,000", "USD 0"], 0, "重估後支持 2,450 萬 × 98% = 2,401 萬美元，較已借 2,450 萬少 49 萬美元。合約的實際保證金通知還要計利息、門檻和交收條款。"]
      ],
      task: "用英文向資金部交代抵押品缺口、續借風險和需要向交收團隊確認的兩項資料。",
      model: "The collateral now supports USD 24.01 million against USD 24.5 million originally advanced. The indicative shortfall is USD 490,000 before contractual adjustments. Please confirm the margin deadline and what collateral we can substitute. The seven-day repo also matures before our expected sale, so I will flag the two roll dates and verify the backup facility before relying on it."
    },
    lab: {
      title: "Normalise bill yield and size a cash placement",
      scenario: "Use USD throughout. Quote the bill on a discount ACT/360 basis and the short cash placement on a simple ACT/360 basis. A separate repo funding quote applies its haircut to market value. Ignore fees and taxes.",
      columns: ["Input", "Amount or quote", "Term"],
      rows: [["Treasury bill", "USD 5,000,000 face at 4.50% discount", "72 days"], ["Cash placement", "Invest the bill’s purchase price at 4.65%", "7 days"], ["Repo funding collateral", "USD 5,000,000 market value, 1% haircut", "Opening leg"]],
      tasks: ["Convert the bill quote to purchase price and simple ACT/360 yield.", "Calculate seven-day cash-placement interest and explain why it cannot lock the 72-day result.", "Can the indicated repo finance the full bill purchase? Quantify any difference."],
      solution: ["Bill price = 5,000,000 × [1 − 0.045 × 72/360] = USD 4,955,000. Simple yield = (45,000 ÷ 4,955,000) × (360 ÷ 72) = 4.5409%.", "Interest = 4,955,000 × 0.0465 × 7/360 = USD 4,480.15. The rate is locked only for seven days, so another 65 days would have to be priced separately.", "Eligible cash = 5,000,000 × 99% = USD 4,950,000. The purchase requires a further USD 5,000 before fees or additional margin."],
      deliverable: "Write a three-sentence cash recommendation naming the comparable yield, the reinvestment dependency and the funding gap.",
      model: "The bill earns 4.5409% on a simple ACT/360 basis. The 4.65% placement leaves 65 days to reprice, so the two rates do not secure the same horizon. If we repo the available collateral, we need another USD 5,000 at settlement and must confirm further margin capacity."
    }
  },
  {
    id: "c44", part: 7, lv: 3,
    zh: "利率曲線、DV01 與掉期對沖",
    t: "Yield Curves, DV01 and Interest Rate Swaps",
    sub: "Value cash flows and hedge curve risk by maturity",
    kw: [
      ["discount factor", "折現因子"], ["spot rate", "零息即期利率"], ["forward rate", "遠期利率"],
      ["par swap rate", "平價掉期利率"], ["receive-fixed", "收固定利率"], ["key-rate DV01", "分期限一基點敏感度"]
    ],
    sec: [
      ["Spot, forward and par describe different objects", "A discount factor is the value today of one unit paid on a future date under the chosen discounting curve. A spot rate describes discounting across the whole period to that date with a stated compounding convention. A forward rate instead describes the implied rate between two future dates. With one curve and a simple year fraction α, the forward equals [D(T₁)/D(T₂) − 1] ÷ α. The par swap rate is the coupon on the fixed leg that makes the swap start with zero value given the model inputs. In a simple single-curve annual example with no initial premium, it is [1 − D(T)] divided by the sum of fixed-leg discount factors. Multi-curve valuations project the floating leg separately."],
      ["Price the sign before the size", "An interest rate swap exchanges interest payments on a notional amount. In a same-currency swap, principal is generally not exchanged. A receive-fixed position typically loses value when the relevant rates rise. A pay-fixed position generally responds in the opposite direction. This chapter uses signed DV01 as the estimated value change for a one-basis-point rise. A central estimate is [V(up 1 bp) − V(down 1 bp)] ÷ 2. Market systems may display DV01 as a positive magnitude or use a fall in rates for the sign convention. Read the risk report label and confirm the sign by bumping the curve."],
      ["Match risk buckets and retest", "A parallel shock moves all rates by the same amount. A curve steepener or flattener changes the gaps between maturities. Key-rate DV01 helps estimate these effects by moving a defined curve node and rebuilding the curve. Calculate residual exposure by currency, tenor and curve; a single number can hide offsetting short- and long-end positions. When hedging bonds with swaps, model changes in credit spreads and the bond-to-swap spread as additional risks. First-order estimates omit convexity and evolving sensitivities, so use full repricing for larger shocks and reconcile the risk numbers with independent valuations."]
    ],
    case: {
      title: "曲線對沖｜總 DV01 降低，扭轉風險仍在",
      setup: "A portfolio has signed key-rate DV01 of USD −9,000 per basis point at two years and USD −21,000 at ten years. A proposed ten-year pay-fixed swap adds USD +17,500 at ten years. Assume the swap has zero sensitivity at the two-year node and that no other buckets matter in this simplified exercise. Following the trade, risk management applies a curve shock of +6 bp at two years and −3 bp at ten years. A trader argues that the book is nearly neutral after the hedge and proposes showing only its aggregate number in the morning report.",
      vocabulary: [["key-rate DV01", "一個指定期限的利率上升一基點時，組合價值的估計變動。"], ["parallel shock", "各期限同方向、同幅度的利率變動。"], ["residual exposure", "對沖成交後剩餘的風險，包括未對沖的期限。"]],
      questions: [
        ["What is the remaining signed parallel DV01?", ["USD +12,500 per bp", "USD −3,500 per bp", "USD −12,500 per bp"], 2, "兩年期仍是 −9,000，十年期是 −21,000＋17,500＝−3,500。合計每基點 −12,500 美元。"],
        ["What is the estimated P&L from the stated curve shock?", ["USD −43,500", "USD +43,500", "USD −37,500"], 0, "前端 −9,000 × 6＝−54,000 美元，後端 −3,500 × (−3)＝+10,500 美元，合計虧損 43,500 美元。"]
      ],
      task: "向交易主管寫英文風險摘要，分開列出整體 DV01 和各期限暴露，再說明一次需要全量重估的情況。",
      model: "The hedge reduces parallel DV01 to −USD 12,500 per bp. The two-year bucket still contributes −USD 9,000 per bp, and the ten-year bucket contributes −USD 3,500 per bp. A six-basis-point rise in the front end and a three-basis-point fall in the long end would produce an estimated loss of USD 43,500. For a materially larger move, please reprice the book and test the bond-to-swap spread separately."
    },
    lab: {
      title: "Work a par swap and a signed hedge ratio",
      scenario: "All fixed payments are annual with a year fraction of 1.00. Use the stated single-curve simplification for the par coupon. The risk figures come from a separate private model run on an existing receive-fixed position.",
      columns: ["Input", "Value", "Units or convention"],
      rows: [["Discount factors (years 1, 2, 3)", "0.96, 0.91, 0.85", "USD present value per USD 1"], ["Receive-fixed PV after −1 bp", "2,030,400", "USD"], ["Receive-fixed PV after +1 bp", "1,969,600", "USD"], ["Pay-fixed hedge sensitivity", "+3,780", "USD per bp per USD 10 million notional"]],
      tasks: ["Find the three-year par fixed rate.", "Calculate signed DV01 using the central bump.", "Size a pay-fixed hedge in USD 10 million lots and calculate residual DV01."],
      solution: ["The fixed-leg annuity is 0.96 + 0.91 + 0.85 = 2.72. Par coupon = (1 − 0.85) ÷ 2.72 = 5.5147%.", "Signed DV01 = (1,969,600 − 2,030,400) ÷ 2 = −USD 30,400 per bp.", "Target = (30,400 ÷ 3,780) × USD 10 million = about USD 80.42 million. Eight lots contribute +USD 30,240 per bp, leaving −USD 160 per bp under the parallel shock."],
      deliverable: "Send a short English hedge ticket summarising direction, rounded size and one residual risk to monitor.",
      model: "Pay fixed on USD 80 million in the agreed maturity. That leaves an estimated parallel DV01 of −USD 160 per bp. Break the residual down by curve bucket and run a non-parallel shock before signing off."
    }
  },
  {
    id: "c45", part: 7, lv: 3,
    zh: "外匯掉期、跨幣種融資與基差",
    t: "FX Swaps, Cross-Currency Funding and Basis",
    sub: "Write both cash legs and compare executable funding costs",
    kw: [
      ["covered interest parity (CIP)", "有抵補利率平價"], ["FX swap", "外匯掉期"],
      ["cross-currency swap", "交叉貨幣掉期"], ["forward points", "遠期點子"],
      ["implied funding rate", "隱含融資利率"], ["cross-currency basis", "跨幣種基差"]
    ],
    sec: [
      ["Start from the currency cash flows", "An FX swap combines a near exchange of two currencies with a reverse far exchange at an agreed rate. Treasury often uses it to turn funds in one currency into usable cash in another for a fixed period. Write the payment and receipt on each value date in the units of each currency and label which currency is domestic in the quote. In HKD per USD, the HKD cash amount equals the USD amount multiplied by the rate. A cross-currency swap normally adds periodic interest exchanges and may exchange or reset notional amounts under its terms. It can match longer financing when a short-dated FX swap would need renewal."],
      ["Compare market forwards with parity", "Covered interest parity relates spot, forward and comparable interest rates in a frictionless framework. With S and F in HKD per USD and one simple period, F = S × (1 + rHKD × tHKD) ÷ (1 + rUSD × tUSD). Solve the same equation for the implied USD funding rate if you start from a quoted forward. Forward points are the forward quote minus the spot quote in the stated point convention. The cross-currency basis depends on which leg pays a spread and how its curve is constructed. To communicate a cost difference without ambiguity, state the rate paid in each funding route, signed difference, currency, maturity and quotation side."],
      ["Include execution and liquidity constraints", "An observable parity gap can reflect funding costs, liquidity, balance-sheet constraints and persistent hedging demand. Before treating two rates as comparable, check whether both are executable for the same legal entity, amount, dates, collateral terms and horizon. Match the near and far dates to cash instructions and payment cutoffs. Stress re-hedging at a wider basis, margin calls and an unavailable counterparty before relying on a series of short swaps. A funding comparison should turn these constraints into limits and escalation thresholds, with any indicative quote kept separate from committed capacity."]
    ],
    case: {
      title: "跨幣種融資｜用實際還款額比較兩條路",
      setup: "A fictional desk needs USD 10 million for 90 days. It can borrow USD directly at 4.20% simple ACT/360. Alternatively, it can borrow HKD at 3.00%, buy USD at an all-in near rate of 7.8000 HKD per USD, and agree to sell enough US dollars at a far rate of 7.7700 to cover the HKD principal and accrued borrowing interest. Assume the HKD leg uses the same 90/360 fraction. The two routes have identical dates and no other fees for this exercise. A teammate recommends the HKD route because the quoted HKD rate is lower.",
      vocabulary: [["near leg", "較早的交換日，例如借港元後即時換成美元。"], ["far leg", "較後的反向交換，用作還借款。"], ["all-in quote", "按指定貨幣方向可比較的最終報價；實務還要核對費用和規模。"]],
      questions: [
        ["How many USD must be sold on the far leg of the HKD route?", ["About USD 10,113,900", "USD 10,075,000", "USD 10,105,000"], 0, "借 7,800 萬港元，90 日後還 7,800 萬 × 1.0075＝7,858.5 萬港元。按 7.7700 港元兌一美元，需賣約 10,113,899.61 美元。"],
        ["How does that compare with direct USD borrowing?", ["HKD funding saves USD 8,900", "Direct USD borrowing is cheaper by about USD 8,900", "Both routes repay the same amount"], 1, "直接美元還款為 1,000 萬 × 1.0105＝10,105,000 美元，較港元加遠期路線少約 8,900 美元。比較時兩條路必須以同幣種、同日期及同淨到手金額為口徑。"]
      ],
      task: "替資金部寫英文說明，交代美元直接借款與港元借款加掉期的還款金額，並列出確認報價時要核對的條件。",
      model: "On the quoted terms, direct USD funding repays USD 10.105 million, about USD 8,900 less than the HKD-funded swap route. The 3.00% HKD rate alone does not give us the USD borrowing cost. Confirm that both quotes are firm for our full size and date. Check credit-line usage, collateral and settlement cutoffs before selecting a route."
    },
    lab: {
      title: "Compute an implied dollar rate from forward points",
      scenario: "Use HKD per USD, simple rates, a 0.5 year fraction for both currencies and no fees. Treat the specified market forward as the executable far quote for this exercise.",
      columns: ["Input", "Value"],
      rows: [["Spot", "7.8200 HKD per USD"], ["HKD funding", "3.20%"], ["Direct USD funding", "4.80%"], ["Far forward", "7.7450 HKD per USD"]],
      tasks: ["Compute the parity forward and compare it with the far quote.", "Solve for implied simple annual USD funding and the difference to the direct quote in basis points.", "State two reasons why a parity gap may persist."],
      solution: ["Parity forward = 7.8200 × 1.016 ÷ 1.024 = 7.7589 HKD per USD. The quoted 7.7450 is about 0.0139 HKD per USD below it.", "Implied USD rate = [7.8200 × 1.016 ÷ 7.7450 − 1] ÷ 0.5 = 5.1677%. The gap is about 36.8 bp versus 4.80% direct.", "Executable size and balance-sheet limits can restrict arbitrage. Differences in credit availability, collateral treatment or bid–ask costs can also absorb the gap."],
      deliverable: "Write a short treasury message quoting the funding difference and requesting evidence on execution and collateral.",
      model: "The swap route implies 5.17% USD funding versus 4.80% direct, a gap of about 37 bp on the stated dates. I will obtain a firm both-leg quote for our size and confirm the collateral terms before recording the executable funding comparison."
    }
  },
  {
    id: "c46", part: 7, lv: 3,
    zh: "資產證券化、按揭現金流與分層瀑布",
    t: "Securitisation, Mortgage Cash Flows and Tranches",
    sub: "Model prepayments, principal allocation and loss protection",
    kw: [
      ["securitisation", "資產證券化"], ["mortgage-backed security (MBS)", "按揭抵押證券"],
      ["waterfall", "現金流分配次序"], ["subordination", "次順位信用增強"],
      ["prepayment", "提前還款"], ["extension risk", "存續期延長風險"],
      ["single monthly mortality (SMM)", "單月提前還款率"]
    ],
    sec: [
      ["Separate the assets from the securities", "Securitisation finances a pool of receivables, such as mortgages, through securities whose cash flows depend on that pool and the legal documents. The servicer collects borrower payments. Monthly reporting separates scheduled interest, scheduled principal, voluntary prepayment, defaults, recoveries and expenses. The waterfall allocates these flows according to contract terms. Some securities pass through cash pro rata; others create classes called tranches with different priority. In a simple sequential principal structure, senior notes receive principal before junior notes. Subordination can direct losses to junior notes first. The payment order and the loss-allocation order may differ and must both come from the documents."],
      ["Turn borrower behaviour into timing assumptions", "A borrower paying off early returns principal sooner. A premium mortgage-backed security can suffer if unexpected prepayments accelerate amortisation of the premium and the proceeds must be reinvested at lower yields. If refinancing slows when rates rise, principal may remain outstanding longer than the investor anticipated, creating extension risk. A common stylised convention calculates single monthly mortality on the principal remaining after scheduled amortisation. The corresponding constant prepayment rate is CPR = 1 − (1 − SMM)¹². Rates influence refinancing incentives, while seasoning, turnover, loan terms and borrower access to credit also matter. Keep assumptions visible in both the spreadsheet and the investor memo."],
      ["Audit the waterfall before valuing a tranche", "Start from opening pool and tranche balances. Reconcile scheduled amounts to the servicer data, calculate prepayments on the stated base, and separate recoveries from new write-offs. Allocate principal and losses in the correct priority. Test whether a delinquency or coverage trigger moves cash away from junior classes under the actual documents. Compare base and stress cash flows before discounting. Weighted average life reflects the timing of principal, while duration measures sensitivity to rates and can shift when the underlying cash flows respond to rates. Model both high- and low-prepayment paths alongside a credit stress."]
    ],
    case: {
      title: "按揭瀑布｜長短期風險與信貸損失分開算",
      setup: "A fictional mortgage pool has USD 100 million outstanding. The senior class has USD 82 million and the junior class has USD 18 million outstanding. During the current month the pool collects USD 1.2 million of scheduled principal and USD 3.8 million of prepayments. For this exercise, all collected principal first repays the senior class; ignore interest, fees and triggers. In a separate initial-balance credit stress before any payments, the same pool recognises USD 19.5 million of losses with no recovery. Assume all losses are charged to the junior class before they reach the senior class.",
      vocabulary: [["sequential pay", "按合約順序把本金優先還給高順位，之後才還次順位。"], ["loss allocation", "按文件規則把認列的損失分配到不同層級。"], ["credit enhancement", "用次順位、儲備或其他安排降低高順位承受信貸損失的風險。"]],
      questions: [
        ["After the month’s principal collections, what balances remain?", ["Senior USD 78.2m, junior USD 16.8m", "Senior USD 77m, junior USD 18m", "Senior USD 82m, junior USD 13m"], 1, "正常收回本金 1.2 百萬加提前還款 3.8 百萬，合共 5 百萬，全由優先級收取。優先級剩 77 百萬，次順位仍為 18 百萬。"],
        ["Under the independent credit stress, how much loss does senior absorb?", ["None under any scenario", "USD 19.5m", "USD 1.5m"], 2, "先由次順位承受 18 百萬，剩餘 19.5 − 18＝1.5 百萬由優先級承擔。此處用壓力情境的期初餘額，不與首題本金收入相加。"]
      ],
      task: "用英文向投資組合經理說明高順位提前收回本金與承擔信貸損失的條件，並指出實際文件內要核對的條款。",
      model: "Senior receives USD 5 million of principal in the monthly example, reducing its balance to USD 77 million. In the separate credit stress, USD 18 million of junior protection is exhausted and senior absorbs the remaining USD 1.5 million. We should verify how the transaction defines realised losses and whether any trigger changes payment priority before relying on the model."
    },
    lab: {
      title: "Build a one-month prepayment comparison",
      scenario: "Pool and tranche balances are in USD millions. Compute SMM after scheduled principal. All principal flows are sequential to senior. Ignore losses, interest, fees and triggers in this model.",
      columns: ["Input", "Low prepayment", "High prepayment"],
      rows: [["Opening pool principal", "120.0", "120.0"], ["Scheduled monthly principal", "0.8", "0.8"], ["Opening senior balance", "92.0", "92.0"], ["SMM", "1.0%", "3.0%"]],
      tasks: ["Calculate the monthly prepayment and total principal received for each scenario.", "Calculate the ending senior principal and convert both SMM values to CPR.", "Explain which path brings cash forward and what it leaves unmodelled."],
      solution: ["Eligible balance is 120.0 − 0.8 = 119.2 million. Prepayments are 1.192 million and 3.576 million. Total principal is 1.992 million and 4.376 million.", "Ending senior is 90.008 million or 87.624 million. CPR is 1 − 0.99¹² = 11.36% or 1 − 0.97¹² = 30.62%.", "The high-prepayment path returns an additional USD 2.384 million this month. Extending this difference across maturities requires new projected cash flows and an explicit reinvestment or valuation assumption."],
      deliverable: "Write an investor note with both senior balances and a clear consequence for cash reinvestment.",
      model: "Senior ends the month at USD 90.008 million in the slow case versus USD 87.624 million in the fast case. The fast case returns USD 2.384 million more this month. Before changing our valuation, we need to reproject future principal and interest and test the rate at which early repayments can be reinvested."
    }
  },
  {
    id: "c47", part: 7, lv: 3,
    zh: "商品套期保值、基差與保證金管理",
    t: "Commodity Hedging, Basis and Margin",
    sub: "Reconcile physical inventory and futures profit against cash needs",
    kw: [
      ["physical exposure", "實物商品風險"], ["long hedge", "買入套期保值"],
      ["basis", "基差"], ["contract multiplier", "合約乘數"], ["cross-hedge", "交叉套期保值"],
      ["variation margin", "變動保證金"], ["roll yield", "展期收益"]
    ],
    sec: [
      ["Match the physical direction", "A manufacturer that must buy a commodity later is exposed to a rise in its purchase price. A long futures hedge can offset part of that exposure. A producer committed to sell later may take a short hedge against falling prices. Map the dated procurement or sales quantity into comparable units before choosing a futures contract. A cross-hedge uses a related product or benchmark when there is no exact match. The effectiveness of a cross-hedge depends on how the two prices co-move, as well as on delivery month, commodity grade and location. If expected physical volume changes, reassess size so a protective position does not become an unwanted directional bet."],
      ["Put price and futures P&L on the same sheet", "Here basis means local cash price minus futures price for the selected contract at the same time. For a matched long hedge closed on the physical purchase date, the effective cost per unit before fees equals final local cash price less the futures gain per unit. Algebraically the cost is the initial futures price plus final basis. Contract specifications determine how much quantity each futures lot represents. If the physical and futures quantities differ, subtract the total futures gain from the total physical bill before dividing by purchased units. Compare the result with initial budget assumptions and explain how much comes from the basis and how much comes from unhedged volume."],
      ["Monitor cash margin and rolls", "A hedge can reduce the eventual net purchase cost while creating short-term cash pressure. Futures are marked to market, so an adverse interim move can require variation margin before any benefit from cheaper physical supply is realised. Keep a margin cash buffer and identify who can transfer funds on the required timeline. When the procurement date lies beyond the current contract, a roll closes the nearer contract and opens a later one at a different price. Term-structure changes, market depth and position limits can alter the realised cost. Review notice and delivery dates if the contract can settle physically."]
    ],
    case: {
      title: "買入商品對沖｜期貨有效，預算仍可落差",
      setup: "A flour mill plans to buy 600 tonnes of wheat. It buys 12 hypothetical futures contracts of 50 tonnes each at USD 260 per tonne. It budgets USD 271 based on a forecast local basis of +USD 11 per tonne. On the purchase date, the mill pays USD 298 per tonne for physical wheat and closes the futures at USD 282 per tonne. Assume the full 600 tonnes are purchased, the futures are closed without fees, and the currency is the same on both legs. Procurement says that because the futures made money, the budget must have been achieved.",
      vocabulary: [["futures gain", "由期貨開倉到平倉的盈虧，先以合約乘數換成整批金額。"], ["local basis", "指定時間的本地現貨價減選用的期貨價。"], ["hedged procurement cost", "現貨交易額減期貨盈利或加期貨虧損後的實質採購成本。"]],
      questions: [
        ["What is the effective wheat purchase price per tonne?", ["USD 271", "USD 276", "USD 282"], 1, "期貨每噸賺 282 − 260＝22 美元，600 噸完全匹配，故有效每噸成本 298 − 22＝276 美元。"],
        ["What explains the departure from the original budget?", ["Futures were taken in the wrong direction", "Five dollars of larger final local basis per tonne", "Wheat purchased exceeded the futures amount"], 1, "最終基差 298 − 282＝16 美元，高於預算基差 11 美元 5 美元。期貨盈虧反映基準價格，沒有鎖定本地基差。"]
      ],
      task: "用英文向採購部拆解現貨、期貨收益和基差造成的預算差額，並提出一項下期可監控的數據。",
      model: "The futures gained USD 22 per tonne, reducing the cash price of USD 298 to an effective USD 276. That remains USD 5 above budget because the final local basis was USD 16 versus the USD 11 assumption. We should track the supplier’s daily basis against the futures contract used for the next delivery and report when it moves outside the budget range."
    },
    lab: {
      title: "Attribute costs on a partial commodity hedge",
      scenario: "A buyer purchased 450 tonnes and hedged only 400 with eight contracts. All prices are USD per tonne. Assume one currency, simultaneous close and no transaction fees.",
      columns: ["Measure", "Initial", "Purchase date"],
      rows: [["Local cash price", "256", "274"], ["Futures price", "248", "265"], ["Physical quantity", "450 tonnes expected", "450 tonnes purchased"], ["Futures position", "8 long contracts, each 50 tonnes", "Closed at purchase"]],
      tasks: ["Compute basis on both dates and the realised futures P&L.", "Calculate total net procurement cost and cost per tonne.", "Compare the result with a fully matched hedge and identify the source of the difference."],
      solution: ["Basis was +8 and finished at +9. The long futures gain is (265 − 248) × 400 = USD 6,800.", "The physical cost is 450 × 274 = USD 123,300. Net cost is USD 116,500, or USD 258.89 per tonne.", "A matched hedge would cost 274 − 17 = USD 257 per tonne, reflecting the USD 1 basis change against the USD 256 starting price. The unmatched 50 tonnes forgo USD 850 in futures gains, or USD 1.89 over each of the 450 tonnes."],
      deliverable: "Report the physical cost, hedge effect and residual exposure in an English variance comment.",
      model: "The physical cost was USD 123,300. Futures gains of USD 6,800 brought the net cost to USD 116,500, or USD 258.89 per tonne. The wider basis contributed USD 1 per tonne over the opening reference and the 50-tonne underhedge added a further USD 1.89 per tonne."
    }
  },
  {
    id: "c48", part: 7, lv: 3,
    zh: "市場微結構、交易執行與成本分析",
    t: "Market Microstructure, Execution and TCA",
    sub: "Measure fill costs, missed fills and execution evidence",
    kw: [
      ["order book", "買賣盤簿"], ["bid–ask spread", "買賣差價"], ["market depth", "市場深度"],
      ["arrival price", "到達價格"], ["implementation shortfall", "執行差額"],
      ["opportunity cost", "機會成本"], ["volume-weighted average price (VWAP)", "成交量加權平均價格"]
    ],
    sec: [
      ["Read liquidity as a set of choices", "An order book matches buyers and sellers according to the venue’s rules. A quote shows the best displayed bid and ask at a point in time, while market depth describes the displayed quantity at different price levels. A strategy seeking immediate execution can cross the spread and consume several levels when its size exceeds the displayed quote. A passive limit order controls limit price but can remain unfilled, lose priority or execute as prices move against it. Auction and continuous trading sessions use distinct matching methods. Record the session, order type, time in force, available depth, urgency and whether the whole order or a partial fill meets the instruction."],
      ["Build a reproducible execution benchmark", "Arrival price is the benchmark recorded when the order becomes available to execute; dealer and systematic reports must use a consistent timestamp and market-price definition. Under a simple buy-order implementation shortfall convention, multiply each fill size by fill price minus arrival price. Mark the residual quantity at the evaluation end price and apply the same difference. Then add explicit fees. For a sell, reverse the price-difference sign so a worse execution still shows a positive cost. Divide by order notional at the arrival price and multiply by 10,000 to report basis points. Fill-only results and full decision-to-completion shortfall answer different questions."],
      ["Diagnose the cost before judging a trader", "Volume-weighted average price for your own fills is total executed consideration divided by executed units. A market VWAP uses eligible market prints over a defined period and need not measure decision-to-completion cost. Compare against bid–ask spread, peer market moves, participation, events and client constraints. Aggregate price drift alone cannot demonstrate the order caused market impact. Save the parent-order decision price, child-order messages, fill times, commission schedule, cancellation or expiry reason, and closing or end-of-horizon benchmark. Distinguish the part of the execution process you can measure reliably from the causation claim that requires more evidence."]
    ],
    case: {
      title: "執行成本｜漏成交同樣要入帳",
      setup: "A buy order for 100,000 shares arrives when the recorded midprice is HKD 10.00. The desk buys 30,000 at HKD 10.01 and 50,000 at HKD 10.05. The remaining 20,000 are cancelled at the end of the evaluation window, when the mark is HKD 10.09. Explicit fees are HKD 600. Assume the original mandate was to buy the full quantity, and apply an arrival-price benchmark with the unfilled shares marked at the end price. A colleague reports a small cost using only completed fills and suggests the execution algorithm caused the entire price rise.",
      vocabulary: [["fill", "一筆或部分實際成交，須記錄價格與時間。"], ["unfilled quantity", "委託中尚未成交的數量，按既定評估基準衡量機會成本。"], ["arrival benchmark", "按委託可開始執行時的市價作比較基準。"]],
      questions: [
        ["What is the full implementation shortfall including fees?", ["HKD 2,800, or 28 bp", "HKD 3,400, or 34 bp", "HKD 5,200, or 52 bp"], 2, "成交差額 = 30,000 × 0.01＋50,000 × 0.05＝2,800 港元，未成交差額 20,000 × 0.09＝1,800 港元，加 600 費用合計 5,200 港元。以 100 萬港元基準名義額計為 52 基點。"],
        ["Which claim is supported by these data alone?", ["The algorithm caused the full price move.", "The measured cost includes an HKD 1,800 unfilled-order component.", "The fills complied with every venue and client constraint."], 1, "可確認的是以指定基準計算的未成交成本。要理解成因和是否符合要求，須看市場同步變化、訂單事件和約束。"]
      ],
      task: "向交易主管寫英文交接，拆出成交滑點、未成交成本與費用，並要求一項可核查的執行證據。",
      model: "The full cost was HKD 5,200, or 52 bp of arrival notional. That includes HKD 2,800 of fill slippage, HKD 1,800 on unfilled shares and HKD 600 in fees. The price record alone cannot establish the algorithm’s market impact. Please reconcile order amendments and market snapshots to the client’s timing instructions before drawing that conclusion."
    },
    lab: {
      title: "Reconcile a buy order against arrival price",
      scenario: "Arrival price is HKD 20.00 for a buy order of 60,000 shares. Evaluate residual quantity at the end mark. Use arrival notional for the basis-point denominator.",
      columns: ["Order event", "Shares", "Price or fee"],
      rows: [["Fill A", "15,000", "HKD 20.02"], ["Fill B", "25,000", "HKD 20.06"], ["Fill C", "10,000", "HKD 20.04"], ["Order residual", "10,000", "HKD 20.12 end mark"], ["Explicit fees", "—", "HKD 450"]],
      tasks: ["Compute execution VWAP for the filled shares and their price slippage in HKD.", "Calculate the opportunity cost on the residual, then total implementation shortfall in HKD and bp.", "Identify two timestamped records needed to assess whether a constraint led to the incomplete fill."],
      solution: ["Executed consideration = HKD 1,002,200 on 50,000 shares, so fill VWAP = HKD 20.044. Fill slippage = 1,002,200 − 50,000 × 20.00 = HKD 2,200.", "Residual cost = 10,000 × 0.12 = HKD 1,200. Total = 2,200 + 1,200 + 450 = HKD 3,850, or 3,850 ÷ 1,200,000 × 10,000 = 32.08 bp.", "Request parent and child order event logs with limit updates and cancellation reason, plus time-aligned quote or depth snapshots. Compare these with the authorised price and participation limits."],
      deliverable: "Write a trader-facing English summary of executed and unexecuted costs, and state the outstanding control check.",
      model: "We filled 50,000 shares at HKD 20.044. Fill slippage was HKD 2,200, with another HKD 1,200 attributed to the 10,000 unfilled shares and HKD 450 in fees. Total shortfall was 32.08 bp. We still need to verify the cancellation reason against the parent-order limits and market depth."
    }
  }
];
