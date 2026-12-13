// Stable source keys. The term gloss is used only in the learner's vocabulary deck.
const ATLAS_DATA = `0|15|Dividend equivalent 股息等值款項|Structured note>Issuer record|A coupon can depend on an equity dividend. Locate the issuer’s 871(m) assessment before passing a payment to tax operations.
1|2|Order lifecycle 訂單生命週期|Fund decision>Broker fill|A desk needs to follow one investment decision through several fills. Keep the parent identifier through allocation and settlement.
2|2|Mandate restriction 投資授權限制|New mandate>Eligible list|Two funds share a manager but only one may buy a particular security. Check eligibility separately before pooling demand.
3|2|ETF onboarding ETF啟用流程|New fund>Trial basket|A sponsor adds a second exchange-traded fund. Rehearse the first creation basket and reconcile its holdings before launch.
4|2|Parallel run 並行測試|Old ledger>New ledger|A manager replaces a legacy system. Process the same trading day twice and explain position differences before switching over.
5|2|Trade surveillance 交易監察|Order changes>Alert review|A dealer repeatedly changes size just before execution. Reconstruct the sequence and document the review without assuming misconduct.
6|2|Operating standard 作業標準|Two offices>Common rule|Two offices book trades on different dates. Agree on a shared cut-off and specify how each local exception is recorded.
7|2|Asset consolidation 資產整合|External accounts>Group view|A sovereign investor combines internal and delegated holdings. Remove duplicate custody records before adding exposures.
8|2|System rationalisation 系統整合|Duplicate tools>Owner map|Two services enrich the same ticket with different values. Identify the authoritative source for each field before retiring either service.
9|2|Exception queue 異常待辦清單|Unmatched fills>Age ranking|Daily trade volume doubles. Route unresolved breaks by urgency and age so staff can focus on the oldest settlement risk.
10|2|Product launch 產品推出|New strategy>Lifecycle test|A specialist fund expands into another asset class. Test a coupon, a disposal and a failed settlement before accepting orders.
11|2|Order management 訂單管理|Target holdings>Open orders|A portfolio needs 900 shares and already has 300 on order. Count the pending quantity before sending the remaining 600.
12|2|Straight-through processing 直通式處理|Trade capture>Automatic booking|A bank types the same fill into two systems. Pass the validated record downstream once and route only mismatches to a person.
13|2|Bond allocation 債券分配|Block trade>Fund lots|Splitting a credit trade equally could leave an invalid lot. Check denominations and reconcile all assigned face amounts to the block.
14|4|Hedge designation 對沖指定|Forecast sale>Named hedge|A beverage exporter links a forward to forecast receipts. Record the currency, time window and specific exposure at inception.
15|11|Cloud latency 雲端延遲|Feed clock>AWS receipt|A quote arrives late in a cloud application. Compare synchronised timestamps at entry and consumption before blaming the market feed.
16|11|Heartbeat monitor 心跳監測|Expected pulse>Missing update|A quiet instrument has no new trades. Check an independent periodic signal to distinguish inactivity from a broken B-PIPE connection.
17|10|Sector taxonomy 行業分類體系|Issuer activity>BCLASS group|A bond changes industries after a classification update. Keep the scheme version fixed when comparing sector weights across dates.
18|4|FX fixing 外匯定盤價|Currency pair>BFIX window|A treasury benchmark differs from a dealer quote. Match the observation window and quotation direction before measuring the gap.
19|0|Thematic basket 主題股票組合|Investment idea>Constituents|A research team tracks firms exposed to automation. Write an inclusion rule and check whether a single large name drives the result.
20|0|Industry research 行業研究|BI coverage>Peer question|Sales rose at one chipmaker. Compare shipment growth with the sector before attributing the change to market share.
21|0|Research coverage 研究覆蓋範圍|Analyst universe>Coverage gaps|Only five of eight competitors have analyst estimates. Identify the missing names before presenting the group average.
22|0|Research dashboard 研究儀表板|KPI series>Update dates|A sector screen combines monthly shipments with quarterly earnings. Display the date on each tile so stale indicators stand out.
23|14|Message archive 訊息存檔|Conversation>Retained copy|A supervisor needs the original conversation after a user leaves. Preserve participants, timestamps and attachments together.
24|0|Installed capacity 裝機容量|Plant register>Operating status|An energy developer announces a new plant. Separate planned megawatts from working assets before estimating available supply.
25|3|Arrival price 到達價格|Order timestamp>Market snapshot|A fund estimates trading costs against the market when an order entered the process. Document the timestamp and the fallback for a missing quote.
26|5|CLO tranche 貸款抵押證券分層|Loan pool>Payment priority|Two securities share one loan pool but absorb losses in different orders. Locate each layer in the waterfall before comparing prices.
27|5|Evaluated price 評估價格|Sparse trades>Model evidence|A bond has no fresh execution. Combine relevant observations into a valuation estimate and keep it distinct from an executable bid.
28|5|Price challenge 價格覆核申請|Disputed mark>Trade evidence|A closing valuation looks stale. Submit the security, valuation time and a comparable trade with size and side for review.
29|5|Pricing transparency 定價透明度|Closing mark>Input trail|Two vendors show the same number. Determine whether both used the same trade before treating them as independent evidence.
30|5|Issuer curve 發行人曲線|Comparable bonds>Tenor fit|Estimate the spread of a five-year issue using nearby maturities from the same borrower. Match currency and seniority first.
31|5|Conversion option 換股權|Bond floor>Equity upside|A convertible rises while similar straight debt is flat. Test the share price and volatility inputs before changing the credit spread.
32|5|Benchmark spread 基準利差|Corporate yield>Matched sovereign|A corporate bond yields 4.8% against a comparable government yield of 4.1%. Express the difference as 70 basis points.
33|5|Municipal benchmark 市政債基準|AAA curve>Local issue|A city bond yields more than a top-grade reference. Match maturity and tax treatment before interpreting the difference.
34|5|Callable bond 可贖回債券|Maturity date>Call schedule|Two municipal issues mature together but one can be retired early. Compare cash flows under both redemption dates.
35|5|Index pricing convention 指數定價慣例|BVIC close>Portfolio mark|A tracker appears to lag despite matching holdings. Reprice both sides at the same cut and quote side to isolate valuation timing.
36|5|Early close 提早收市|Holiday calendar>Revised cut|A holiday shortens trading. Decide which quotes arrived before the special valuation time and flag later prints separately.
37|5|Prepayment speed 提前還款速度|Mortgage pool>Principal timing|Australian homeowners refinance sooner than expected. Move principal receipts forward and recalculate the average life of the pool.
38|5|Sector curve 行業曲線|Municipal peers>Borrower gap|A small utility rarely trades. Compare its last observed spread with similar issuers and state how much of the estimate relies on peers.
39|5|Valuation confidence 估值可信度|BVAL score>Evidence quality|A security has a weak pricing evidence score. Investigate input quality separately from the borrower’s ability to repay.
40|5|Day-count basis 計息日數基準|Money rate>Accrual days|Two short bills quote the same annual rate. Convert each to cash interest using its own year denominator before comparing returns.
41|5|Pricing coverage 定價覆蓋範圍|Holdings file>Unpriced names|A portfolio has marks for 99 of 100 positions. Measure the missing position by value as well as by count.
42|6|Recovery value 回收價值|Defaulted claim>Expected proceeds|After a missed payment, compare senior and junior claims using estimated proceeds per 100 of face amount and their timing.
43|5|Loan facility 貸款額度|Borrower>Specific terms|One borrower has a revolver and a term loan. Match the exact agreement, maturity and collateral before using a dealer quote.
44|5|Private placement 私募發行|Restricted issue>Public proxy|A privately sold note has few observable quotes. Document differences in transferability before applying a public bond spread.
45|5|High-yield spread 高收益債利差|Lower-rated debt>Peer repricing|A speculative bond sells off with its industry. Subtract the matched peer move to isolate the issuer-specific widening.
46|6|Collateral eligibility 抵押品資格|Pledged asset>Facility rules|A bank wants to reuse a security at a different central bank. Verify the receiving facility’s own criteria and effective date.
47|0|Commodity balance 商品供需平衡|Supply less use>Stock change|Production reaches 120 units and consumption totals 105. With no other flows, check whether inventories increased by 15.
48|12|Economic release 經濟數據發布|EcoNext event>First receipt|A macro strategy reacts to a headline statistic. Capture the first published value and the moment it reached the strategy.
49|3|Execution routing 交易路由|EMSX ticket>Local broker|A manager sends orders through a local trading setup. Confirm the account, destination and acknowledgement before treating a ticket as live.
50|4|Treasury integration 財資系統整合|Energy cash flows>Bank records|An electricity producer reconciles receipts across systems. Use a shared deal reference to prevent manual entries from doubling cash.
51|9|ESG integration ESG整合|Policy goal>Portfolio rule|A fund wants lower emissions without large sector bets. Define the metric and a tolerance for sector drift before testing weights.
52|6|Redemption stress 贖回壓力|Investor withdrawals>Cash gap|Investors request 12 million and available cash is 5 million. Estimate how quickly assets can cover the remaining 7 million under stress.
53|8|ETF premium ETF溢價|Market quote>Basket value|A fund trades at 101 against a contemporaneous asset value of 100. Check underlying market hours before explaining the 1% gap.
54|8|Fund flow 基金資金流|Units issued>Units redeemed|Assets grew as markets rallied. Use net units created and a matching unit value to estimate investor demand separately.
55|10|Identifier mapping 識別碼對照|Vendor codes>Shared FIGI|Two custodians label the same line differently. Establish a verified crosswalk before counting separate positions.
56|10|Listing identifier 上市識別碼|Share class>Trading venue|One share class trades on two exchanges. Select the venue-level FIGI when matching a particular execution.
57|10|Identifier standard 識別碼標準|Instrument type>Code level|A dataset mixes composite and trading-line codes. Record each FIGI level so a broad match cannot silently duplicate a row.
58|0|Model refresh 模型更新|New filing>MODL inputs|An analyst replaces last quarter’s estimates with published figures. Trace each changed cell to its source and retain an earlier snapshot.
59|5|Fair value hierarchy 公允價值層級|Valuation inputs>Observability|A model combines quoted rates with an uncertain adjustment. Identify which significant input is least observable and explain its impact.
60|11|Feed continuity 數據流連續性|GCP failover>Sequence check|A backup feed takes over in the cloud. Compare the last primary sequence with the first recovered update for gaps or duplicates.
61|4|FX value date 外匯交割日|Supplier invoice>FXGO quote|A manufacturer compares two exchange rates. Check that both deliver the required currency on the invoice date before choosing a quote.
62|6|Liquidity haircut 流動性折扣|Asset value>Eligible amount|A training HQLA schedule applies a 15% reduction to 80 million. Only 68 million remains before any concentration limits.
63|6|Liquidity buffer 流動性儲備|Security list>Available stock|A treasury team counts liquid holdings. Separate assets already pledged from those available to meet withdrawals.
64|14|Chat integration 聊天系統整合|IB message>Order draft|A client changes a quantity in chat. Carry the message reference into the draft and request confirmation of the new size.
65|4|Fallback rate 後備利率|Legacy index>Replacement terms|A loan loses its original benchmark. Read the contractual trigger, replacement index and spread adjustment together.
66|14|Chat participant 聊天參與者|IB room>Recipient check|Two counterparties have similar display names. Verify the firm and room membership before sharing a quotation.
67|14|Structured request 結構化請求|Buy-side inquiry>Trade fields|A portfolio manager requests pricing in chat. Send the instrument, side, quantity and settlement date in separate fields.
68|14|Quote response 報價回覆|Dealer response>Expiry time|A salesperson answers a structured inquiry. Attach the price to the original request and state when it expires.
69|15|SPPI assessment 本息現金流測試|Contract clause>Payment driver|A note pays an extra amount linked to an equity index. Identify this feature for review against the principal and interest test.
70|6|Expected credit loss 預期信貸損失|Default scenario>Cash shortfall|In a one-period illustration, a 2% default chance and a loss of 40 on default give 0.8 before discounting.
71|13|Risk integration 風險系統整合|Trade upload>MARS results|A valuation service returns 98 rows for 100 trades. Match identifiers and investigate rejects before aggregating sensitivities.
72|4|Hedge documentation 對沖文件|Risk objective>Evidence file|A contractor changes its forecast currency receipts. Preserve the original assumptions and record how the change affects the hedge relationship.
73|0|LNG cargo 液化天然氣船貨|Vessel route>Arrival estimate|A gas shipment changes destination. Revise the receiving region’s expected supply by delivery date rather than departure date.
74|6|Liquidation horizon 變現期限|Position size>LQAP estimate|A fund can sell 200 units daily within its cost budget. A 900-unit position needs five trading days if capacity stays constant.
75|6|Portfolio liquidity 組合流動性|LQA estimates>PORT weights|Nine small holdings sell quickly but the largest is slow. Calculate the share of portfolio value accessible by day three.
76|7|Tail risk 尾部風險|Extreme moves>Loss distribution|Two portfolios have similar volatility. Compare their worst five simulated outcomes to see which suffers more severe losses.
77|7|Risk calibration 風險校準|MAC3 forecast>Realised risk|A model forecasts weekly volatility. Compare predictions with subsequent observations over matching windows and examine persistent bias.
78|0|Geographic exposure 地域敞口|MAPS locations>Storm path|A storm crosses an industrial region. Overlay operating sites and verify ownership before estimating disrupted capacity.
79|4|Benchmark transition 基準轉換|IBOR book>Reset dates|A swap and its hedged loan switch reference rates on different dates. Plot the reset calendars to locate temporary basis exposure.
80|6|Valuation adjustment 估值調整|Clean value>XVA bridge|A derivatives desk reports a value below the clean model output. Reconcile signed credit and funding components one at a time.
81|6|Netting set 淨額結算組合|Trade values>Legal agreement|Two trades are worth +8 and −5 to a dealer. Positive exposure falls from 8 to 3 only in the example with enforceable offset.
82|5|Independent valuation 獨立估值|MARS model>Dealer mark|A swap differs from a dealer statement. Align the yield curve date, cash-flow schedule and collateral assumptions before investigating the model.
83|11|Cloud throughput 雲端吞吐量|Azure feed>Processing rate|A consumer handles 800 updates per second while 1,000 arrive. Track a backlog growing by 200 each second.
84|15|Research entitlement 研究存取權|Research contract>Approved users|An unsolicited report lands in a shared mailbox. Check the distribution rights before making it searchable across the investment team.
85|15|OTC transparency 場外交易透明度|Bilateral trade>Publication data|A privately agreed trade appears later on a public tape. Distinguish the execution time from the publication time.
86|15|Pre-trade control 交易前控制|Proposed order>Rule check|A new order would cross an internal concentration limit. Include outstanding orders when calculating the projected holding.
87|15|Technical standard 技術標準|RTS reference>Data requirement|A reporting team receives a change notice. Map the relevant provision to its data fields, owner and test evidence.
88|15|Buy-side compliance 買方合規|Fund mandate>Order evidence|An investment firm reviews a sample trade. Link its investment rationale to the approval and execution record.
89|15|Research budget 研究預算|Service estimate>Spending limit|A desk wants another research provider. Compare committed fees and the proposed cost with the approved allowance.
90|3|Sales trading 銷售交易|Client inquiry>TOMS ticket|A client requests a quote but accepts only part of the size. Book the agreed quantity and retain the original inquiry.
91|3|Market colour 市場行情資訊|Quotes and prints>Trading context|A desk sees many quotes but few transactions. Label indications separately from completed volume in the morning note.
92|15|Execution venue 交易場所|Trade route>Venue record|A broker handles an order on a separate platform. Record where the trade actually occurred alongside the broker identity.
93|15|Field mapping 欄位對照|Source column>Report field|A report expects a venue code but the source contains free text. Define a controlled conversion and queue unmapped values.
94|3|Best execution 最佳執行|Available quotes>Decision record|The lowest offer covers only a tenth of the order. Compare total cost, available size and likelihood of completion.
96|14|Trade reconstruction 交易重建|Messages and calls>Event timeline|A client disputes an amendment. Align call logs, messages and ticket revisions on one clock to recover the sequence.
97|15|Asset classification 資產分類|Contract terms>Reporting class|A convertible combines debt and equity features. Verify the applicable reporting category before reusing a portfolio label.
98|15|Deferred publication 延後公布|Trade timestamp>Release status|A print is absent at the close. Check for a permitted reporting delay before marking the trade as missing.
99|15|Routing requirement 路由要求|Instrument scope>Permitted route|A desk proposes a bilateral route. Check the instrument, counterparties and current venue obligations with compliance first.
101|5|Structured note 結構性票據|Term sheet>Payoff paths|A note pays differently if a barrier is touched. Model paths that end at the same price but cross different levels.
103|6|Liquidity bucket 流動性分組|Sale assumptions>Time band|A fund classifies its holdings by time to cash. Retest the classification when the assumed sale size doubles.
105|15|Holdings report 持倉報告|N-PORT snapshot>Fund ledger|A reporting file shows a different total from accounting. Reconcile the valuation date, cash and derivative signs.
106|15|Short position 淡倉|Opening short>Closing balance|A manager starts 100 shares short and buys back 30. Distinguish the remaining 70 from gross short-sale activity.
107|15|Virtual asset exposure 虛擬資產敞口|Fund holdings>Product review|A Hong Kong distributor reviews a fund linked to digital assets. Trace indirect holdings and flag unresolved classifications for SFC policy review.
108|15|Securities financing 證券融資|Loan record>Collateral record|A securities loan is repriced daily. Keep the original transaction reference while attaching each dated collateral update.
109|3|Loan confirmation 借券確認書|SLX agreement>VCON record|A stock loan is agreed by phone. Compare quantity, fee and return terms with the written confirmation.
110|6|Attachment point 起損點|Pool losses>Tranche boundary|A securitised layer takes losses above 4% of the pool. A 5% pool loss reaches one percentage point into that layer.
111|13|Desktop integration 桌面整合|Java selection>Terminal context|A Java application opens a security on another screen. Pass a stable identifier and verify the displayed instrument matches.
113|13|Context sharing 上下文共享|Browser selection>Linked view|A web user rapidly switches securities. Reject a late JavaScript response for the previous selection to avoid showing the wrong chart.
114|7|Intraday exposure 即日敞口|Opening risk>TOMS trades|A dealer books an offsetting trade after lunch. Recompute net sensitivity with the new trade and a consistent market snapshot.
115|11|Trade tape 成交記錄流|TRACE print>Correction flag|A corporate bond trade is corrected after dissemination. Replace the original amount before summing turnover.
116|14|Discovery search 電子取證檢索|Custodian list>Search results|A reviewer needs messages about a deal. Restrict the search by participants and dates, then sample missed aliases.
117|15|Ticket enrichment 交易單資料補充|Voice ticket>MiFID fields|A confirmation contains price and size but lacks decision-maker details. Assign missing fields to a verified source before release.
118|6|Discount curve 貼現曲線|Single currency>Present value|Two XVA calculations disagree for identical cash flows. Align collateral and discounting conventions before attributing the difference to credit.
119|6|Reporting currency 報告貨幣|Local exposures>Common unit|A derivatives portfolio spans euros and dollars. Convert simulated values consistently within each scenario before applying an offset.
120|7|Tail hedge 尾部對沖|Premium cost>Crash payoff|A protective strategy softens a severe loss. Include the premiums paid in calm periods when comparing full-cycle outcomes.
121|3|Execution benchmark 執行基準|Matched orders>Cost comparison|Automated government bond trades look cheaper than manual credit trades. Compare similar sizes and instruments before claiming a routing benefit.
122|2|Compliance breach 違規事件|Limit warning>Resolution log|A market move pushes a portfolio above its limit without a trade. Record the trigger separately from an order-driven breach.
123|2|Target operating model 目標營運模式|Current process>Future owner|A fund outsources settlement. Specify who investigates a failed delivery, what evidence they receive and when to escalate.
124|12|Event-driven feed 事件驅動數據流|New event>Strategy input|A company announcement arrives twice via different channels. Use a stable event key before updating the signal.
126|12|Event revision 事件修訂|First alert>Corrected figure|A release changes from 2.1 to 2.4. Retain both versions with receipt times so a historical replay sees the original first.
127|11|Data convergence 數據整合|Daily file>Streaming updates|A cloud dashboard combines historical and live prices. Set a handover timestamp and check that no observation is counted twice.
128|7|Regional factor 地區因子|Asia-Pacific book>Local markets|Several Asian holdings fall together. Separate broad regional movement from local currency effects using one reporting currency.
129|6|Counterparty exposure 交易對手敞口|Supplier network>Shared buyer|Two borrowers depend on the same retailer. Stress a delay in that customer’s payments across both borrowers.
130|8|Exchange-traded product 交易所買賣產品|Listed vehicle>Underlying assets|Two exchange listings track similar markets. Compare legal structure and underlying exposure before treating them as substitutes.
131|10|Exchange symbol 交易所代碼|Ticker>Venue key|The same letters identify different securities on two markets. Pair the local code with the exchange and effective date.
132|14|Enterprise messaging 企業通訊|Shared inbox>Assigned owner|A client’s inquiry reaches a team room. Assign one responder and preserve the handover so two dealers cannot send conflicting replies.
134|13|FX confirmation 外匯確認|Executed deal>STP link|A currency trade reaches the treasury ledger automatically. Match both currency amounts, direction and settlement date to the original.
135|13|Integration platform 整合平台|Source format>Target schema|An iPaaS workflow converts a trade between systems. Test sign, precision and time zone using a known sample before release.
136|13|Delivery alert 傳送警報|Expected file>Missed deadline|A batch has not arrived by the agreed time. Record the last successful delivery and notify the responsible owner.
137|13|Service console 服務控制台|Request ID>Job history|A user reports missing data. Follow the request through submission, processing and delivery to find where it stopped.
138|15|Sanctions screening 制裁篩查|Entity name>Ownership review|A company name resembles a listed party. Compare identifiers, ownership and effective dates before escalating a possible match.
139|13|Data catalogue 數據目錄|Dataset search>Sample check|An analyst needs daily fundamentals. Inspect sample fields, history and delivery timing before selecting a dataset.
140|6|Default probability 違約概率|Borrower model>Time horizon|A company has a one-year risk estimate and a five-year estimate. Compare like horizons before ranking borrowers.
141|3|Market impact 市場衝擊|Large order>Price response|An equity order consumes several quote levels. Compare the average fill with the initial offer and consider unrelated market movement.
142|9|ESG imputation ESG缺失值估算|Missing disclosure>DLVM estimate|A company has no reported environmental figure. Flag the inferred value and compare results with and without model-filled observations.
143|0|Facility exposure 設施敞口|Supplier sites>Disruption area|A supplier operates five factories but only one is affected. Estimate the affected output share before marking all deliveries at risk.
144|0|Source provenance 資料出處|Supplier claim>Original disclosure|A buyer relationship appears in an old filing. Record the evidence date and check whether newer disclosures still support it.
145|0|Supply chain 供應鏈|SPLC relationship>Revenue link|One customer represents 30% of a supplier’s sales. A 10% cut in those orders removes 3% of total sales if everything else stays fixed.
146|7|Global factor 全球因子|Country returns>Shared component|A multinational portfolio moves with world equities. Estimate the common exposure before attributing every move to individual countries.
147|0|Facility register 設施名冊|Site address>Owner identity|An acquired factory appears under its former and current owners. Resolve ownership by date before counting production sites.
148|1|Unit split 單位拆細|Old ETP units>New unit count|A two-for-one split turns 50 units into 100 at half the price. Verify unchanged value before reporting a subscription.
149|1|Corporate action 公司行動|Announcement>Portfolio change|A merger replaces an old holding with cash and shares. Reconcile both forms of consideration against the original quantity.
150|1|Fund merger 基金合併|Old fund units>Exchange ratio|A fund converts each old unit into 0.8 new units. Check that 500 units become 400 before considering cash adjustments.
151|1|Ex-date 除權息日|Dividend notice>Price series|A share price drops around a distribution. Compare the raw move with a return series that includes the dividend.
152|12|Earnings call 業績電話會議|Prepared remarks>Analyst questions|Management sounds confident in its opening remarks. Compare the later answers about order cancellations with the initial forecast.
153|1|Segment revenue 分部收入|Business lines>Eliminations|Two divisions report sales of 60 and 50 including 10 between them. Remove internal sales to recover group revenue of 100.
154|1|Point-in-time data 時點數據|Period end>Release date|March results appear in May. Use the actual publication date to determine whether an April backtest could have known them.
155|1|Financial statement 財務報表|Reported figures>Common units|A filing presents amounts in thousands while a spreadsheet expects millions. Convert the scale before calculating growth.
157|12|Event calendar 事件日曆|Expected date>Confirmed date|A company moves its earnings announcement. Preserve the earlier schedule to explain what traders expected at the time.
158|10|Classification history 分類歷史|Old sector>Effective date|An issuer changes its main business. Use the sector known on each historical date to avoid rewriting past exposures.
159|7|Crypto volatility 加密資產波動率|Continuous market>Daily cut|A digital asset trades over weekends. Align observation times before comparing its daily risk with exchange-listed shares.
160|10|Token classification 代幣分類|Protocol role>Peer group|A network token and a payment token share a trading venue. Group them by economic purpose before comparing activity.
161|7|Resource concentration 資源行業集中度|Canadian shares>Sector weights|A Canadian portfolio looks diversified by name. Sum mining and energy exposures and test a common commodity shock.
162|7|Covariance matrix 協方差矩陣|Estimated links>Portfolio weights|An optimiser proposes an extreme allocation. Slightly vary the estimated relationships and check whether the solution is stable.
163|3|Dealer inventory 交易商庫存|Client request>Available bonds|A dealer sells 40 bonds from a holding of 65. Update the remaining 25 before responding to the next client.
164|10|Reference data 參考數據|Security master>Trade validation|A coupon-bearing instrument lacks a maturity date. Repair the descriptive record before generating its final cash flow.
165|12|Alternative data 另類數據|Booking samples>Travel demand|A researcher uses holiday rentals to estimate tourism. Check regional sample coverage before scaling observed bookings to a national total.
166|12|Regime change 市況轉變|Pandemic signal>Later period|Mobility predicts sales during restrictions. Retest the relationship after reopening before assuming the signal still works.
167|8|Strategy benchmark 策略基準|Risk premium>Matched index|A leveraged carry portfolio beats an unscaled comparator. Align volatility targets and fees to make the comparison meaningful.
168|9|Sustainable debt 可持續債務|Bond terms>Funding purpose|One issue finances specified projects while another changes coupon with performance. Identify where the sustainability promise enters the contract.
169|9|Disclosure coverage 披露覆蓋率|Issuer sample>Reported values|Only 70 of 100 issuers disclose water use. Show the 70% coverage alongside any average so omissions remain visible.
171|0|Library research 圖書館研究|Research question>Source trail|A student compares two banks. Log the search terms, series definitions and retrieval dates so a classmate can reproduce the chart.
172|1|Municipal revenue 市政收入|Project receipts>Debt payments|A toll road collects 15 million after operating costs and owes 10 million. The example has 1.5 times cash coverage.
173|3|Dealer offering 交易商賣盤|PICK inventory>Executable size|A municipal bond appears on several lists. Check timestamp and dealer identity before adding quoted quantities as separate liquidity.
174|7|Factor attribution 因子歸因|Active exposure>Factor return|A portfolio has 0.4 extra units of value exposure. A 2% factor return contributes 0.8 percentage points in a linear model.
175|0|Fundamental chart 基本面圖表|GF series>Aligned quarters|Sales and margins appear to move together. Match fiscal periods and inspect their different units before describing the trend.
176|1|Trailing earnings 過去十二個月盈利|Quarterly profits>Four-quarter sum|A company reports quarterly profit of 4, 6, 5 and 8. Check the rolling total of 23 without adding the annual figure again.
177|7|Fund risk model 基金風險模型|Fund returns>Estimated exposures|A fund discloses positions infrequently. Compare return-based estimates with the next holdings snapshot and label uncertain exposures.
178|8|Roll yield 展期收益|Expiring future>Later contract|A commodity fund replaces a nearby contract with a more expensive deferred one. Track convergence separately from the spot move.
179|4|Composite quote 綜合報價|Contributor prices>BGN reference|A currency screen combines dealer indications. Check the bid or offer available for the actual size before treating the displayed midpoint as tradable.
180|7|Risk contribution 風險貢獻|Bond weights>Risk shares|Equal capital in short and long bonds can leave maturity risk concentrated. Compare sensitivity contributions before rebalancing.
181|3|Order automation 訂單自動化|EMS rules>Dealer review|A desk automates routine tickets across asset classes. Route unusual sizes or stale quotes to a human before execution.
182|14|Chat ownership 聊天管理權|Shared room>Role change|A moderator moves firms. Verify which organisation can administer the conversation and review permissions after the change.
183|14|Cross-firm chat 跨公司聊天|Partner firms>Member list|Two firms share a room for a project. Define who approves additions and what happens when the project ends.
184|12|Signal discovery 訊號探索|Event history>Holdout sample|A hedge fund tests many news features. Reserve a later period that played no role in selecting the winning signal.
185|10|Commodity specification 商品規格|Delivery hub>Contract unit|Two energy prices refer to different locations and units. Standardise quantity and identify the remaining geographic basis.
187|5|Input hierarchy 輸入值層級|Quote sources>Evidence ranking|A dealer quote conflicts with a model estimate. Compare freshness and comparability before deciding which observation deserves greater weight.
188|11|Real-time snapshot 即時快照|Latest state>Live changes|A pricing screen starts halfway through a session. Load a consistent opening state and apply only later updates.
190|7|Volatility surface 波動率曲面|Strike grid>Expiry slices|An option’s implied volatility jumps. Compare neighbouring strikes at the same expiry before interpreting the entire surface as higher.
191|7|Nested attribution 分層歸因|Country effect>Sector detail|A manager explains performance by country and then industry. Reconcile the industry contributions within each country to avoid adding a parent twice.
192|11|Market data feed 市場數據流|B-PIPE stream>Subscriptions|An application requests thousands of instruments. Track subscription acknowledgements separately from actual price updates.
193|11|Cloud distribution 雲端分發|Shared feed>Consumer regions|Several offices consume the same live data. Measure end-to-end delay per region so a local outage is visible.
194|10|Market calendar 市場日曆|Local holiday>Next session|A date is open for equities but closed for a payment currency. Check both trading and settlement calendars before scheduling delivery.
195|6|Implied default probability 隱含違約概率|Credit spread>MIPD model|A market-based default estimate rises after spreads widen. Test the recovery assumption before interpreting it as a change in expected failures.
196|13|Application portal 應用程式入口|User task>App selection|An analyst needs a specialist calculator. Check its input requirements and confirm it handles a familiar example correctly.
197|13|Application testing 應用程式測試|Prototype>Sample instrument|A developer builds a linked market chart. Test an unsupported asset and a missing price so neither produces a misleading zero.
198|13|Application approval 應用程式審批|App request>Approved group|A desk requests a new tool. Record its business owner and limit rollout to users with the required data access.
199|13|Server API 伺服器介面|Client request>Server response|A service returns many securities in one response. Inspect field-level errors before assuming every requested price is present.
200|10|OpenFIGI match OpenFIGI配對|Ticker query>Candidate list|A code search returns three candidates. Filter by market and instrument type, then preserve ambiguous cases for review.
201|15|Report submission 報告提交|Transaction ID>ARM receipt|A reporting batch is delivered successfully. Check each record’s acceptance status before closing the day.
202|15|Report correction 報告更正|Rejected record>Linked amendment|A submission contains a wrong quantity. Trace the revised entry back to its original reference and verify final acceptance.
203|9|ESG index ESG指數|Parent universe>Selection rules|A screened index beats its parent. Compare sector weights before attributing the entire gap to sustainability scores.
204|15|Regulatory workflow 監管流程|MiFID scope>Control owner|A transaction crosses several systems. Assign responsibility for each required check and specify what evidence survives the handoff.
205|9|Climate bond index 氣候債券指數|Issuer screen>Bond weights|A fixed-income climate portfolio excludes an issuer. Compare duration and credit quality before interpreting its performance against the parent.
206|0|Proprietary research 自有研究|Internal thesis>Revision log|A house analyst cuts an earnings estimate. Preserve the prior forecast and the evidence behind the change for later evaluation.
207|1|Earnings sensitivity 盈利敏感度|MODL assumption>Profit change|At unchanged sales of 200, a margin rise from 10% to 12% lifts operating earnings from 20 to 24.
208|3|Trading cost 交易成本|Decision price>Average fill|A buyer pays 50.10 against a reference of 50.00. The difference is 20 basis points before fees.
209|8|Commodity index 商品指數|Futures basket>Roll calendar|A commodity benchmark changes contracts during the month. Identify which maturity contributes to each day’s return.
210|8|Bond index 債券指數|Eligibility date>Constituents|A bond approaches the minimum remaining maturity. Check the next rebalance date before predicting when its weight disappears.
211|10|Historical snapshot 歷史快照|Bulk history>As-of date|A database includes securities that later disappeared. Retain those names when reconstructing an earlier investment universe.
212|9|Decarbonisation path 減碳路徑|Base footprint>Target series|An index starts below its parent’s emissions intensity. Measure subsequent annual reductions separately from that initial gap.
213|11|Closing price 收市價|Last trade>Official close|An exchange auction differs from the last continuous trade. Confirm which figure feeds the portfolio valuation.
214|8|Market capitalisation 市值|US share price>Share count|A company has 20 million shares at 15 each. Calculate 300 million before applying any free-float adjustment.
215|1|Dividend forecast 股息預測|Payment history>Expected payout|A projected distribution appears on a model screen. Separate it from a declared amount and track the forecast error when announced.
216|8|Factor tilt 因子偏重|Parent weights>Style exposure|An equity index overweights profitable firms. Compare operating profitability with its parent while controlling for industry composition.
217|3|Timed execution 定時執行|RBLD schedule>Market hours|An instruction runs at a fixed time. Check the exchange’s local holiday and daylight-saving calendar before releasing the order.
218|3|Dealer selection 交易商篩選|Eligible dealers>Ranked list|A bond desk prioritises responsive dealers. Compare response rates on similar issues and check that each dealer is eligible.
219|1|Debt maturity profile 債務到期分布|Outstanding issues>Annual totals|Several small bonds mature in the same quarter. Sum principal by due date to reveal a refinancing peak.
220|11|OHLC bar 開高低收柱|Ordered ticks>Four prices|Trades occur at 10, 13, 9 and 11. The open and close follow time order while the high and low follow price.
221|11|Tick history 逐筆歷史數據|Raw updates>Ordered events|A quote and trade share one timestamp. Use the sequence number to reconstruct what the trader could see first.
222|13|Managed integration 託管式整合|Provider handoff>Client system|An external service delivers trades but an internal loader fails. Locate the last acknowledged handoff before assigning the incident.
223|8|Risk premium 風險溢價|Asset return>Cash reference|A strategy earns 6% while cash earns 2%. Describe the realised excess of four percentage points without promising it will recur.
224|15|Investor protection 投資者保障|Client objective>Product features|A client needs money in six months. Flag a long lock-up for suitability review before discussing potential yield.
225|3|Restricted list 限制交易名單|Security code>ALLQ flag|A desk updates its blocked securities. Check that the intended listing carries the current restriction and escalate any mismatch.
226|0|Chart commentary 圖表評述|RWR chart>Executive summary|A chart shows margins falling as sales rise. State the period and size of both moves before offering a possible explanation.
227|6|Collateral tag 抵押品標記|Security attribute>Agreement test|An asset is marked as collateral in a dataset. Verify its use under the specific agreement before assigning lending value.
229|13|Data entitlement 數據使用權|EMRS record>Service access|A new user can open a dashboard but one field is blank. Check field permissions before diagnosing a data outage.
230|13|Unified schema 統一資料結構|Vendor tables>DL+ model|Two datasets store different currencies in a field named price. Preserve currency as a separate key before combining them.
231|13|Platform service 平台服務|Data request>Reusable service|Several teams calculate the same metric. Centralise its definition and test that each client receives identical units.
232|11|Price contribution 報價提交|Dealer observation>Published field|A dealer sends a new rate. Include the quote side, timestamp and unit so a recipient can interpret it correctly.
233|13|Data staging 數據暫存|Bulk file>Validated table|A data blueprint changes column order. Validate names and types in a temporary table before updating production history.
234|12|Document analytics 文件分析|Long filing>Extracted passage|A model flags weaker guidance. Read the surrounding paragraph to check whether management is describing the past or the outlook.
235|12|Text news 文字新聞|Headline>Full story|A headline says profit fell. Read the article for the comparison period and any one-off expense before summarising it.
236|12|News analytics 新聞分析|Story tags>Entity score|A single article discusses a winning bidder and a losing rival. Assign sentiment separately to each company.
237|12|Event study 事件研究|Topic filter>Return window|Select earnings stories before measuring price changes. Compare returns around publication with a matched market benchmark.
238|12|Sentiment decay 情緒衰減|Initial reaction>Later returns|A positive news signal looks profitable at five minutes. Compare later windows after costs to see whether the effect survives.
239|7|Currency sensitivity 匯率敏感度|Japanese exporters>Yen scenario|A Tokyo portfolio has large overseas sales. Separate translation into the investor’s currency from the firm’s operating response.
240|12|Text classifier 文本分類器|Japanese news>Label audit|An AI model flags merger rumours as announcements. Review false positives with native-language examples before acting on a category.
241|4|Treasury policy 財資政策|Regional desks>Group limits|A multinational uses different hedge practices across subsidiaries. Translate local positions into a common risk report before comparing compliance.
242|13|Request batching 批次請求|SAPI queries>Response groups|A price service returns three batches. Reconcile identifiers across all responses before treating the first batch as complete.
244|13|Desktop data 桌面數據|DDS workspace>Sample query|A new analyst sets up a local research project. Retrieve one known security and check its units before expanding the query.
245|13|Dataset refresh 資料集更新|Saved extract>Current version|A spreadsheet reuses a downloaded file. Show its observation date and refresh time so yesterday’s extract is easy to spot.
246|15|Benchmark register 基準名冊|Index usage>Administrator|A fund references several external indices. Record the provider and purpose of each and refer uncertain permissions for review.
247|10|Legal entity 法律實體|Trading name>Registered party|Two subsidiaries share a brand. Verify the entity that signed the agreement before assigning counterparty exposure.
248|8|Strategy decomposition 策略分解|Return series>Common drivers|Several strategies have different labels but all benefit from trends. Compare their underlying sensitivities before claiming diversification.
250|6|Credit migration 信貸變化|Prior estimate>New conditions|A borrower’s modelled default risk rises in a downturn. Separate updated company inputs from changes to the macro scenario.
251|9|Emissions estimate 排放估算|Production data>Model output|A factory produces 500 units at an assumed two tonnes per unit. Label the resulting 1,000 tonnes as estimated.
252|7|Sector concentration 行業集中度|Australian holdings>Bank weights|Four Australian banks each account for 8% of a portfolio. A common 10% decline costs 3.2% of total value if other holdings stay flat.
253|9|Chemical safety 化工安全|Incident count>Hours worked|Two chemical firms report the same number of incidents. Compare incidents per million hours worked before ranking safety performance.
255|9|Methane intensity 甲烷排放強度|Gas operations>Production scale|An oil producer reduces methane emissions but output drops faster. Calculate emissions per unit to test whether intensity improved.
257|9|Materiality weight 重要性權重|Industry issues>Combined score|Water use has different relevance across industries. Examine issue weights and missing observations before comparing environmental scores.
258|0|Drug pipeline 藥物研發管線|Clinical milestone>Sales scenario|A biotech company announces a trial result. Separate the research milestone from approval and commercial revenue in the valuation timeline.
259|10|Issuer linkage 發行人關聯|Bond FIGI>ESG entity|Several bonds map to the same reporting company. Count the company once for issuer coverage but retain every holding for exposure weights.
260|14|Broker vote 券商研究評分|Analyst feedback>Research ranking|A manager rates research providers. Compare usefulness and original insight separately from the volume of trades sent to each broker.
261|9|Prediction interval 預測區間|Model distribution>Lower and upper bounds|Two issuers have the same estimated emissions. Compare uncertainty ranges before declaring their footprints equally well measured.
263|9|Emissions boundary 排放邊界|Operations>Value chain|One company reports direct emissions alone and another includes suppliers. Align the included activities before comparing totals.
264|0|Supplier dependency 供應商依賴度|Mobile components>Alternate source|Two smartphone suppliers rely on one chip factory. Trace the second tier before concluding that switching vendors removes the bottleneck.
265|15|Tax classification 稅務分類|Income type>Investor record|Two investors receive the same distribution. Verify payment type, residency documentation and applicable date before comparing withheld amounts.
266|8|Index membership 指數成分資格|Third-party index>Effective list|An index provider announces a future addition. Distinguish the announcement from actual inclusion when recreating past weights.
267|9|Vendor comparison 供應商比較|DL+ ESG query>Matched fields|Two ESG providers disagree on one issuer. Retrieve the same year, scope and units from both before investigating methodology.
268|13|API pagination 介面分頁|DL+ request>Next page|An extract contains exactly the maximum rows per response. Follow the continuation link and check the final unique count.
269|9|ESG publication ESG數據發布|Vendor files>Version labels|A bulk environmental dataset is revised. Record publication versions to explain why two runs for the same year differ.
270|15|List update 名單更新|Sanctions file>Affected names|An entity appears in a refreshed list. Compare effective dates and ownership links with the previous file before escalating changes.
271|9|Security-level query 逐券查詢|Selected bonds>Shared issuer|A small ESG extract returns identical corporate metrics for five bonds. Check the underlying issuer before averaging the results.
272|13|File adapter 檔案轉接器|Incoming file>Format validation|A transfer service receives a new layout. Verify the header, line count and control total before handing it to accounting.
273|12|Economic indicator 經濟指標|Reported figure>Comparison basis|An inflation headline says 3%. Identify whether the figure compares with the previous month or the same month last year.
274|12|Forecast surprise 預測落差|Consensus>Actual release|Growth comes in at 2.4% against 2.0% expected. Report a positive surprise of 0.4 percentage points.
275|13|Data reconciliation 數據核對|BLPAPI output>DL+ extract|Two access methods return slightly different values. Check identifiers, update times and rounding before reporting a defect.
276|7|Size factor 規模因子|US equities>Capitalisation groups|A portfolio favours smaller US companies. Compare it with size-matched peers to isolate the effects of stock selection.
277|1|Shareholder activism 股東行動|Investor demand>Board response|An investor calls for a business sale. Distinguish the proposal date from board approval and eventual completion.
278|3|Implementation shortfall 執行差額|RBLD orders>ADV bands|Automated orders appear cheaper because they are smaller. Compare costs within equal bands of order size as a share of average daily volume.
279|7|Option-implied factor 期權隱含因子|Option quotes>Equity signal|A researcher uses option prices to rank shares. Hold maturity and moneyness constant so changes in contract mix do not drive the signal.
280|8|Statistical arbitrage 統計套利|Paired stocks>Relative spread|A historical price relationship breaks after an acquisition. Test for a structural change before assuming that the gap will close.
282|11|Private publishing 內部數據發布|Internal valuation>Authorised screens|A firm shares its own marks internally. Label the source and refresh time so staff can distinguish them from traded prices.
283|1|Institutional holdings 機構持倉|US 13F period>Filing date|An investor discloses a quarter-end position weeks later. Avoid describing it as the manager’s current holding.
284|7|Home bias 本土偏重|UK listings>Revenue regions|A London-listed portfolio earns much of its revenue overseas. Compare listing location with geographic sales before assigning domestic risk.
285|1|Share register 股東名冊|Registered holder>Beneficial owner|A UK register shows a large nominee holding. Verify the underlying ownership evidence before treating it as one investor.
286|9|Board independence 董事會獨立性|Director roles>Board seats|Six of ten directors meet a stated independence rule. Report 60% with the assessment date and definition used.
288|13|Data sandbox 數據沙盒|VDR notebook>Sample results|A researcher tests a dataset in an isolated notebook. Save the query, sample dates and validation steps so another analyst can reproduce it.
289|7|Performance attribution 表現歸因|Active return>Component effects|A fund beats its benchmark by 1.2 points. If allocation explains 0.5 and selection 0.6, investigate the remaining 0.1.
290|6|Risk calculation 風險計算|Portfolio inputs>Model output|An outsourced calculation changes after a rerun. Compare position files, market snapshots and model versions one at a time.
291|15|Securitisation status 證券化狀態|Deal record>STS evidence|A structured deal carries a classification flag. Verify the supporting notification, deal identity and date before relying on it.
292|10|Security setup 證券建檔|ODIN-X request>Master record|A new bond arrives before its first trade. Validate currency, coupon and maturity and check for an existing record.
293|5|Valuation source 估值來源|Asset universe>Source assignment|A mixed portfolio uses several pricing services. Give each instrument a preferred source and a documented fallback for missing marks.
295|3|Voice execution 語音交易|Spoken agreement>Written terms|A liquidity taker agrees a price by phone. Read back the side, quantity and instrument before recording the trade.
296|4|Treasury separation 財資分拆|Legacy accounts>Independent cash|A business separates from its parent. Trace payment permissions and opening bank balances before running its first independent settlement.
297|1|Statement normalisation 報表標準化|Local labels>Comparable lines|Two firms classify the same expense differently. Reconcile the adjusted operating result to each original statement.
298|4|Cash forecast 現金流預測|Receipts and bills>Funding gap|A treasury desk starts with 8 million, receives 3 and pays 13. Locate the 2 million shortfall by currency and date.
300|1|Capital structure 資本結構|Debt and equity>Funding mix|A company uses 30 of debt and 70 of equity on the same basis. Debt represents 30% of the combined funding.
301|12|News alert 新聞警報|Breaking story>Exposed positions|A bank receives a sudden corporate headline. Match the entity to open positions and check the source before escalating.
302|11|Intraday valuation 即日估值|Derivative ticks>Timed snapshot|A derivatives team needs a midday mark. Reconstruct inputs available at noon and exclude updates received after the cut.
303|4|FX centralisation 外匯集中管理|Subsidiary orders>Net requirement|One division needs 7 million euros while another receives 5 million on the same day. Check whether internal offset leaves 2 million to buy.
304|1|Event subscription 事件訂閱|Selected securities>Action notices|A desk follows corporate events for held securities only. Update the watchlist after purchases and verify that pending events are captured.
305|7|Real yield 實質收益率|Inflation-linked debt>Rate sensitivity|An inflation-linked bond falls as inflation expectations rise. Check whether a rise in real rates outweighed the inflation effect.
306|14|Message extraction 訊息擷取|MSG1 inbox>Quote fields|An email contains two prices and an old forwarded quote. Match each value to its timestamp and direction before loading the current quote.
307|10|Syndicated loan 銀團貸款|Credit agreement>Lender share|A three-bank facility totals 90 million. Record the lender’s own commitment separately from the full amount provided by the group.
308|7|Export exposure 出口敞口|Korean shares>Overseas demand|Several Korean manufacturers sell into one export market. Stress the shared demand driver across firms instead of counting each name as independent.
309|4|Risk target 風險目標|Currency volatility>Residual risk|A treasurer wants to maintain a stable loss budget as volatility rises. Test how much unhedged exposure the budget can support.
310|4|Hedge ratio 對沖比率|Forecast receipts>Covered amount|A company covers 60% of 10 million in receipts. The remaining 4 million stays exposed even if currency volatility doubles.
311|11|Exchange embargo 交易所延遲發布限制|Closing observation>Permitted release|A price reflects the close but becomes available later. Store both times so a backtest cannot use it prematurely.`;

// Chapter leads and reading order. Each section ties the cases to one decision.
const ATLAS_READING = [
 ['Is a factory expansion good news?','A Hong Kong analyst sees a supplier announce a new factory. The share price jumps, but the client wants to know when the plant will earn money. Build the answer from customers, sites and deliveries. Start with one question you could prove wrong.',
 ['Choose an honest comparison','Begin with a peer group and a common reporting period. A chart can make a rising industry look like a management success. Compare growth against competitors, then check whether the comparison excludes smaller or weaker firms.',171,20,21,19,22,175],
 ['Follow the physical goods','Find the facility on a map and trace the goods to their buyer. A new site may replace an older one. A diverted cargo can boost one region’s supply while leaving global output unchanged. Count each physical change once.',147,78,24,143,144,145,264,73,47],
 ['Turn evidence into a note','Separate a dated observation from an assumption about future sales. In a drug model, for instance, a trial milestone changes the scenario before any additional sales appear. Finish with the next piece of evidence you would seek.',258,58,206,226]],
 ['Where did the profit come from?','A company reports strong sales while its share price barely moves. Before explaining the reaction, rebuild the numbers a reader could actually have seen on the announcement date. Then trace what changed for each shareholder.',
 ['Rebuild the accounts','Compare periods of equal length in one currency and one unit. Remove sales between divisions. Test the margin separately from revenue so the reader can distinguish selling more from earning more on each sale.',155,297,153,176,207,154],
 ['Trace the claim on cash','A profitable company can still face a tight refinancing date. Line up principal and interest payments against cash available in each period. Check who holds the claims before assuming that a public proposal will become a board decision.',300,219,172,285,283,277],
 ['Adjust the holding','Record the event date, the securities received and the cash paid. A jump in the number of units may be entirely mechanical. Reconcile units times price plus cash on both sides of the event.',215,151,148,150,149,304]],
 ['Can the fund trade today?','A manager has approved a new investment. By the time the dealer opens the order screen, part of the position may already be working in the market. Reconstruct what the fund owns, what it has promised to buy and what remains available.',
 ['Define the mandate','Write down who may trade, which assets the fund can hold and who handles a failed instruction. Run a test trade from approval to custody. A process is incomplete if the test ends when the broker accepts the order.',123,2,10,3,6],
 ['Follow one instruction','A client decision can become several executions, each split across funds. Maintain a link from every booked lot back to the decision. Compare filled units with the sum distributed to client accounts.',11,1,13,12,7],
 ['Make exceptions visible','Give a discrepancy an owner, a deadline and a record of its resolution. A high processing rate helps little when the remaining breaks involve the largest trades. Review value as well as volume.',9,122,5,8,4]],
 ['Did automation improve the fill?','A trading desk reports that its automated orders cost less. The desk also sends its smallest and easiest orders to the automated route. To test the claim fairly, compare similar instruments, market conditions and order sizes.',
 ['Build the comparison','Write down side, size, reference price and decision time. A higher fill hurts a buyer but helps a seller. State which sign means higher cost, then split the sample by order size relative to normal daily trading volume.',25,208,141,278,121,94],
 ['Choose and monitor the route','A cheap displayed price may cover only part of a trade. Check eligibility, likely completion and available inventory. Set rules for a human to take over when the original comparison stops being valid.',91,173,163,225,218,217,181,49],
 ['Close the evidence trail','A conversation can include several rejected quotes before an agreement. Preserve the accepted terms separately and check the final confirmation against them. Use the original decision time for the performance review.',90,295,109]],
 ['How much currency is still at risk?','A company budgets in Hong Kong dollars and invoices customers in US dollars. Its treasury team needs two numbers for each payment date. How much foreign currency is expected, and how much has already been covered?',
 ['Collect cash flows','List receipts and payments by date, currency and entity. Look for offsetting amounts, but confirm that funds can move between the accounts in time. A net total for the month may hide a shortfall tomorrow.',298,50,303,241,296],
 ['Compare rates on equal terms','Check which currency one unit buys. For example, reversing a quote requires taking its reciprocal. Then compare the same value date and observation window. Different reset rules can leave two otherwise similar contracts exposed.',179,18,61,65,79],
 ['Describe the residual','A percentage policy fixes the share covered. A risk budget instead asks how much loss the firm can tolerate under a stated move. Revisit the calculation if forecast receipts change, even if the market rate stays still.',310,309,14,72]],
 ['Would you defend this bond price?','A fund receives two different closing marks for the same bond. Choose a valuation time and identify precisely what was priced. Ask which observations were available, how comparable they were and where judgement entered the calculation.',
 ['Rank the evidence','An actual trade can be stale. Two current marks can share one underlying source. Trace the observations behind each price and compare quote side, size and timestamp before counting independent evidence.',27,293,41,29,187,39,59,36,35],
 ['Build a comparable curve','Match currency, seniority and cash-flow structure before matching maturity. Estimate the reference level and explain the extra yield separately. Where comparable trades are scarce, show how a different peer changes the result.',32,30,38,33,45,44,43,40],
 ['Handle special terms','A borrower may repay early, or the investor may receive equity instead of cash. Sketch the payments under two paths. If the value still looks wrong, provide a reproducible comparison when requesting a review.',34,31,37,26,101,82,28]],
 ['Can the portfolio pay on time?','A fund must meet a redemption while several borrowers face stress. Credit risk asks what may never be repaid. Liquidity risk asks what cash is available by a specific deadline. A sound borrower’s bond can still be difficult to sell today.',
 ['Size the potential loss','Specify a horizon and a loss conditional on failure. Two loans with equal default chances can lose very different amounts because their legal claims differ. Test whether several borrowers depend on the same customer.',140,195,250,129,42,70,110],
 ['Count usable cash','A portfolio valuation is only a starting point. Remove encumbered holdings and allow for price reductions, trading capacity and settlement delays. Compare the resulting dated cash flows with withdrawal requests.',63,46,227,62,103,74,75,52],
 ['Reconcile counterparty values','Use one reporting currency and an agreed valuation basis. Offset claims only within the relevant agreement. Break a large difference into smaller components before asking whether credit, funding or a data error caused it.',119,118,81,80,290]],
 ['What moved the portfolio?','A fund beats its benchmark but its largest holding falls. Contributions depend on position size, relative weight and shared market moves. Begin with the observed return gap and work down to individual explanations.',
 ['Explain the return gap','Group performance by one dimension first. Then split each group into smaller pieces. If the parts fail to add up, stop and reconcile the difference before giving the client a story.',289,191,174,177,114,180,305],
 ['Look through geography','A listing country tells you where a share trades. Revenue, production and financing may sit elsewhere. Start with global movements, then test shared industries, currencies and demand across national borders.',146,128,161,252,239,308,284,276],
 ['Challenge the forecast','A model can describe ordinary weeks well and still miss a severe loss. Inspect difficult periods, perturb uncertain inputs and count the ongoing cost of protection. A clean historical fit alone gives little assurance.',77,162,159,190,279,76,120]],
 ['Are investors adding money?','A fund grows rapidly in a rising market. To explain why, reconcile the change in asset value with subscriptions, redemptions, distributions and investment gains. Then ask which benchmark describes what the fund actually owns.',
 ['Follow the units','A purchase on an exchange may simply transfer a unit from one investor to another. Look for a change in units outstanding to identify net creation activity. Compare price and underlying value at the same time.',130,53,54],
 ['Read the rulebook','A benchmark has an eligibility rule, a weighting rule and a calendar. Map all three before comparing two funds. In a futures index the contract held can change even when the underlying commodity stays the same.',266,214,216,210,209,178],
 ['Compare return drivers','Ignore the strategy name for a moment. Describe the economic exposure, leverage and cash reference. Look for a common driver that could make several supposedly independent strategies lose money together.',223,167,248,280]],
 ['Did the footprint really fall?','A company reports fewer emissions. It may have improved production, sold a high-emitting plant or changed the activities it counts. A useful comparison holds the measurement boundary and the output denominator in view.',
 ['Separate observation from estimate','A populated field may contain a model output. Label the source, the reporting year and the uncertainty. Check whether an apparent improvement comes from better disclosure or a change in the estimated values.',263,169,251,142,261,267,269,271],
 ['Compare business activities','Choose a denominator related to the underlying activity. A safety incident rate needs hours worked. A production intensity needs output. Explain why the comparison matters to this particular business.',257,253,255,286],
 ['Read the portfolio effect','A portfolio footprint can fall after changing holdings while each issuer’s operations stay the same. Compare the parent benchmark and the new weights, then check which commitments actually appear in the debt terms.',51,168,203,212,205]],
 ['Why did one trade become two?','A trade file contains 40 rows. After adding company names it contains 62. The arithmetic still runs, but the result may count the same exposure twice. Decide what each row represents before joining another table.',
 ['Select the right key','A company can issue many securities and a security can trade on multiple venues. Start with the required level of detail. Inspect all candidate matches before accepting a ticker as a unique key.',164,247,131,57,56,55,200],
 ['Track change over time','A company may change sector or leave the market. Retain the dates on which classifications were valid. Joining today’s sector list to an old portfolio can silently rewrite its history.',17,158,160,211,259],
 ['Validate the economics','Even an exact identifier cannot repair the wrong unit or date. Check how the contract is quoted and whether the relevant markets are open. Reconcile both row count and total exposure after enrichment.',292,307,185,194]],
 ['What did the screen know at noon?','A price carries several clocks. The exchange records an event, a distributor releases it and an application receives it. When recreating a historical decision, use only the information available to that application at the time.',
 ['Reconstruct a price','Arrange trades in sequence, then mark the first, last, highest and lowest observations. Keep corrections linked to their original records. An official close may follow a different process from the last continuous trade.',221,220,115,213,311,302],
 ['Move from history to live data','Start from a known state and apply later changes once. When switching feeds, compare sequence numbers at the handover. A duplicate update can be as damaging as a missing one when accumulating volume.',188,192,127,60,232,282],
 ['Diagnose a slow screen','Measure the time spent at each stage before changing the system. A silent instrument may simply have no new trades. Compare a separate health signal with queue length and arrival rate.',16,15,83,193]],
 ['Was the news a surprise?','A strong economic number can disappoint if expectations were higher. Save a forecast before the release, record the first observation and measure the difference in the correct units. Keep later revisions for a separate question.',
 ['Build an event clock','Distinguish a scheduled time from a confirmed publication. When a value changes, preserve the earlier version. A historical test needs the information that was actually available at the decision point.',157,273,274,48,124,126],
 ['Read beyond the headline','Identify the company, speaker and comparison period. A negative sentence about a competitor may benefit the company you follow. Read the passage that triggered a model label before accepting the signal.',235,152,234,236,240,301],
 ['Test what lasts','Choose a return window before viewing outcomes. A relationship found in one unusual period may disappear in another. Test later observations separately and include plausible delays and trading costs.',237,238,165,166,184]],
 ['Where did the missing records go?','A portfolio platform sends a file successfully, but the risk report has fewer positions. Follow the records from selection through transport and validation. At each stage, compare what went in with what came out.',
 ['Define the request','Start with one known example. Confirm that the source covers the period, that the user has access and that field definitions agree. Keep the sample with the query as a repeatable test.',139,288,244,245,229,196,198,231],
 ['Follow the response','A successful request can return a partial result. Follow every page, inspect individual field errors and associate responses with the correct request. Test what happens when the user changes the selection mid-query.',199,242,268,275,111,113,197,230],
 ['Reconcile the handoff','Separate records known to have failed validation from those that vanished in transit. Give each stage an owner and save its control totals. Replay only unresolved rows and check for duplicates.',135,272,233,222,137,136,134,71]],
 ['What exactly did the client agree to?','A client asks for a price, revises the size and accepts by phone. Several messages now contain plausible trade terms. Rebuild the sequence from the first request to the confirmed deal without confusing an indication with an agreement.',
 ['Set up the conversation','Verify who can see the discussion and who owns the response. In a shared room, several people may read the request at once. Assign one person to answer and document any handover.',66,132,183,182],
 ['Capture the terms','Record the instrument, direction, quantity and expiry separately. A structured reply is easier to match, but a late message can still refer to an earlier version. Confirm the request identifier before booking.',67,68,64,306],
 ['Keep a reviewable record','Retain the original context as well as extracted fields. Search by participant, date and identifier to reconstruct a decision. Keep assessments of research quality distinct from individual trading negotiations.',23,116,96,260]],
 ['When is a report complete?','A reporting team sends a batch before the deadline. Some rows are rejected and others await a response. Track each transaction to its final status. The following examples teach data controls and do not determine current legal obligations.',
 ['Establish the scope','Identify the product, legal entity, client and purpose first. Record the date and source of each classification. Escalate unclear cases to the appropriate reviewer instead of inferring a decision from a product label.',204,224,107,69,97,291,246,265,0],
 ['Check the proposed action','Turn each internal rule into a question that can be answered with evidence. Name the person responsible for resolving an exception. Where a list changes, record which version informed the decision.',84,89,88,86,138,270,99,92,108],
 ['Follow the record to closure','Map each output field to a source. Reconcile accepted, rejected and outstanding items against the original submission. Distinguish a delay in publication from a failed submission before sending anything twice.',87,93,117,105,106,85,98,201,202]]
];

// Both scenarios share one scale. All examples use invented training data.
// Topic, question, unit, labels, chart, two [scenario, values, answer, arithmetic] and a desk takeaway.
const ATLAS_LABS = [
 ['Company research','How many units go into inventory if there are no other flows?','units',['Output','Sales'],'bars',
 ['Plan',[120,105],15,'120 − 105 = 15'],['Demand slows',[120,84],36,'120 − 84 = 36'],
 'Unsold output builds stock. Check whether a production increase reflects orders or inventory accumulation.'],
 ['Financial statements','What is consolidated revenue after removing internal sales?','HKD m',['Division A','Division B','Internal'],'bars',
 ['Reported',[60,50,10],100,'60 + 50 − 10 = 100'],['Restated',[60,50,18],92,'60 + 50 − 18 = 92'],
 'Adding segment totals can overstate sales. Eliminate transactions between the divisions once.'],
 ['Fund operations','How many shares still need a new order? The target is 1,000.','shares',['Held','Pending'],'stack',
 ['Order open',[400,300],300,'1,000 − 400 − 300 = 300'],['Partial cancel',[400,120],480,'1,000 − 400 − 120 = 480'],
 'Include live orders in projected holdings. A cancelled order changes remaining demand without changing the position.'],
 ['Trading & execution','How many basis points of cost does automated execution save on large orders?','bp',['Small · manual','Small · auto','Large · manual','Large · auto'],'pairs',
 ['Normal',[5,3,13,8],5,'13 − 8 = 5 bp'],['Busy market',[7,6,17,16],1,'17 − 16 = 1 bp'],
 'Compare orders within the same size band. Lower cost is better here. A difference alone cannot establish what caused it.'],
 ['FX & treasury','What percentage of the receipts remains unhedged?','USD m',['Covered','Open'],'stack',
 ['Initial hedge',[6,4],40,'4 ÷ (6 + 4) × 100 = 40%'],['Receipts rise',[6,9],60,'9 ÷ (6 + 9) × 100 = 60%'],
 'A fixed forward amount covers a smaller share when forecast receipts rise. Match the currencies and payment dates first.'],
 ['Valuation & pricing','Estimate the five-year spread in basis points by straight-line interpolation.','bp',['3 years','7 years'],'line',
 ['Base curve',[80,120],100,'80 + (120 − 80) × 2/4 = 100 bp'],['Steeper curve',[80,180],130,'80 + (180 − 80) × 2/4 = 130 bp'],
 'Five years is halfway between the two maturities. This estimate assumes a straight line between comparable bonds.'],
 ['Credit & liquidity','How much cash is still needed after using cash and same-day sale proceeds?','HKD m',['Withdrawals','Cash','Proceeds'],'bars',
 ['Base case',[12,5,4],3,'12 − 5 − 4 = 3'],['Redemption wave',[20,5,2],13,'20 − 5 − 2 = 13'],
 'Count only cash available before the withdrawal deadline. Slower settlement can widen the gap even if market values hold.'],
 ['Portfolio risk','How many basis points of active return remain unexplained?','bp',['Active return','Allocation','Selection'],'bars',
 ['First pass',[120,50,60],10,'120 − 50 − 60 = 10 bp'],['After review',[120,55,65],0,'120 − 55 − 65 = 0 bp'],
 'Check interactions, rounding and omitted effects before naming the residual. A zero balance only confirms the arithmetic.'],
 ['Funds & indices','How much of the increase in fund assets came from net inflows? Assume no distributions.','HKD m',['Asset growth','Market gain'],'bars',
 ['Steady market',[18,5],13,'18 − 5 = 13'],['Market rally',[18,16],2,'18 − 16 = 2'],
 'The same increase in assets can reflect very different investor demand. Compare unit creations with the cash-flow estimate.'],
 ['Sustainability','What percentage of issuers disclosed their own figures?','issuers',['Reported','Estimated','Missing'],'stack',
 ['Original file',[70,20,10],70,'70 ÷ 100 × 100 = 70%'],['More estimates',[70,28,2],70,'70 ÷ 100 × 100 = 70%'],
 'Filling gaps increases data availability. The share actually reported by companies stays unchanged in this example.'],
 ['Security identifiers','How many excess rows did the join produce if each trade should appear exactly once?','rows',['Trades','Joined rows'],'bars',
 ['Ticker only',[40,62],22,'62 − 40 = 22'],['Venue added',[40,40],0,'40 − 40 = 0'],
 'A repeated ticker can multiply records. Even with equal counts, verify that every original trade appears exactly once.'],
 ['Live market data','What is the high-to-low range for this price bar?','HKD',['09:30','09:31','09:32','09:33'],'line',
 ['Quiet open',[10,13,9,11],4,'13 − 9 = 4'],['Price spike',[10,18,7,11],11,'18 − 7 = 11'],
 'The first and last trades are unchanged. The wider intraday range is invisible in the closing price alone.'],
 ['News & economics','By how many tenths of a percentage point did actual growth exceed the forecast?','%',['Forecast','Released'],'bars',
 ['First print',[2,2.4],4,'(2.4 − 2.0) × 10 = 4 tenths'],['Revision',[2,2.1],1,'(2.1 − 2.0) × 10 = 1 tenth'],
 'Use the initial release to study the original market reaction. A revised series answers a different question.'],
 ['Data engineering','How many submitted trades are still unaccounted for?','records',['Submitted','Loaded','Rejected'],'bars',
 ['First batch',[200,170,20],10,'200 − 170 − 20 = 10'],['After replay',[200,180,20],0,'200 − 180 − 20 = 0'],
 'A known rejection differs from a missing record. Check the unique trade keys before replaying only the missing rows.'],
 ['Communication','How many minutes passed between agreement and written confirmation?','minutes after 09:00',['Request','Agreement','Confirmed'],'line',
 ['Same desk',[2,6,9],3,'09:09 − 09:06 = 3 minutes'],['Team handoff',[2,6,24],18,'09:24 − 09:06 = 18 minutes'],
 'Align clocks before reconstructing an order. Separate negotiation time from the delay in documenting the agreement.'],
 ['Reporting & controls','How many records still need a decision or correction?','records',['Accepted','Rejected','Pending'],'stack',
 ['Submitted',[85,10,5],15,'10 + 5 = 15'],['Reconciled',[96,3,1],4,'3 + 1 = 4'],
 'Delivery is only one step. Track each record until accepted, and keep an audit trail for every correction.']
];

// One applied problem per reading section. Keep the solution closed during the first reading.
const ATLAS_DRILLS = [
 ['A supplier grows sales from 80 to 100. Its peers grow from 100 to 130. Is it gaining ground?','Sales grew 25% against 30% for peers. Rebase both series to 100 and the endpoints become 125 and 130. The supplier trails by five percentage points. To claim a change in market share, check that the peers represent the market and that prices moved similarly.'],
 ['A buyer orders 60 units from A and 40 from B. A gets half its parts from plant X, B gets all of them from X. How much depends on X?','Trace each branch back to the shared plant. The dependent quantities are 60 × 0.5 = 30 and 40 × 1 = 40. That puts 70 of 100 units at risk before inventories or alternate sourcing. Reporting two direct suppliers would conceal the concentration.'],
 ['Sales rise from 100 to 120 and operating profit rises from 12 to 13. Write a two-sentence client update.','“Sales rose 20%, but operating margin fell from 12% to about 10.8%. We need the cost breakdown before attributing the decline to input prices.” Divide each period’s profit by its own sales. A rise in absolute earnings can accompany a weaker margin.'],
 ['Sales rise from 200 to 250 while margin falls from 15% to 12%. How much of the profit change comes from each driver?','Start at 30. At the old margin, the extra 50 in sales adds 7.5. Applying the three-point margin decline to the new sales base removes 7.5. The bridge ends at 30. State which input you changed first so a colleague can reproduce the bridge.'],
 ['A borrower has 18 in cash and expects 8 of operating receipts in June. Debt of 22 matures in May. Is the company covered?','The annual total appears sufficient, but the May balance is 18 − 22 = −4. Draw a dated cash schedule and identify a funding source for at least 4 before May. June receipts arrive too late for this payment.'],
 ['You hold 200 shares at 12. Each old share becomes two new shares and the new price is 6.10. What was the return?','Opening value was 2,400. You now own 400 shares worth 2,440. Ignoring dividends and fees, the return is 40 ÷ 2,400, or about 1.67%. Comparing 6.10 with 12 directly would confuse a change in units with a loss.'],
 ['A fund has a 5% issuer limit and assets of 20 million. It holds 0.7 million with another 0.2 million pending. Can it add 0.15 million?','The internal limit is 1 million. Projected exposure would reach 1.05 million, exceeding the limit by 0.05 million. Route the proposal for review. Ignoring the pending order would incorrectly show spare capacity.'],
 ['An order for 1,000 shares has fills of 450 and 350. Client allocations are 480 and 300. Which quantities need attention?','Separate completion from allocation. The order has 200 unfilled shares. Of the 800 already bought, only 780 have been assigned, leaving 20 unallocated. Sending another order for the latter 20 would increase exposure.'],
 ['System A records 98 settled trades and system B records 98. Can the reconciliation be closed?','Match the trade identifiers in both directions. A missing trade and a duplicate can leave counts unchanged. Compare quantity, currency, settlement date and cash amount on matched rows, then give each remaining difference a named owner.'],
 ['At a decision price of 100, a buyer takes 200 shares at 100.10 and 300 at 100.20. What was the cost in basis points?','The quantity-weighted price is (200 × 100.10 + 300 × 100.20) ÷ 500 = 100.16. Divide the 0.16 difference by 100 and multiply by 10,000 to obtain 16 bp. Include fees separately and specify that a positive number denotes cost.'],
 ['Dealer A offers 100 shares at 20 and another 400 at 20.10. Dealer B offers all 500 at 20.06. Compare the complete orders.','A costs 2,000 + 8,040 = 10,040. B costs 10,030. Assuming simultaneous firm quotes and identical charges, B is cheaper by 10 for the full quantity. The first displayed price alone favoured A.'],
 ['A client asks for 2 million, accepts 1.2 million by phone and receives a ticket for 2 million. What goes in the exception note?','“The confirmation exceeds the agreed size by 0.8 million. Please verify the recorded acceptance and correct the ticket before settlement.” Include the instrument, side, currency, time and message reference. Preserve the original ticket alongside its correction.'],
 ['The Hong Kong office needs EUR 3 million on Monday. A subsidiary receives EUR 3 million on Wednesday. What does a weekly total conceal?','The weekly net is zero, but Monday still requires EUR 3 million. Plot the dates on a cash ladder and verify that the later receipt can be transferred. A timing mismatch is a funding problem even when the currency totals offset.'],
 ['A dealer quotes 7.80 Hong Kong dollars per US dollar. Another screen shows 0.1282 US dollars per Hong Kong dollar. Do they disagree?','Invert the second quote. One divided by 0.1282 is about 7.8003. Rounding could explain the apparent gap. Before comparing executable prices, invert the opposite side of the spread and check the value date.'],
 ['A firm expects USD 10 million and sells USD 6 million forward. What happens if receipts fall to USD 5 million?','The original hedge ratio was 60%. It rises to 120% when the forecast falls. The firm has now committed to deliver 1 million more than it expects to receive. Flag the excess and check whether other dated receipts can cover it.'],
 ['Price A is 99.20 at 16:00. Price B is 99.80 at 17:00 after a market rally. What is the first comparison to request?','Ask for both sources at the same cut, with the same accrued-interest treatment and quote side. The raw gap is 0.60 per 100 of face value. Only the remaining difference after alignment is useful for a pricing challenge.'],
 ['The three-year spread is 80 bp and the seven-year spread is 140 bp. A four-year issue trades at 105 bp. Is it wide to this line?','Four years is one quarter of the distance from three to seven. Linear interpolation gives 80 + 0.25 × 60 = 95 bp. The issue is 10 bp wider. Confirm comparable rank and call terms before describing the spread as unusual.'],
 ['Two notes end at the same underlying price of 98. One path touched 75 and the other never fell below 90. A barrier sits at 80. Are the paths equivalent?','For a continuously monitored downside barrier, only the first path reaches the trigger. Check observation frequency, trigger wording and the payoff after activation. The final price alone cannot tell you the cash payment.'],
 ['A borrower owes 5 million. In a simple one-year scenario the probability of default is 3% and recovery on default is 40%. Estimate the undiscounted expected loss.','Loss given default is 60%, or 3 million if the event occurs. Multiply by 3% to obtain 90,000. This simplified calculation holds exposure fixed and leaves out discounting, timing and multiple economic scenarios.'],
 ['An investor needs 9 million tomorrow. Cash is 3 million. Assets marked at 8 million could be sold at a 10% discount but settle in two days. What is the gap tomorrow?','Only the 3 million is available by the deadline, leaving 6 million unfunded. Sale proceeds of 7.2 million could help on the second day. A sale price estimate alone does not resolve settlement timing.'],
 ['Three trades have values of +7, −4 and +3. The first two are in one enforceable netting set. The third is with a separate party. Calculate positive exposure.','For the first set, take max(7 − 4, 0) = 3. Add max(3, 0) = 3 for the separate party. Total current positive exposure is 6 before collateral. Without offsetting the first two trades it would be 10.'],
 ['Technology weighs 30% in the portfolio and 20% in the benchmark. It returns 8% against a total benchmark return of 5%. Estimate its allocation effect.','Under a benchmark-relative sector allocation convention, multiply the active weight of 0.10 by the excess sector return of 0.03. The result is 0.003, or 30 bp. Security selection inside the sector is a separate calculation.'],
 ['Three companies represent 20%, 30% and 50% of a fund. Their export sales shares are 80%, 40% and 10%. Estimate weighted export reliance.','Compute 0.20 × 80% + 0.30 × 40% + 0.50 × 10% = 33%. This is a weighted sales indicator. Currency hedges, local costs and pricing power can make the actual earnings response very different.'],
 ['Two equally sized assets each have 20% volatility. Compare portfolio volatility at correlations of zero and one.','At zero correlation, variances add to 0.5² × 0.2² + 0.5² × 0.2² = 0.02. Its square root is about 14.1%. At perfect positive correlation the assets move together and volatility is 20%. Test whether your risk budget can tolerate the second case.'],
 ['An ETF starts with 1,000 units at 10. It ends with 1,100 at 11. All new units were created at 11 at the end. Explain the change.','Assets rise from 10,000 to 12,100. The original units earn 1,000 and the new units contribute 1,100. Their sum equals the 2,100 increase. Different creation times would require transaction-level prices.'],
 ['A company has 50 million shares at 8 and 60% are available to public investors. What amount enters a simple float-weighted index?','Full market value is 400 million. The float-adjusted amount is 240 million. If all eligible float-adjusted values sum to 2,400 million, this company has a 10% weight before any caps.'],
 ['Strategy A earns 8% at 16% volatility. B earns 6% at 8% volatility. With cash at 2%, which has the larger simple excess return per unit of volatility?','A gives (8 − 2) ÷ 16 = 0.375. B gives (6 − 2) ÷ 8 = 0.5. Use consistent periods and fees. The ratio alone cannot show losses that occur rarely or the cost of exiting a position.'],
 ['A database has 60 disclosures and 30 estimates across 100 firms. How should the dashboard describe coverage?','Show 60% reported, 30% estimated and 10% missing. Calling the combined 90% a disclosure rate overstates the primary evidence. Repeat the comparison using reported values only and look for selection bias.'],
 ['Emissions fall from 1,000 to 900 tonnes while output falls from 500 to 400 units. Did production become less carbon intensive?','Intensity moves from 2 to 2.25 tonnes per unit, an increase of 12.5%. Absolute emissions fell 10%. Present both measures together and confirm that neither period excludes a facility counted in the other.'],
 ['A portfolio holds equal weights in issuers with intensities of 100 and 20. It cuts the first weight to 25%. Has either issuer improved?','The weighted average drops from 60 to 40. Both underlying intensities stayed constant. The reduction comes entirely from reweighting. Show issuer changes and allocation changes in separate columns.'],
 ['Two trades use ticker ABC. A reference file has ABC on two venues. What happens if you join only on ticker?','Each trade matches both rows and the result contains four records. Add venue and verify the validity dates. Group by original trade ID and require one match per trade before summing exposure.'],
 ['An issuer switches sector in July. You are analysing March holdings in December. Which sector belongs in the historical report?','Use the classification valid in March and available at the analysis cut. Store both the effective date and the date the change became known. A separate restated view may use the new classification if it is explicitly labelled.'],
 ['One desk quotes 72 per barrel and another 0.45 per litre. Assume 160 litres per barrel for this exercise. Is there a price difference?','The second quote converts to 0.45 × 160 = 72 per assumed barrel. The unit difference explains the apparent gap. Confirm grade, delivery location, currency and contract date before treating them as the same instrument.'],
 ['Trades print at 21, 24, 20 and 23. The second trade is cancelled. Rebuild the bar.','Retain the sequence 21, 20, 23. The corrected open is 21, high 23, low 20 and close 23. Recalculate volume too. Removing the print can change more than one field.'],
 ['The snapshot ends at sequence 410. The live feed begins with 410, 411, 413. Which records need attention?','The initial 410 overlaps the snapshot. Sequence 412 is missing. Avoid replaying 410, recover the missing update or request a fresh state, then reconcile the final sequence. This assumes consecutive numbering for the same stream.'],
 ['The feed receives 1,200 messages per second and processes 900. After 20 seconds arrivals drop to 600. How long does it take to catch up?','The queue grows by 300 per second for 20 seconds, leaving 6,000 messages. It then shrinks at 900 − 600 = 300 per second. Clearing the backlog takes another 20 seconds if capacity remains constant.'],
 ['Consensus was 2.8%, the release was 3.0% and the revision was 2.7%. What surprise did the market first see?','The initial surprise was +0.2 percentage points. The revision was −0.3 points relative to the first release. Comparing the final value with the original forecast would reverse the sign and misrepresent the first reaction.'],
 ['A headline says “earnings miss” but sales exceeded estimates. Which two comparisons belong in your note?','Compare actual earnings with the earnings forecast, then actual sales with the sales forecast. A margin decline may reconcile the directions. Check expenses and exceptional items before assigning a cause.'],
 ['A share rises 1.8% in the event window as its benchmark gains 1.1%. Round-trip trading costs are 0.4%. What remains?','The simple benchmark-adjusted move is 0.7 percentage points. Subtracting 0.4 points leaves 0.3 points. This arithmetic assumes an attainable entry at the start of the window. Test the effect of a realistic delay.'],
 ['Two teams request the same field. One sees 12 and the other sees 12,000. Where should the investigation start?','Check the scale metadata and currency, then inspect the raw response for the same security and date. A value expressed in thousands can explain a factor of 1,000. Keep the original unit alongside the converted field.'],
 ['An API returns 100 records on page one, 100 on page two and 18 on page three. Three keys repeat across pages. How many distinct keys remain?','With each repeated key appearing exactly twice, the unique count is 218 − 3 = 215. Preserve the conflicting rows until you know whether the repeats are identical copies or later revisions.'],
 ['A batch contains 500 orders. There are 480 successful loads, 12 known rejects and 8 timeouts. What should be replayed?','Check downstream acknowledgements for the eight uncertain records first. Some may have been booked despite the timeout. Correct the 12 rejected inputs and replay only records confirmed absent, keeping the original unique keys.'],
 ['A client sends the same order to a group chat and a dealer directly. Two staff members see it. How do you prevent a double booking?','Assign a single owner and compare client references, side, instrument, quantity and time. Confirm whether the second message repeats or amends the first. Link both messages to one decision record if they refer to the same order.'],
 ['At 10:01 a dealer quotes 99.5 for 100 units, valid for two minutes. At 10:04 the client asks for 150. Can the old quote be used as the confirmed trade?','Both the time and quantity have changed. Request fresh terms and confirm the revised quantity. Record the earlier message as an expired indication so it cannot be mistaken for an acceptance.'],
 ['A recorded call is stamped 01:05 UTC. A Hong Kong chat says 09:04 local time. Which happened first? Assume UTC+8.','The call occurred at 09:05 local time, one minute after the chat. Keep the original timestamps and document the conversion. Check clock synchronisation before interpreting very short gaps.'],
 ['A note is labelled “fixed income” but its final payment depends on a share index. Which evidence should a product reviewer request?','Obtain the current term sheet and identify the exact formula, observation dates and any protection limits. Document the equity link separately from the broad asset label. Refer the classification decision to the responsible reviewer.'],
 ['An approved list was updated at 14:00. A dealer submitted an order at 13:55 and amended it at 14:05. What should be preserved?','Keep both order versions, the time each control ran and the list version it used. Check the relevant policy on amendments and escalation. A screenshot of the latest list cannot establish what the earlier check saw.'],
 ['A batch of 80 records shows 70 accepted, 7 rejected and 3 pending. The team corrects 5 rejects and all five are accepted. What remains open?','Accepted records rise to 75. Two rejects and three pending records remain open. Link each replacement to the original row so the reconciliation still totals 80 distinct transactions.']
];
