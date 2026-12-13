// Independent teaching cases. All issuers, prices and portfolios are fictional.
const MARKET_LESSONS=[
{
 id:'c79', t:'Peer growth and the base effect', zh:'同業增長與基期效應', tool:'BI · GF', skill:'Rebase a peer chart',
 ref:'Graph Fundamentals, pp. 1–2 · Bloomberg Intelligence overview, p. 1', url:'bloomberg-terminal/research/bloomberg-intelligence/',
 sec:[
 ['Choose the comparison first','A Hong Kong retailer has more sales than its competitor in every quarter. Does that make it the faster grower? Start with BI <GO> to frame an industry question. In GF <GO>, compare the same fundamental measure across the companies. Record whether you are looking at reported sales or an estimate. Here both series contain reported quarterly revenue in HK$ millions.'],
 ['Remove scale without losing context','Rebasing sets each company to 100 in the first period. Multiply every observation by 100 and divide by that company’s starting value. Harbour moves from 200 to 240, while Beacon moves from 80 to 108. The smaller company wins on growth and the larger one adds more revenue in dollars. A chart can support both conclusions.'],
 ['Defend the comparison','Align fiscal periods and check for acquisitions, differences in store openings and changes in reporting currency. A small base can produce dramatic percentages from modest cash gains. A company with almost no initial sales needs a separate discussion in absolute amounts. For a seasonal business, compare the same quarter a year earlier before calling the latest slope a trend.']
 ],
 terms:[['rebasing','重設基期','Expressing a series relative to its starting value.'],['reported sales','已公布銷售額','Sales already disclosed for a completed period.'],['fiscal periods','財政期間','Reporting intervals used in the accounts.']],
 visual:['Who grew faster?', 'line',['Q1','Q2','Q3','Q4'],['Harbour','Beacon'],[
 ['Revenue','HK$m',[200,214,208,240],[80,87,92,108],'Harbour added HK$40m. Beacon added HK$28m.'],
 ['Base 100','index',[100,107,104,120],[100,108.75,115,135],'Beacon gained 35% against 20% for Harbour. Rebasing changes the ranking.']]],
 recall:['Which business had the higher growth rate?',['Harbour','Beacon','Both gained 20%'],1,'Divide the change by the first quarter. Beacon gained 28 on 80, or 35%.'],
 title:'A slide for the retail analyst',setup:'A second pair of stores reports annual sales in HK$ millions. North moves from 120 to 144 and South moves from 40 to 54. The director says North grew three times faster because its initial revenue was three times larger.',
 qs:[['What is the final South index with a base of 100?',['135','114','154'],0,'54 ÷ 40 × 100 gives 135.'],['Which comparison measures incremental sales?',['35% versus 20%','144 versus 54','24 versus 14'],2,'Subtract the opening amount from closing revenue for each company.'],['What would best isolate expansion from underlying store growth?',['New logo designs','Comparable sales for stores open in both periods','A later share price'],1,'Matching the store population helps control for changes in footprint.']],
 task:'Correct the ranking in two sentences. State both absolute and relative growth.',
 model:'South grew faster at 35%, compared with 20% for North. North added HK$24m of sales against HK$14m for South, so it contributed more in dollars.',
 rows:[['North start',120,'HK$m'],['North end',144,'HK$m'],['South start',40,'HK$m'],['South end',54,'HK$m']],
 tasks:['Rebase both revenue series to 100.','Calculate the advantage of the faster grower in percentage points.'],
 solution:['=100*B3/B2 gives 120 for North. =100*B5/B4 gives 135 for South.','=(B5/B4-B3/B2)*100 gives 15 percentage points. Keep both rows on the same period.'],
 check:['How many percentage points separate the two growth rates?',15,'Subtract 20 from 35.'],
 brief:'The indexed gap is 15 points. Request comparable-store figures before attributing the difference to stronger customer demand.'
},
{
 id:'c80', t:'What did the analyst know on the release date?',zh:'發布當日與時點數據',tool:'Point-in-time financials',skill:'Rebuild the information set',
 ref:'Company Financials, Estimates and Pricing Point-in-Time, p. 1',url:'data/enterprise-catalog/cofi/',
 sec:[
 ['Separate the clocks','A December fiscal year does not make the annual results available in December. A point-in-time dataset lets the researcher ask which observation was available at a particular decision time. Store the fiscal period, publication timestamp, first usable timestamp and version separately. Convert timestamps to a common time zone before ordering them.'],
 ['Freeze the decision','At 09:00 an analyst records expected earnings per share of HK$2.00. At 12:00 the issuer reports HK$2.20. At 16:00 a correction replaces the number with HK$2.10. A 13:00 decision can use the noon release if it had reached the desk. Replacing it with the corrected figure creates look-ahead bias. A later review of the latest accounts legitimately uses the correction.'],
 ['Test the join','Join by company, fiscal period, metric and basis. Keep only observations available by the cut-off, then take the latest eligible version. Keep the forecast captured before publication. A missing observation is a reason to document a gap, not permission to fill it with a future value. Compare the result against a deliberately late snapshot to detect leakage.']
 ],
 terms:[['point-in-time dataset','時點數據集','A history preserving which information was available at each cut-off.'],['look-ahead bias','前視偏差','Using information unavailable at the simulated decision time.'],['cut-off','截止時間','The latest eligible time for an observation.']],
 visual:['One period, two histories','events',['09:00','12:00','16:00'],[],[
 ['At 13:00','HK$ per share',[2,2.2,null],['Forecast','First report','Pending'],'The first release beat the frozen forecast by 10%.'],
 ['At 17:00','HK$ per share',[2,2.2,2.1],['Forecast','First report','Correction'],'The corrected beat is 5%. The earlier snapshot must remain reproducible.']]],
 recall:['Which actual was available at 13:00?',['HK$2.10','HK$2.00','HK$2.20'],2,'The correction had not arrived. The earlier 2.00 was a forecast.'],
 title:'A late change to quarterly earnings',setup:'The pre-release estimate is HK$4.00. Earnings of HK$4.60 are available at 10:02. At 13:30 the company revises the number to HK$4.40. You must reproduce a decision made at 11:00.',
 qs:[['Which timestamp controls the decision snapshot?',['The year-end date','The time the value became available','Today’s download time'],1,'A result is usable only when available by the decision time.'],['What was the surprise at 11:00?',['15%','10%','5%'],0,'0.60 divided by 4.00 gives 15%.'],['How should the later revision be recorded?',['Remove the earlier figure','Apply it to all earlier snapshots','Append a version with its own timestamp'],2,'A version history preserves both the original decision and the latest data.']],
 task:'Explain to a reviewer why two exports disagree without accusing either team of a calculation error.',
 model:'The 11:00 snapshot shows a 15% beat. The revised figure available from 13:30 reduces that to 10%. I have retained both versions against their respective timestamps.',
 rows:[['Consensus',4,'HK$'],['10:02 actual',4.6,'HK$'],['13:30 update',4.4,'HK$']],
 tasks:['Compute both earnings surprises against the frozen forecast.','Quantify the overstatement if someone labels the early surprise as the final one.'],
 solution:['=B3/B2-1 gives 15%. =B4/B2-1 gives 10%. Format both as percentages.','=(B3-B4)/B2*100 gives 5 percentage points.'],
 check:['By how many percentage points did the surprise shrink?',5,'Compare both numbers against 4.00. The revision is 0.20 per share.'],
 brief:'The change reflects a different data vintage. Keep the initial release in the historical decision log and the corrected figure in the latest accounts.'
},
{
 id:'c81',t:'One share class, several trading venues',zh:'股份類別與交易場所',tool:'FIGI · Reference data',skill:'Audit an identifier join',
 ref:'FIGI Allocation Rules, section 1.4, p. 6',url:'https://www.openfigi.com/assets/local/figi-allocation-rules.pdf#page=6',
 sec:[
 ['Ask what one row represents','An equity position arrives with a share class identifier. The market data table contains a record for each trading venue. One position can therefore match several prices. Before any join, state the grain of each table in plain English. A position is an economic exposure. A quotation identifies where a price was observed.'],
 ['Choose the correct identifier','In the equity hierarchy described by the FIGI allocation rules, a venue FIGI identifies a specific instrument on a trading venue. A composite FIGI groups relevant trading venues within a market. A share class FIGI can link the same class across markets. The labels in the exercise are fictional aliases. Never manufacture an identifier from a ticker.'],
 ['Reconcile before valuing','Match on the approved venue, quote currency and valuation timestamp. If policy requires a composite price, source that price explicitly. Keep unmatched positions in an exception report. Compare row counts and total units before and after the join. Removing duplicate rows blindly can discard valid lots or conceal multiple price candidates.']
 ],
 terms:[['grain','數據粒度','The meaning of one record in a dataset.'],['composite FIGI','綜合金融工具識別碼','An identifier grouping trading venues in a market.'],['share class FIGI','股份類別識別碼','An identifier linking the same share class across markets.']],
 visual:['Where did the extra shares come from?','tree',['Share class','Market','Venue'],[],[
 ['All matches','units',[1000,1000],['Venue A','Venue B'],'One 1,000-unit holding is repeated twice. A naive sum doubles exposure.'],
 ['Approved venue','units',[1000,0],['Venue A','Excluded B'],'Retain one authorised price for this position. The source quantity still equals 1,000.']]],
 recall:['What should remain unchanged after assigning one price to the position?',['Total position units','The number of quote candidates','All venue names'],0,'A pricing join must preserve the holding. The two venues are alternatives.'],
 title:'A valuation file triples the position',setup:'The custodian reports 2,500 shares. A share-class join returns three price records for the same holding. All prices are HK$12 in this simplified example. Policy designates a single closing source.',
 qs:[['What is the approved value?',['HK$90,000','HK$30,000','HK$7,500'],1,'2,500 shares times HK$12 equals HK$30,000.'],['Which test detects this error even if prices differ?',['Count decimal places','Compare average prices','Sum units by original position ID before and after the join'],2,'Repeated quantity inflates the post-join sum.'],['What should happen if the designated price is missing?',['Flag the position for review','Select the highest quote','Drop the holding'],0,'An explicit exception preserves the position and exposes the missing input.']],
 task:'Write an exception note with the affected quantity, excess valuation and proposed correction.',
 model:'One holding of 2,500 shares matched three prices. This inflated the draft value by HK$60,000. Please apply the approved price source and reconcile units before release.',
 rows:[['Shares',2500,'units'],['Source price',12,'HK$'],['Matches',3,'rows']],
 tasks:['Compare a naive sum with a one-price valuation.','Find the duplicated value and propose a control.'],
 solution:['=B2*B3*B4 gives 90,000. =B2*B3 gives 30,000.','=B2*B3*(B4-1) gives 60,000. Require one approved price per original position.'],
 check:['How many extra shares appear in the naive sum?',5000,'Two additional copies of 2,500 create the overstatement.'],
 brief:'The row count expanded threefold while the economic position stayed fixed. Record the exception and test uniqueness on the approved key.'
},
{
 id:'c82',t:'Rebuilding a candle from individual trades',zh:'從逐筆成交重建蠟燭圖',tool:'Tick History · OHLC',skill:'Validate a price bar',
 ref:'Tick History – OHLC Bar, p. 1',url:'data/enterprise-catalog/',
 sec:[
 ['Read the four prices','A one-minute candle compresses a sequence of eligible trades. Its open is the first price, its high and low are the extremes and its close is the last price. A candle preserves very little about the path between those points. The body connects open and close. The wick spans the low and high.'],
 ['Define eligibility before looking at the result','The supplied OHLC guide distinguishes trade inputs from quote inputs and highlights the importance of filters. In our simulated trade tape an erroneous print is cancelled. It belongs in the audit trail but drops out of the corrected bar. Do not delete a trade simply because its price looks unusual. Check its status and the rules for the series.'],
 ['Build an exception trail','Use exchange time and a sequence number to break timestamp ties. Assign an event at exactly 10:01:00 to the new minute under a left-closed interval. Recompute all four fields after a cancellation. A cancelled first or last trade changes the body as well as the wick. If no trades survive, flag an empty interval instead of inventing a transaction.']
 ],
 terms:[['wick','影線','The line extending the body to the eligible extremes.'],['trade tape','逐筆成交記錄','A time-ordered record of transactions.'],['sequence number','序列號','A field that resolves the order of events with identical timestamps.']],
 visual:['A cancelled print at 10:01','candle',['10:00','10:01','10:02'],[],[
 ['Raw tape','HK$',[[100,103,99,102],[102,111,100,101],[101,104,100,103]],[],'The middle high of 111 came from a subsequently cancelled print.'],
 ['Corrected','HK$',[[100,103,99,102],[102,104,100,101],[101,104,100,103]],[],'The middle range falls from 11 to 4. Its open and close are unchanged.']]],
 recall:['Which field changed in the middle candle?',['Close','High','Open'],1,'Removing the cancelled interior maximum shortened the upper wick.'],
 title:'A disputed morning range',setup:'Five trades occur in order at HK$48, HK$51, HK$57, HK$49 and HK$50. The exchange subsequently cancels the third trade. There are no other events.',
 qs:[['What is the corrected close?',['HK$51','HK$49','HK$50'],2,'The last eligible trade remains 50.'],['What is the corrected high?',['HK$51','HK$57','HK$50'],0,'51 is the highest remaining eligible price.'],['Which evidence warrants removing the third print?',['Its distance from the average','The matching cancellation message','The colour of the candle'],1,'A linked cancellation establishes the trade status.']],
 task:'Write a corrected market data note and identify the fields that stayed unchanged.',
 model:'The cancellation reduces the high from HK$57 to HK$51. The opening price, low and close remain HK$48, HK$48 and HK$50. The original trade and cancellation are retained for review.',
 rows:[['Trade 1',48,'valid'],['Trade 2',51,'valid'],['Trade 3',57,'cancelled'],['Trade 4',49,'valid'],['Trade 5',50,'valid']],
 tasks:['Compute the raw range.','Filter the status column before computing the corrected high and low.'],
 solution:['=MAX(B2:B6)-MIN(B2:B6) gives 9.','=MAXIFS(B2:B6,C2:C6,"valid")-MINIFS(B2:B6,C2:C6,"valid") gives 3.'],
 check:['By how many HK dollars did the range shrink?',6,'The range falls from 9 to 3.'],
 brief:'The raw range overstated eligible price movement by HK$6. Rebuild the interval from status-filtered records and retain the event identifiers.'
},
{
 id:'c83',t:'VWAP and the cost of execution',zh:'成交量加權均價與執行成本',tool:'VWAP · BTCA',skill:'Measure signed execution cost',
 ref:'Bloomberg Trading Analytics, p. 1',url:'trading/trade-analytics/btca/',
 sec:[
 ['Choose a fair comparison','In the supplied trading analytics guide, VWAP <GO> is a starting point for price and volume analysis. BTCA <GO> addresses post-trade transaction costs. Define the comparison window, eligible venues, side and fee treatment before reading the outcome. A benchmark selected after seeing the fills invites a biased conclusion.'],
 ['Give volume its proper weight','Volume-weighted average price divides total traded value by total eligible quantity. If a hundred shares trade at HK$10 and three hundred at HK$12, the market VWAP is HK$11.50. A simple mean gives HK$11 and overweights the quiet interval. Keep market transactions separate from your own executed quantities when calculating the two averages.'],
 ['Put a sign on the difference','For a buy, define positive cost as execution price minus benchmark. For a sale, reverse the subtraction. Divide by the benchmark and multiply by 10,000 to express the difference in basis points. A favourable VWAP comparison can coexist with large costs relative to the decision price if the market moved before execution. State the benchmark and any exclusions in the final note.']
 ],
 terms:[['comparison window','比較時段','The interval used to select eligible market observations.'],['executed quantities','已成交數量','The sizes actually filled for an order.'],['decision price','決策價格','The price observed when the decision was made.']],
 visual:['Two prices, unequal trading activity','weight',['HK$10','HK$12'],[],[
 ['Equal weights','shares',[200,200],[],'The two prices receive equal weight. The average is HK$11.00.'],
 ['Trade weights','shares',[100,300],[],'The higher price carries 75% of volume. VWAP rises to HK$11.50.']]],
 recall:['A buy fills at HK$11.30. Which comparison is favourable?',['The equal-weight average','Neither','The trade-weighted average'],2,'The fill is 20 cents below VWAP but 30 cents above the simple mean.'],
 title:'A buy order that looks expensive',setup:'The eligible market trades 2,000 shares at HK$49 and 6,000 at HK$51. A client buys 4,000 shares at an average HK$50.60. Ignore commissions. The comparison covers the same market window.',
 qs:[['What is market VWAP?',['HK$50.50','HK$50','HK$50.60'],0,'The two weights are one quarter and three quarters.'],['What is the buy cost in cash?',['HK$2,400','HK$400','HK$800'],1,'The premium is HK$0.10 on each of 4,000 shares.'],['If the same price were a sale, what would the cost be under this convention?',['HK$400','Zero','−HK$400'],2,'A sale above the benchmark is favourable, so signed cost is negative.']],
 task:'Send the execution desk a two-line result with side, benchmark, basis points and scope.',
 model:'The buy finished HK$400 above interval VWAP, an adverse 19.8 basis points before commissions. Please confirm that market volume covers the same venues and order window.',
 rows:[['Price A',49,'HK$'],['Size A',2000,'shares'],['Price B',51,'HK$'],['Size B',6000,'shares'],['Buy fill',50.6,'HK$'],['Order size',4000,'shares']],
 tasks:['Calculate market VWAP in D2.','Calculate the signed buy cost in cash and basis points.'],
 solution:['=(B2*B3+B4*B5)/(B3+B5) gives 50.50.','=(B6-D2)*B7 gives 400. =(B6/D2-1)*10000 gives 19.802 basis points.'],
 check:['Enter the buy cost in basis points to one decimal place.',19.8,'Divide 0.10 by 50.50 and multiply by 10,000.'],
 brief:'The cash and rate measures reconcile. Compare an arrival-price benchmark separately to identify movement before the first fill.'
},
{
 id:'c84',t:'A fixing window is not a closing quote',zh:'定盤窗口與收市報價',tool:'BFIX · FX benchmarks',skill:'Compare weighting rules',
 ref:'BFIX Methodology, version 15, section 2, p. 6',url:'indices/fx-fixings-reference-rates/',
 sec:[
 ['Identify the contractual rate','Ask for the pair, quotation direction, rate type, fixing time, time zone and applicable calendar. A benchmark rate represents a defined observation process. A trader’s last executable quote is a different observation and can diverge without an error. Do not substitute one for the other because a file arrived late.'],
 ['Why the clock matters','The supplied BFIX methodology describes averaging observations within a time slice and giving equal weight to slices in the relevant calculation. Here we use a miniature three-slice example with invented midpoints. It illustrates weighting only. It does not reproduce a published fixing or implement the provider’s full input rules.'],
 ['Rebuild the difference','One slice contains three identical updates while each other slice has one. Pooling all messages gives the busy slice three times the influence. First aggregate within each slice and then average the slice means. If a slice has no eligible data, consult the applicable fallback rule before calculating. Zero is not a valid replacement for a missing exchange rate.']
 ],
 terms:[['quotation direction','報價方向','Which currency is expressed per unit of the other.'],['time slice','時間切片','One interval within the observation window.'],['fallback rule','備用規則','The prescribed action when normal inputs are unavailable.']],
 visual:['Five updates across three slices','weight',['7.80','7.86','7.83'],[],[
 ['Each update','votes',[1,3,1],[],'The busy slice has 60% of all messages. The pooled average is 7.842.'],
 ['Each slice','votes',[1,1,1],[],'Each slice now counts once. The three means average 7.830.']]],
 recall:['Why does the equal-slice average fall?',['The highest slice loses weight','The lowest price is discarded','A missing value becomes zero'],0,'The 7.86 slice moves from 60% of the weight to one third.'],
 title:'A treasury conversion check',setup:'A fictional EUR receipt of 200,000 is translated using three equally weighted HKD per EUR observations of 8.40, 8.46 and 8.49. The draft uses the final observation alone.',
 qs:[['What is the three-point average?',['8.46','8.45','8.49'],1,'25.35 divided by 3 gives 8.45.'],['Which result does the last quote produce?',['HK$1,690,000','HK$1,680,000','HK$1,698,000'],2,'Multiply EUR 200,000 by 8.49 HKD per EUR.'],['What must be checked before replacing a contractual fixing?',['The documented rate definition and fallback','The most favourable rate','Only the last tick'],0,'The contract and methodology establish which observation is appropriate.']],
 task:'Write a control note separating a classroom estimate from an official rate.',
 model:'The three-slice estimate is 8.45 HKD per EUR. The closing quote overstates this illustration by HK$8,000. Please verify the designated source and fixing time before booking any conversion.',
 rows:[['Slice 1',8.40,'HKD per EUR'],['Slice 2',8.46,'HKD per EUR'],['Slice 3',8.49,'HKD per EUR'],['Receipt',200000,'EUR']],
 tasks:['Calculate the equal-slice result.','Compare translated cash against a last-observation calculation.'],
 solution:['=AVERAGE(B2:B4) gives 8.45.','=(B4-AVERAGE(B2:B4))*B5 gives HK$8,000.'],
 check:['By how much does the final quote overstate the estimate in HK dollars?',8000,'Multiply the rate difference of 0.04 by the EUR amount.'],
 brief:'Record the quote direction and rate source together. The last observation is suitable only if the instruction specifies it.'
},
{
 id:'c85',t:'Challenging an evaluated bond price',zh:'債券估值覆核',tool:'BVAL · Price review',skill:'Separate evidence from opinion',
 ref:'BVAL Score factsheet, p. 2 · BVAL Price Challenge Process, pp. 3–4',url:'data/enterprise-catalog/pricing/evaluated-pricing/',
 sec:[
 ['Identify the question','A portfolio manager points to a lower broker price. First decide whether the desk wants confirmation of a move or disputes the evaluated level. A confirmation asks whether the observed change was intended. A challenge offers evidence that the level may be inappropriate. Neither request proves an error.'],
 ['Compare on the same basis','Reconcile the identifier, currency, settlement date, time zone and accrued interest. A dirty price includes accrued interest. Subtract accrued interest per 100 to compare it with a clean price per 100. A difference may disappear before any modelling question arises. A small indicative quote at another time may still deserve less weight than a recent trade of comparable size.'],
 ['Interpret the score','The BVAL Score describes the amount and consistency of inputs used in evaluation. It is not a credit rating, a probability that a price is correct or a guarantee of executable size. For a dispute, attach the dated observation, size, side, price convention and source. Keep the independent response and record the decision separately from the original evidence.']
 ],
 terms:[['dirty price','全價','Bond price including accrued interest.'],['clean price','淨價','Bond price excluding accrued interest.'],['indicative quote','參考報價','A price indication without a firm commitment to transact.']],
 visual:['The basis behind a price gap','compare',['Evaluation','Broker'],[],[
 ['As received','per 100',[99,99.8],[],'The evaluation is clean. The broker supplied a dirty price including 0.70 accrued.'],
 ['Both clean','per 100',[99,99.1],[],'Subtract accrued interest. Only 0.10 remains to investigate.']]],
 recall:['How much of the original 0.80 difference remains after alignment?',['0.70','0.10','0.80'],1,'99.80 less 0.70 gives 99.10, against a 99.00 clean evaluation.'],
 title:'A clean-price exception',setup:'A HK$8m face position is valued at 97.60 clean. A comparable broker observation is 98.15 dirty with 0.35 accrued per 100. Both refer to the same settlement date.',
 qs:[['Which clean price should be compared?',['97.80','98.50','98.15'],0,'Subtract accrued interest of 0.35.'],['What is the remaining cash difference?',['HK$44,000','HK$1,600','HK$16,000'],2,'Multiply 0.20 per 100 by 8 million face.'],['Which supporting evidence is most useful?',['A stronger opinion','A dated comparable trade with size and side','An unrelated credit rating'],1,'A time-matched observation can be checked against the evaluation inputs.']],
 task:'Ask for a review without presenting the discrepancy as a confirmed error.',
 model:'The comparable clean price is 97.80, 0.20 above the evaluation. The difference represents HK$16,000 on our face amount. Please review the attached time-stamped trade and confirm the pricing basis.',
 rows:[['Face',8000000,'HK$'],['Evaluation',97.6,'clean'],['Observation',98.15,'dirty'],['Accrued',.35,'per 100']],
 tasks:['Convert the broker observation to a clean price.','Measure the remaining difference in cash.'],
 solution:['=B4-B5 gives 97.80.','=(B4-B5-B3)*B2/100 gives HK$16,000.'],
 check:['What cash difference remains in HK dollars?',16000,'Multiply the clean difference by face value and divide by 100.'],
 brief:'The basis adjustment explains HK$28,000 of the raw HK$44,000 difference. Review the remaining HK$16,000 against independent evidence.'
},
{
 id:'c86',t:'ETF flows versus market performance',zh:'基金流量與市值變化',tool:'ETP flows',skill:'Reconcile a change in net assets',
 ref:'Exchange Traded Products (ETP) Flows, p. 1',url:'data/enterprise-catalog/funds/',
 sec:[
 ['Separate the two drivers','Assets under management can rise while investors withdraw capital. For a single share class, net assets equal net asset value per unit times units outstanding. A gain in the underlying portfolio can outweigh a reduction in units. Secondary-market turnover alone cannot identify net creations.'],
 ['Build an exact bridge','Use an opening unit count of 10 million and opening NAV of HK$10. At the close there are 9.5 million units at HK$11. The original units earn HK$10m in aggregate. Under a closing-NAV convention the 0.5 million reduction removes HK$5.5m. The two effects sum to the HK$4.5m increase in net assets.'],
 ['State the limits','This classroom bridge estimates net flow using closing NAV. It does not reconstruct the provider’s proprietary methodology or the exact cash paid intraday. Check for share splits, distributions, missing NAVs and currency translation. If an issuer reports actual creation and redemption cash, reconcile any difference arising from pricing times.']
 ],
 terms:[['units outstanding','流通份額','The number of fund units in issue.'],['net creations','淨增設份額','Units created less units redeemed.'],['closing NAV','收市資產淨值','The end-of-period value per unit in this example.']],
 visual:['Rising assets, falling units','bridge',['Opening','Market','Flow','Closing'],[],[
 ['Redemption','HK$m',[100,10,-5.5,104.5],[],'Units fall to 9.5m. A negative flow offsets part of the market gain.'],
 ['Creation','HK$m',[100,10,5.5,115.5],[],'Units rise to 10.5m. The same market gain now combines with an inflow.']]],
 recall:['In the redemption scenario, why did assets still rise?',['Turnover was positive','Redemptions raised NAV','The market gain exceeded the outflow'],2,'The gain of 10 exceeded the estimated outflow of 5.5.'],
 title:'A fund with falling assets and new money',setup:'A fund starts with 4 million units at HK$25. It ends with 4.2 million at HK$22. Ignore distributions. Value the unit change at closing NAV.',
 qs:[['What are closing net assets?',['HK$92.4m','HK$88m','HK$105m'],0,'4.2 million units multiplied by HK$22 gives HK$92.4m.'],['What is estimated flow?',['−HK$7.6m','+HK$4.4m','−HK$12m'],1,'0.2 million new units at HK$22 imply an inflow of HK$4.4m.'],['What would distort the share count calculation?',['Matching currency','A constant reporting date','An unadjusted unit split'],2,'A split can change the unit count with no investor flow.']],
 task:'Explain the difference between asset growth and subscriptions in a client note.',
 model:'Net assets fell HK$7.6m despite an estimated HK$4.4m inflow. The HK$12m market decline more than offset new subscriptions under the closing-NAV convention.',
 rows:[['Opening units',4,'millions'],['Opening NAV',25,'HK$'],['Closing units',4.2,'millions'],['Closing NAV',22,'HK$']],
 tasks:['Separate the market and unit effects.','Check that the effects sum to the change in assets.'],
 solution:['=B2*(B5-B3) gives −12. =(B4-B2)*B5 gives +4.4. Both are in HK$ millions.','=B4*B5-B2*B3 gives −7.6, equal to −12 + 4.4.'],
 check:['What is the estimated inflow in HK$ millions?',4.4,'Multiply the additional 0.2 million units by 22.'],
 brief:'Report both components with the valuation convention. The net asset change alone would have suggested the wrong flow direction.'
},
{
 id:'c87',t:'Can a fund meet a redemption on time?',zh:'基金贖回與流動性壓力',tool:'LQAP · Liquidity',skill:'Stress a liquidation schedule',
 ref:'Liquidity Assessment of Portfolios (LQAP), p. 1',url:'risk/lqa/',
 sec:[
 ['Start with settled cash','The LQAP guide frames liquidity in terms of time, cost and normal versus stressed conditions. For this exercise, a fund has HK$4m of usable cash and owes HK$16m by the end of day three. It can sell HK$6m a day under normal conditions. Proceeds become usable one business day after each sale. Ignore costs for the first pass.'],
 ['Move receipts by one day','Day one trading cannot fund a payment due at the day one close. Day two receives the first HK$6m and day three receives the second HK$6m. A third sale settles too late. A stressed capacity of HK$3m per day leaves only HK$10m available on day three, a HK$6m gap.'],
 ['Test feasibility again','The original schedule assumes no fees, failed trades or price impact. Even a small cost could break the normal case because there is no cushion. Verify eligible holdings, settlement calendars, currency conversion and whether the quoted capacity remains available under stress. Keep funding alternatives separate until their terms and timing have been confirmed.']
 ],
 terms:[['usable cash','可用現金','Money available to meet the payment deadline.'],['stressed capacity','壓力情境出售能力','Assumed sale volume under adverse conditions.'],['price impact','價格衝擊','A change in execution price associated with trading size.']],
 visual:['Cash available by the deadline','line',['Day 1','Day 2','Day 3'],['Settled','Due'],[
 ['Normal','HK$m',[4,10,16],[16,16,16],'The fund reaches the target exactly at the deadline, before costs.'],
 ['Stressed','HK$m',[4,7,10],[16,16,16],'The gap is HK$6m. A day-three sale cannot fix it under next-day settlement.']]],
 recall:['How many days of sales can fund the day-three payment?',['Two','Three','One'],0,'Day one and day two sales settle in time. Day three sales settle on day four.'],
 title:'A fee turns a match into a deficit',setup:'A HK$20m redemption is due at the end of day three. The fund has HK$8m cash. It can sell HK$6m on each day, settling the next business day. Trading costs are 0.5% of sale value.',
 qs:[['How much gross sale value can settle in time?',['HK$18m','HK$12m','HK$6m'],1,'Two settlement-eligible days at HK$6m each produce HK$12m.'],['What is net cash at the deadline?',['HK$20m','HK$19.4m','HK$19.94m'],2,'8 + 12 × 0.995 equals 19.94.'],['Which event could worsen the gap?',['A settlement delay','A lower fee','More cleared cash'],0,'A delay can push an otherwise eligible receipt past the deadline.']],
 task:'Brief the liquidity manager on the shortfall and request a specific timing check.',
 model:'Expected settled cash is HK$19.94m, HK$60,000 short after costs. Please confirm settlement cut-offs and the availability of additional cleared cash before day three.',
 rows:[['Payment',20,'HK$m'],['Opening cash',8,'HK$m'],['Daily capacity',6,'HK$m'],['Eligible days',2,'days'],['Trading cost',.005,'decimal']],
 tasks:['Compute cash after costs.','Convert the remaining deficit into HK dollars.'],
 solution:['=B3+B4*B5*(1-B6) gives 19.94 million.','=MAX(0,B2-B3-B4*B5*(1-B6))*1000000 gives HK$60,000.'],
 check:['How many HK dollars are missing at the deadline?',60000,'A 0.5% fee on HK$12m removes HK$60,000.'],
 brief:'The gross proceeds cover the request but the net schedule fails. Include the cost and settlement lag in the sign-off.'
},
{
 id:'c88',t:'Explaining active return one effect at a time',zh:'主動回報歸因',tool:'PORT · Attribution',skill:'Reconcile a performance report',
 ref:'Bloomberg Performance Attribution Model, pp. 3–4',url:'bloomberg-terminal/portfolio-analytics/',
 sec:[
 ['Build two hypothetical portfolios','Start with the benchmark. Change only its sector weights to those of the portfolio. The difference measures an allocation effect. Return to the benchmark and change only the sector returns to those of the portfolio. The second difference measures a selection effect. This lesson uses a single period with beginning weights, no cash flows and no fees.'],
 ['Find the missing term','The actual portfolio changes both sets of inputs. The interaction effect in each sector equals the active weight times the difference in sector returns. Add the effects across sectors. Their sum must reconcile to portfolio return less benchmark return. Some reports combine interaction with selection. Label the convention before comparing two systems.'],
 ['Read a contribution as a contribution','A technology sector that beats its benchmark by two percentage points contributes only one point of pure selection if the benchmark weight is 50%. An overweight adds a separate interaction. Mixing returns, contributions and weights can make an accurate report sound inconsistent. Reconcile in basis points before preparing the client explanation.']
 ],
 terms:[['allocation effect','配置效應','The effect of changing weights at benchmark returns.'],['selection effect','選股效應','The effect of changing sector returns at benchmark weights.'],['interaction effect','交互效應','The combined impact of active weights and active sector returns.']],
 visual:['Two ways to present the same 180 bp','bridge',['Index','Allocation','Selection','Interaction','Fund'],[],[
 ['Separate','bp',[500,60,100,20,680],[],'Allocation, selection and interaction add 180 bp in total.'],
 ['Combined','bp',[500,60,120,0,680],[],'Interaction is included in selection. The portfolio return stays at 680 bp.']]],
 recall:['If selection includes interaction, what selection figure is reported?',['100 bp','120 bp','180 bp'],1,'Add the 20 bp interaction to 100 bp pure selection. Keep allocation separate.'],
 title:'Sector bets in a two-sector fund',setup:'The index holds 50% technology and 50% utilities. Index sector returns are 8% and 2%. The fund holds 60% technology and 40% utilities. Its sector returns are 10% and 2%. Use separate interaction.',
 qs:[['What is the index return?',['6.8%','6%','5%'],2,'Each index return has a weight of one half.'],['What is pure allocation?',['60 bp','100 bp','20 bp'],0,'The overweight earns 0.10 × 8% and the underweight removes 0.10 × 2%.'],['Why is the interaction positive?',['Utilities declined','The fund overweighted the sector where it also beat the index','All sector weights were equal'],1,'The technology active weight and excess sector return are both positive.']],
 task:'Explain the 180 bp gap without double counting the interaction.',
 model:'The fund earned 6.8% against 5.0%. Sector allocation added 60 bp, pure selection added 100 bp and the interaction added 20 bp. Together they explain all 180 bp.',
 rows:[['Index tech weight',.50,'decimal'],['Fund tech weight',.60,'decimal'],['Index tech return',.08,'decimal'],['Fund tech return',.10,'decimal'],['Utilities return',.02,'decimal']],
 tasks:['Use the residual weight for utilities and calculate both returns.','Check all three effects against the difference.'],
 solution:['=B2*B4+(1-B2)*B6 gives 5%. =B3*B5+(1-B3)*B6 gives 6.8%.','Multiply each by 10,000 for basis points. Allocation =(B3-B2)*(B4-B6), selection =B2*(B5-B4), interaction =(B3-B2)*(B5-B4). The sum is 180 bp.'],
 check:['What is the interaction in basis points?',20,'Multiply 0.10 by 0.02 and then by 10,000.'],
 brief:'The reconciliation residual is zero. If the client template shows only allocation and selection, label selection as inclusive of interaction.'
},
{
 id:'c89',t:'Economic surprises and forecast revisions',zh:'經濟數據意外與預測修訂',tool:'Economic forecasts',skill:'Write a release-day note',
 ref:'Individual Economist Estimates, p. 1',url:'bloomberg-terminal/research/economics/',
 sec:[
 ['Freeze the forecast panel','A survey gathers individual forecasts for the same release. Check that the forecasts refer to the same month, units and seasonal adjustment. Choose the panel cut-off before the release. Sort the observations and take the median for this exercise. A dramatic outlier can move the mean without changing the middle forecast.'],
 ['Separate the two comparisons','The release surprise compares the new figure with the frozen expectation. The revision compares two published estimates for an earlier period. The change from the prior month compares the new period with a stated earlier vintage. These comparisons can point in different directions. Record them on different lines.'],
 ['Review forecasting skill carefully','A single accurate call may reflect chance. For repeated releases, compare the same panel on common dates. Define signed error as actual less forecast. Absolute error measures distance regardless of direction. Compare first releases with the forecasts if you are studying the information seen on announcement day. Use final values only for a separately labelled question.']
 ],
 terms:[['panel cut-off','預測樣本截止時間','The last time a forecast can enter the comparison.'],['release surprise','公布值與預期之差','The new figure less the chosen pre-release forecast.'],['absolute error','絕對誤差','The size of an error without its sign.']],
 visual:['One release, two comparisons','compare',['Reference','Release'],[],[
 ['Versus forecast','%',[2.6,2.8],[],'The figure beat expectations by 0.2 percentage points.'],
 ['Versus prior','%',[3.1,2.8],[],'The same figure was 0.3 percentage points below the prior period.']]],
 recall:['Can a release beat consensus while falling from last month?',['No','Only after rounding','Yes, the reference figures differ'],2,'The new 2.8% is above 2.6% but below 3.1%.'],
 title:'The headline says inflation accelerated',setup:'Five year-on-year inflation forecasts are 2.1%, 2.3%, 2.4%, 2.5% and 3.7%. The first release is 2.6%. Last month was initially reported at 2.9% and is now revised to 2.8%.',
 qs:[['What is the median forecast?',['2.4%','2.6%','2.5%'],0,'2.4% is the third value of the five ordered observations.'],['What is the change from the revised prior reading?',['+0.2 points','−0.2 points','−0.3 points'],1,'Subtract the revised 2.8% from 2.6%.'],['How large was the revision to last month?',['+0.1 points','−0.2 points','−0.1 points'],2,'The revision is 2.8 minus 2.9, independent of this month’s release.']],
 task:'Write a headline and a supporting sentence that distinguish the surprise from the trend.',
 model:'Inflation slows despite an upside surprise. The 2.6% print exceeded the survey median by 0.2 percentage points but came in 0.2 points below the revised prior reading.',
 rows:[['Forecast A',2.1,'%'],['Forecast B',2.3,'%'],['Forecast C',2.4,'%'],['Forecast D',2.5,'%'],['Forecast E',3.7,'%'],['Release',2.6,'%'],['Prior first',2.9,'%'],['Prior revised',2.8,'%']],
 tasks:['Compare the median and arithmetic mean.','Compute surprise, trend and prior revision in percentage points.'],
 solution:['=MEDIAN(B2:B6) gives 2.4. =AVERAGE(B2:B6) gives 2.6. These inputs are already in percent units.','=B7-MEDIAN(B2:B6) gives +0.2. =B7-B9 gives −0.2. =B9-B8 gives −0.1.'],
 check:['How many basis points above the survey median was the release?',20,'A difference of 0.2 percentage points equals 20 basis points.'],
 brief:'The headline depends on the survey statistic. The release matched the mean but exceeded the median. Name the comparison explicitly.'
}
];
// Charts and recall checks use only the illustrative series above.
const MARKET=(()=>{
const followup={
 c79:['Which firm added more HK dollars despite growing more slowly?',['Beacon','Harbour','The cash increases were equal'],1,'Harbour added HK$40m versus HK$28m for Beacon. Scale and growth answer different questions.'],
 c80:['At 17:00 the original forecast remains frozen. How large is the corrected beat?',['5%','10%','2.10%'],0,'The corrected excess is 0.10 on a forecast of 2.00.'],
 c81:['If the portfolio really contains two lots of 500 shares, which quantity should survive an approved price join?',['500','2,000','1,000'],2,'Both valid lots must survive exactly once. A venue match must not change their total.'],
 c82:['What happens to the candle body when only an interior maximum is cancelled?',['It becomes taller','It stays unchanged','It must reverse colour'],1,'The body depends on the first and last eligible trades. In the example neither changes.'],
 c83:['A seller receives HK$11.30 against VWAP of HK$11.50. Which signed cost applies per share?',['+HK$0.20','−HK$0.20','Zero'],0,'For a sale subtract proceeds per share from the benchmark. Selling below the benchmark is adverse.'],
 c84:['If all three slices have the same number of updates, how do the pooled and equal-slice averages compare?',['The pooled result is always higher','The equal-slice result is always higher','They coincide'],2,'Equal counts give every slice the same weight under either calculation.'],
 c85:['When subtracting accrued interest removes the entire difference, what have you established?',['The issuer has no credit risk','The two prices agree on that basis','The full position can be traded at that price'],1,'Matching clean values resolves the comparison alone. It says nothing about size or creditworthiness.'],
 c86:['With a 0.5m increase in units at HK$11, how much does the flow add?',['HK$5.5m','HK$10m','HK$0.5m'],0,'Use the closing NAV convention. Multiply 0.5 million units by HK$11.'],
 c87:['Suppose all proceeds take two business days to settle. At normal capacity, how much cash is available on day three?',['HK$16m','HK$4m','HK$10m'],2,'Only the first sale settles by day three. Add HK$6m to HK$4m of opening cash.'],
 c88:['Does moving interaction into selection change total active return?',['It adds 20 bp','No, active return remains 180 bp','It reduces active return to 160 bp'],1,'Combining components changes the labels. Their sum stays the same.'],
 c89:['If a release is 2.8% and the prior period was 3.1%, how far did the reading fall?',['30 bp','3 bp','0.3 bp'],0,'A change of 0.3 percentage points is 30 basis points.']
};

 function phase(id){
   const record=S.bkc[id];
   return typeof record?.chartFirst==='number'&&record.chartFirst<dnum()?1:0;
 }
 function due(d){
   return phase(d.id)===1&&S.bkc[d.id]?.chartSecond!==true;
 }

 const lessons=new Map(MARKET_LESSONS.map(d=>[d.id,d]));
 const num=x=>Number(x).toLocaleString('en-HK',{maximumFractionDigits:3});
 const btn=(d,action,value,label,attrs='')=>'<button type="button" data-act="market-'+action+'" data-c="'+d.id+'" data-i="'+value+'" '+attrs+'>'+esc(label)+'</button>';
 function chart(d,i){
   const [,kind,labels,keys,sets]=d.visual;
   const [,unit,a,b,note]=sets[i];
   const show=(n)=>n===null?'—':num(n);
   let picture='',alternative='';
   const tag=(x,y,v,extra='')=>'<text x="'+x+'" y="'+y+'" '+extra+'>'+esc(v)+'</text>';
   const svg=body=>'<svg class="mk-svg" viewBox="0 0 320 190" aria-hidden="true">'+body+'</svg>';
   if(kind==='line'||kind==='candle'){
     const candle=kind==='candle',values=candle?a.flat():a.concat(b);
     const lo=Math.min(...values),hi=Math.max(...values),x=j=>50+236*j/(a.length-1);
     const y=v=>148-118*(v-lo)/(hi-lo||1);
     let body=[lo,(lo+hi)/2,hi].map(v=>'<path class="mk-rule" d="M42 '+y(v)+' H305"/>'+tag(18,y(v)+4,num(v))).join('');
     body+=labels.map((label,j)=>tag(x(j),177,label)).join('');
     if(candle){
       body+=a.map(([o,h,l,c],j)=>'<g class="'+(c<o?'mk-down':'mk-up')+'"><path d="M'+x(j)+' '+y(h)+' V'+y(l)+'"/><rect x="'+(x(j)-13)+'" y="'+y(Math.max(c,o))+'" width="26" height="'+Math.max(1,Math.abs(y(o)-y(c)))+'" rx="2"/></g>').join('');
       picture=svg(body)+'<div class="mk-legend"><span>Close up</span><span>Close down</span></div>';
       alternative='<div class="mk-ohlc"><b>'+labels[1]+'</b>'+['O','H','L','C'].map((l,j)=>'<span>'+l+' '+a[1][j]+'</span>').join('')+'</div>';
     }else{
       [b,a].forEach((seq,s)=>{
         const path=seq.map((v,j)=>x(j)+','+y(v)).join(' ');
         body+='<g class="'+(s?'mk-one':'mk-two')+'"><polyline points="'+path+'"/>'+seq.map((v,j)=>'<circle cx="'+x(j)+'" cy="'+y(v)+'" r="'+(s?4:5)+'"/>').join('')+'</g>';
       });
       picture=svg(body)+'<div class="mk-legend"><span>'+esc(keys[0])+' · '+show(a.at(-1))+'</span><span>'+esc(keys[1])+' · '+show(b.at(-1))+'</span></div>';
     }
     const heads=candle?['O','H','L','C']:keys;
     alternative+='<details class="mk-data"><summary>Chart values</summary><table><thead><tr><th>'+esc(unit)+'</th>'+heads.map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+
       labels.map((l,j)=>'<tr><th>'+l+'</th>'+(candle?a[j]:[a[j],b[j]]).map(n=>'<td>'+show(n)+'</td>').join('')+'</tr>').join('')+'</tbody></table></details>';
   }else if(kind==='bridge'){
     let running=0;
     const rows=a.map((n,j)=>{const change=j>0&&j<a.length-1;const from=change?running:0;running=from+n;return [from,running,change]});
     const max=Math.max(...rows.flat());
     picture=rows.map(([start,end,change],j)=>'<div class="mk-span"><div><span>'+labels[j]+'</span><b>'+(change&&a[j]>0?'+':'')+num(a[j])+'</b></div><div class="mk-track"><i class="'+(a[j]<0?'neg':change?'delta':'')+'" style="left:'+100*Math.min(start,end)/max+'%;width:'+100*Math.abs(a[j])/max+'%"></i></div>'+(change?'<small>After '+labels[j].toLowerCase()+' · '+num(end)+'</small>':'')+'</div>').join('');
   }else if(kind==='compare'){
     const all=sets.flatMap(s=>s[2]),min=Math.min(...all),max=Math.max(...all);
     picture=labels.map((k,j)=>'<div class="mk-span"><div><span>'+k+'</span><b>'+num(a[j])+'</b></div><div class="mk-track mk-axis"><i style="left:'+(4+92*(a[j]-min)/(max-min))+'%"></i></div></div>').join('')+
       '<div class="mk-scale"><span>'+num(min)+'</span><span>'+num(max)+'</span></div><div class="mk-diff">Difference '+(a[1]>a[0]?'+':'')+num(a[1]-a[0])+(unit==='%'?' pp':'')+'</div>';
   }else if(kind==='events'){
     picture='<ol class="mk-events">'+labels.map((k,j)=>'<li '+(a[j]==null?'class="pending"':'')+'><b>'+k+'</b><span>'+b[j]+'</span><strong>'+show(a[j])+'</strong></li>').join('')+'</ol>';
   }else if(kind==='tree'){
     picture='<div class="mk-tree"><strong>Class R · 1,000</strong><span>Market HK</span><div>'+a.map((n,j)=>'<b class="'+(n?'':'pending')+'">'+b[j]+'<br>'+num(n)+'</b>').join('')+'</div>Joined quantity · '+num(a[0]+a[1])+'</div>';
   }else{
     const total=a.reduce((s,v)=>s+v,0);
     picture='<div class="mk-stack">'+a.map((v,j)=>'<span style="width:'+(100*v/total)+'%">'+num(v)+'</span>').join('')+'</div>'+
       labels.map((l,j)=>'<div class="mk-weight"><span>'+esc(l)+'</span><strong>'+num(a[j])+' '+unit+'</strong><span>'+num(100*a[j]/total)+'%</span></div>').join('');
   }
   return '<div class="mk-plot"><div class="mk-unit">'+esc(unit)+'</div>'+picture+alternative+'</div><p class="mk-note">'+esc(note)+'</p>';
 }
 function render(id){
   const d=lessons.get(id);if(!d)return '';
   const [title,,,,sets]=d.visual,review=due(d);
   return '<section class="mk" id="bk-market-'+id+'" tabindex="-1" lang="en"><div class="mk-eyebrow">'+esc(d.tool)+' · Simulated data</div><h3>'+esc(title)+'</h3>'+
     '<div data-mk-study'+(review?' hidden':'')+'><div class="mk-switch" role="group" aria-label="Compare scenarios">'+sets.map(([label],i)=>btn(d,'view',i,label,'aria-pressed="'+(!i)+'"')).join('')+'</div>'+
     '<div aria-live="polite" data-mk-chart>'+chart(d,0)+'</div></div>'+
     '<div class="mk-recall">'+btn(d,'hide',0,phase(id)?'Hide chart & try the follow-up':'Hide chart & test yourself','class="btn pri"'+(review?' hidden':''))+'<div data-mk-quiz data-round="'+phase(id)+'"'+(review?'':' hidden')+'>'+(review?quiz(d,undefined,1):'')+'</div></div></section>';
 }
 function quiz(d,picked,round){
   const [q,opts,ans,why]=round?followup[d.id]:d.recall;
   const order=shuffleSeed([0,1,2],hashStr(d.id+'-recall-'+dnum()+'-'+round));
   const done=Number.isInteger(picked);
   return (round?'<div class="mk-eyebrow">Follow-up question</div>':'')+'<p tabindex="-1" class="mk-prompt">'+esc(q)+'</p>'+order.map(j=>btn(d,'answer',j,opts[j],done?'disabled class="'+(j===ans?'right':j===picked?'wrong':'')+'"':'')).join('')+
     (done?'<p class="mk-feedback" role="status" tabindex="-1"><b>'+(ans===picked?'Correct.':'Review the chart.')+'</b> '+esc(why)+(ans===picked&&!round?' A different question will be ready tomorrow.':'')+'</p>':'')+
     btn(d,'back',0,done?'Study again':'Show chart','class="mk-return"');
 }
 function act(a,ds){
   const d=lessons.get(ds.c),panel=$('bk-market-'+ds.c);if(!d||!panel)return;
   const study=panel.querySelector('[data-mk-study]'),box=panel.querySelector('[data-mk-quiz]'),test=panel.querySelector('[data-act="market-hide"]');
   const i=Number(ds.i);
   if(a==='market-view'){
     if(!d.visual[4][i])return;
     panel.querySelectorAll('.mk-switch button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     panel.querySelector('[data-mk-chart]').innerHTML=chart(d,i);
   }else if(a==='market-answer'){
     if(!d.recall[1][i]||box.hidden||box.querySelector('[disabled]'))return;
     const record=bookCaseState(d.id,true);
     const round=Number(box.dataset.round);
     record.chartRight=i===(round?followup[d.id]:d.recall)[2];
     if(round)record.chartSecond=record.chartRight;
     else if(record.chartRight&&record.chartFirst==null)record.chartFirst=dnum();
     save();box.innerHTML=quiz(d,i,round);
     box.querySelector('.mk-feedback').focus({preventScroll:true});
   }else if(a==='market-hide'||a==='market-back'){
     const hide=a==='market-hide';
     study.hidden=test.hidden=hide;box.hidden=!hide;
     box.dataset.round=String(phase(d.id));box.innerHTML=hide?quiz(d,undefined,Number(box.dataset.round)):'';
     (hide?box.querySelector('.mk-prompt'):panel).focus({preventScroll:true});
     panel.scrollIntoView({block:'start'});
   }
 }
 function home(){
   const wrong=MARKET_LESSONS.filter(d=>S.bkc[d.id]?.chartRight===false);
   const passed=MARKET_LESSONS.filter(d=>S.bkc[d.id]?.chartRight===true);
   const waiting=MARKET_LESSONS.filter(d=>due(d)&&!wrong.includes(d));
   const next=wrong[0]||waiting[0]||MARKET_LESSONS.find(d=>S.bkc[d.id]?.chartRight!==true)||MARKET_LESSONS[0];
   return '<section class="card mk-entry"><div class="mk-eyebrow">Bloomberg workflows · 79–89</div><a href="#lib-book-'+next.id+'"><strong>'+esc(next.skill)+'</strong><span aria-hidden="true">›</span></a>'+
    '<div class="mk-status">'+(wrong.length?wrong.length+' to revisit · ':'')+(waiting.length?waiting.length+' for recall · ':'')+passed.length+' / '+MARKET_LESSONS.length+' chart checks correct</div>'+
    '<details><summary>Choose a chart</summary>'+MARKET_LESSONS.map(d=>'<a href="#lib-book-'+d.id+'"><b>'+d.id.slice(1)+'</b><span>'+esc(d.skill)+'</span><small>'+(wrong.includes(d)?'Retry':due(d)?'Recall':passed.includes(d)?'Correct':'›')+'</small></a>').join('')+'</details></section>';
 }
 return {lessons,render,act,home};
})();
