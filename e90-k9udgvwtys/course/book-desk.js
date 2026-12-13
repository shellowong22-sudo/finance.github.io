// Fictional training sets. Each chart varies one assumption at a time.
// The workbook can feature a second scenario with its own labelled inputs.
const DESK_CASES = [
{
 id:'c72', related:'c29', t:'The economics of a new payments desk', zh:'支付業務的損益平衡', skill:'Find the break-even volume',
 source:['OpenStax · Break-even analysis','https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars'],
 sec:[
 ['Follow one transaction','A Hong Kong processor is considering a new merchant service. It will earn HK$12 on a completed transfer and pay HK$7 in network and handling costs. The contribution margin is the portion of each sale left to cover fixed overhead and then profit. Count only transfers on which the processor earns the fee. Attempts, reversals and test messages can inflate a volume report without adding a dollar of revenue.'],
 ['Build a cost line from the invoice','Start with the network contract. A charge per transfer belongs in variable cost. A monthly rental that stays flat over the relevant range belongs in fixed cost. Compare two invoices with different volumes. If the cost increase divided by additional transfers departs from HK$7, look for a minimum charge, a volume tier or a change in the transaction mix.\n\nThe desk budgets HK$60,000 per month for systems and staff. At 15,000 completed transfers it collects HK$180,000 and pays HK$105,000 of variable costs. The remaining HK$75,000 covers the budget with HK$15,000 to spare. An independent check divides fixed costs by HK$5 of contribution per transfer. The break-even volume is 12,000 transfers.'],
 ['Translate a fee cut into workload','A sales manager offers a one-dollar discount. The fee falls by about 8.3%, but contribution falls from HK$5 to HK$4, a 20% drop. Restoring the original HK$15,000 profit would require 18,750 transfers. This is 3,750 extra transactions to validate, settle and support.\n\nAsk operations for the maximum load a single shift can process. If a second shift starts above 17,000, the original cost equation stops working precisely where the recovery plan needs it most. Rebuild fixed cost at the next staffing level before quoting a target.'],
 ['Report a defensible range','Give sales the threshold, the capacity limit and the assumption most likely to move. A forecast above break-even still needs a check on cash collection. An unpaid invoice can contribute to accounting profit while the processor pays network charges in cash. Keep the profit test and the cash test separate in the approval note.']
 ],
 terms:[['contribution margin','邊際貢獻','Revenue remaining after variable costs.'],['break-even volume','損益平衡交易量','The number of transactions that produces zero operating profit.'],['relevant range','適用範圍','The band of activity over which the assumed cost structure holds.'],['fixed overhead','固定間接成本','Recurring overhead that stays flat as volume changes within a range.']],
 chart:['Completed transfers','transfers',8000,16000,1000,15000,'Monthly profit','HK$',0,'Each completed transfer earns HK$12 and costs HK$7. Monthly overhead is HK$60,000.','Profit = transfers × (12 − 7) − 60,000','Zero is the operating break-even point. Every 1,000 extra transfers adds HK$5,000 while the cost structure holds.'],
 calc:q=>q*5-60000,
 title:'A discount with a capacity ceiling',setup:'Merchant A requests a fee of HK$11. Network cost stays at HK$7 and monthly overhead stays at HK$60,000 up to 17,000 transfers. Sales forecasts 16,000 transfers. A second shift would add HK$12,000 per month above the ceiling. Management wants to preserve the current HK$15,000 monthly profit.',
 qs:[
 ['What is the new break-even volume in one shift?',['15,000','12,000','18,750'],0,'Each transaction leaves HK$4. Dividing HK$60,000 by HK$4 gives 15,000.'],
 ['What profit can one full shift deliver at most?',['HK$15,000','HK$8,000','HK$4,000'],1,'At 17,000 transfers the desk earns HK$68,000 of contribution and spends HK$60,000 on overhead.'],
 ['What volume restores the target once a second shift is needed?',['18,750','20,000','21,750'],2,'The second shift lifts fixed cost to HK$72,000. Add HK$15,000 and divide by HK$4.']
 ],
 task:'Write to sales. Quantify the gap at forecast volume and request one piece of evidence before approving the discount.',
 model:'At 16,000 transfers the revised fee leaves HK$4,000 per month, HK$11,000 below target. Even a full first shift falls short. Please verify whether a second shift can handle 21,750 completed transfers and provide evidence of merchant demand at that volume.',
 rows:[['Fee',11,'HK$ per transfer'],['Network cost',7,'HK$ per transfer'],['Overhead',60000,'HK$ per month'],['Volume',16000,'transfers'],['Shift limit',17000,'transfers'],['Extra shift',12000,'HK$ per month'],['Target',15000,'HK$ per month']],
 tasks:['Calculate operating profit at forecast volume.','Test the staffing rule at 17,000 and 17,001 transfers.','Solve for the volume needed to meet target above the first shift limit.'],
 solution:['=(B2-B3)*B5-B4-IF(B5>B6,B7,0) gives HK$4,000. The second shift is charged only above the limit.','At 17,000 the result is HK$8,000. At 17,001 it is −HK$3,996. Check the discontinuity before using a linear forecast.','=(B4+B7+B8)/(B2-B3) gives 21,750. Round up to a whole transfer if the quotient is fractional.'],
 check:['At 17,001 transfers, how large is the loss in HK$? Enter a positive amount.',3996,'The extra shift costs HK$12,000. The single extra transfer earns HK$4 on top of HK$8,000.'],
 brief:'Profit drops by HK$11,996 as the second shift starts. The pricing memo needs a separate cost line for the second shift and a capacity check at 21,750 transfers.'
},
{
 id:'c73',related:'c49',t:'Intraday cash and the payment queue',zh:'日內資金與支付排程',skill:'Locate the funding trough',
 source:['BIS · Liquidity monitoring metrics','https://www.bis.org/committees/bcbs/basel-framework/standard/srp/50/inforce/2019-12-15/published/2019-12-15'],
 sec:[
 ['Put a clock on the cash','The cash desk opens with HK$8m of available funds. It must release HK$11m at noon and expects a HK$6m receipt at 14:00. The closing balance is positive. At noon the account would be HK$3m short unless additional liquidity is available. A daily total hides the order in which the bank must perform.'],
 ['Construct an event ledger','Record each confirmed movement with its currency, value date, time zone, sign and settlement status. Use a unique reference to avoid counting an expected payment again when the actual confirmation arrives. Restricted balances do not belong in available cash. Keep separate ledgers for accounts that cannot transfer instantly.\n\nSort by operational deadline. Where two events share a timestamp and the processing order is unknown, test payments before receipts as a conservative scenario. A running balance is the opening balance plus all signed events to that point. Its lowest value is the trough. A negative number in a forecast measures missing funding. It does not prove that an overdraft will be permitted.'],
 ['Separate a timing delay from a permanent shortfall','If HK$3m of the receipt arrives before noon, the balance touches zero after the debit. With a HK$1m operating buffer the desk still needs HK$1m. If the full receipt slips to tomorrow, the closing position also deteriorates. Record which date the late item moved to so that the next forecast captures it exactly once.\n\nA facility may be committed and still arrive too late. Verify draw notice, collateral availability, the receiving account and the earliest usable credit time. A treasury contact should own the draw and an operations contact should verify receipt.'],
 ['Reconcile after the deadline','Replace forecasts with actual debits and credits. Compare the predicted low point with the realised one. Attribute the difference to amount, timing, duplication or a missed event. A late receipt that eventually cleared can still justify an incident note if it forced emergency funding.']
 ],
 terms:[['running balance','滾動餘額','Cash remaining after each event in sequence.'],['trough','最低點','The lowest projected balance within the observation window.'],['operating buffer','營運緩衝','Cash the desk aims to retain above zero.'],['draw notice','提款通知','Advance instruction needed to access a credit line.']],
 chart:['Receipt available before noon','HK$m',0,6,1,1,'Balance after noon debit','HK$m',1,'Open with HK$8m. Pay HK$11m at noon. Split a HK$6m receipt between the morning and afternoon.','Noon balance = 8 + early receipt − 11','The desk wants HK$1m at noon. Earlier settlement improves the trough while closing cash stays at HK$3m.'],
 calc:x=>x-3,
 title:'The missing hour',setup:'A separate account opens with HK$5m. At 09:30 a customer pays HK$2m. At 10:00 a HK$9m payment falls due. An incoming HK$6m is confirmed for 11:00 and a final HK$2m debit falls at 15:00. Maintain HK$1m throughout. A facility takes 45 minutes to become usable after a valid request.',
 qs:[
 ['What is the unfinanced closing balance?',['HK$1m','HK$2m','HK$4m'],1,'Add 5 + 2 − 9 + 6 − 2. A favourable close masks the earlier deficit.'],
 ['What draw preserves the buffer through 10:00?',['HK$2m','HK$1m','HK$3m'],2,'The low point is −2. A draw of 3 lifts it to +1.'],
 ['What is the latest theoretical request time for a 10:00 credit?',['09:15','09:30','09:45'],0,'Count back 45 minutes. In practice allow time to confirm usable funds before payment.']
 ],
 task:'Give the dealing room the amount, deadline and condition for releasing surplus funding.',
 model:'Please arrange HK$3m before 10:00 to maintain the HK$1m floor. Send the instruction before 09:15 and confirm the credit. After the 11:00 receipt clears, recheck the final debit and buffer before returning any funds.',
 rows:[['Opening',5,'HK$m'],['09:30 credit',2,'HK$m'],['10:00 debit',-9,'HK$m'],['11:00 credit',6,'HK$m'],['15:00 debit',-2,'HK$m'],['Floor',1,'HK$m']],
 tasks:['Build the running cash balance for every event.','Find the peak funding need and reconcile it to closing cash.','Move the 09:30 credit to 10:30. Recompute the draw.'],
 solution:['In D2 enter =SUM($B$2:B2) and fill through D6. The path is 5, 7, −2, 4, 2. Exclude the floor from cash flows.','Use =MAX(0,B7-MIN(D2:D6)) for HK$3m. Closing cash equals SUM(B2:B6), or HK$2m.','With the debit first the low is 5 − 9 = −4. To preserve +1, draw HK$5m. The close is unchanged.'],
 check:['If the 09:30 credit slips to 10:30, what draw is needed in HK$ millions?',5,'Start from 5, pay 9 and keep a floor of 1. The delayed credit cannot fund the earlier payment.'],
 brief:'Moving a receipt by one hour increases peak funding from HK$3m to HK$5m without changing closing cash. Treasury should secure the additional HK$2m before the morning cut-off.'
},
{
 id:'c74',related:'c9',t:'Explaining a foreign holding in Hong Kong dollars',zh:'港元回報與匯率歸因',skill:'Reconcile local and currency returns',
 source:['CFA Institute · Currency management','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction'],
 sec:[
 ['Read the direction of the quote','A Hong Kong client holds a European security. The manager reports an 8% gain in euros, yet the HKD statement shows a loss. Begin with the units on the currency quote. With HKD per EUR, a fall in the rate means that each euro of proceeds converts into fewer Hong Kong dollars. If the data feed supplies EUR per HKD, invert both levels before calculating a change. Simply reversing the sign of a percentage gives a different answer.'],
 ['Account for the gain on the gain','Start with EUR 100 worth HK$850 at 8.50. After an 8% gain the investor owns EUR 108. A 10% fall in the exchange rate takes the quote to 7.65. The translated holding is HK$826.20, down HK$23.80. Divide by the opening HK$850 to obtain −2.8%.\n\nAdding +8% and −10% gives −2%. The missing −0.8 percentage points is the interaction term. The exchange rate applies to the original holding and to the extra EUR 8 earned during the period. A reconciliation can show this term separately or allocate it once under a stated convention.'],
 ['Control the valuation cut','Match the security price and currency fix to the reporting policy. A local close and a later currency fixing may capture different market events. Check whether dividends are included in the local total return. A cash distribution converted on its payment date needs its own translation if it was not reinvested.\n\nFor this exercise there are no external flows, fees or hedges. If a forward contract exists, reconcile its marked value and any settlements separately before describing the client experience. Keep a single reporting currency on the final reconciliation.']
 ],
 terms:[['interaction term','交互項','The product of the asset and currency returns.'],['currency fix','匯率定盤價','A reference exchange rate set at a specified time.'],['reporting currency','報告貨幣','The currency in which the result is presented.'],['local total return','當地貨幣總回報','Price and reinvested income performance in the local currency.']],
 chart:['Change in HKD per EUR','%',-16,8,2,-10,'HKD return','%',0,'The holding earns 8% in EUR. Assume reinvestment and no hedging or fees.','HKD return = 1.08 × (1 + FX return) − 1','The zero crossing is near −7.41%. A currency decline of exactly 8% already produces a small loss.'],
 calc:x=>8+1.08*x,
 title:'Two factsheets, one holding',setup:'A portfolio begins at EUR 50,000 and ends at EUR 53,000. HKD per EUR falls from 8.00 to 7.60. No cash enters or leaves. The local factsheet reports +6%. An associate has entered +1% on the client slide.',
 qs:[
 ['What is the ending HKD value?',['402,800','424,000','380,000'],0,'Multiply 53,000 by the closing quote of 7.60.'],
 ['Which contribution is missing from the slide?',['+0.3 percentage points','−0.3 percentage points','−5 percentage points'],1,'Multiply 0.06 by −0.05 to obtain −0.003.'],
 ['What would support a claim about hedged performance?',['The euro price alone','The prior month’s currency fix','Trade records and the hedge valuation'],2,'The underlying return alone cannot establish the outcome of a separate hedge.']
 ],
 task:'Correct the slide in two sentences and explain why the two factsheets can both be accurate after correction.',
 model:'The holding gained 6% in euros and 0.7% in Hong Kong dollars. Euro weakness reduced the translated value of both the opening capital and the gain, including a negative 0.3 percentage point interaction.',
 rows:[['Opening holding',50000,'EUR'],['Closing holding',53000,'EUR'],['Opening FX',8,'HKD per EUR'],['Closing FX',7.6,'HKD per EUR']],
 tasks:['Translate the two holdings at their respective exchange rates.','Calculate the exact HKD return and the additive approximation.','Find the closing FX rate that would leave the client flat.'],
 solution:['=B2*B4 gives HK$400,000. =B3*B5 gives HK$402,800.','=(B3*B5)/(B2*B4)-1 gives 0.7% when formatted as a percentage. =(B3/B2-1)+(B5/B4-1) gives 1%.','=(B2*B4)/B3 gives about 7.5472 HKD per EUR. Translating the closing position at that rate recovers the opening value before rounding.'],
 check:['How many basis points does the slide overstate the return by?',30,'One percentage point equals 100 basis points. The difference between 1.0% and 0.7% is 30 basis points.'],
 brief:'The base-currency profit is HK$2,800. The client would break even at approximately 7.5472 HKD per EUR. We should label the quotation direction on both worksheets.'
},
{
 id:'c75',related:'c7',t:'Inferring next year’s rate from two zero prices',zh:'從零息價格推算遠期利率',skill:'Build a one-year forward rate',
 source:['CFA Institute · Spot, par and forward curves','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-term-structure-of-interest-rates-spot-par-and-forward-curves'],
 sec:[
 ['Compare the same maturity cash flow','A treasury analyst needs a rate for the year beginning twelve months from today. A two-year spot rate blends two years of financing. Using it as the price of the second year alone mixes the periods. Compare two ways to accumulate the same dollar to the end of year two, with annual compounding and identical credit, currency and collateral terms.'],
 ['Match accumulation factors','At a one-year spot rate of 3%, one dollar becomes 1.03. At a two-year spot rate of 4%, the same dollar invested for two years becomes 1.0816. To reproduce the second amount through two consecutive periods, divide 1.0816 by 1.03. Subtract one to get a one-year forward rate of about 5.0097%.\n\nA discount factor reverses this calculation. It is the price today of one unit paid at a future date. Divide the year-one discount factor by the year-two factor and subtract one. Reversing the ratio reverses the economic direction. Check the result by multiplying the forward accumulation factor by 1.03.'],
 ['Challenge the curve before reporting','If the two observations are yields on coupon bonds, their cash flows span several dates. Treating them as zero rates will generally give the wrong discount factors. Obtain the dated cash flows and strip out the earlier payments first. A stub period also needs an explicit year fraction.\n\nDescribe the forward as the rate implied by today’s prices under the stated conventions. It need not be the rate that actually prevails next year. A change in term premiums can move this implied rate without a matching change in expected policy.']
 ],
 terms:[['spot rate','即期利率','The rate for a single payment from today to a given maturity.'],['discount factor','折現因子','The present value of one unit paid on the specified date.'],['forward rate','遠期利率','The rate implied today for a period beginning later.'],['stub period','零碎計息期','A period shorter or longer than the normal coupon interval.']],
 chart:['Two-year spot rate','%',2,6,0.25,4,'Year-two forward','%',3,'Keep the one-year spot rate at 3%. All rates compound annually.','Forward = (1 + two-year spot)² ÷ 1.03 − 1','At a flat 3% curve the forward is also 3%. Moving only the two-year quote changes the implied second year more sharply.'],
 calc:x=>100*((1+x/100)**2/1.03-1),
 title:'A curve feed with prices instead of yields',setup:'The one-year zero costs 96 per 100 of face value. The two-year zero costs 90 per 100. Both pay only at maturity. A slide describes the gap of six price points as a 6% forward rate.',
 qs:[
 ['Which expression gives the forward accumulation factor?',['90 / 96','96 / 90','100 / 96'],1,'Divide the earlier discount factor by the later one. The common face amount cancels.'],
 ['What is the implied rate to two decimals?',['6.00%','4.17%','6.67%'],2,'96 divided by 90 is 1.0666667. Subtract one and express the result as a percentage.'],
 ['Which wording is defensible?',['The two prices imply a rate under our annual convention.','The central bank has committed to 6.67%.','A coupon yield can always replace either zero rate.'],0,'The calculation links current zero prices. Forecasts and policy commitments require separate evidence.']
 ],
 task:'Send the curve reviewer a short correction and one independent validation.',
 model:'The year-two forward is approximately 6.67% under annual compounding. Multiplying 100/96 by 96/90 recovers 100/90, the two-year accumulation factor. Please replace the price difference on the slide and label the rate as implied.',
 rows:[['Year 1 price',96,'per 100'],['Year 2 price',90,'per 100'],['Face',100,'units'],['Revised year 2 price',92,'per 100']],
 tasks:['Derive both spot rates from prices.','Recover the forward using both rates and prices.','Replace the two-year price with 92. Report the direction and size of the change.'],
 solution:['=B4/B2-1 gives 4.1667%. =(B4/B3)^(1/2)-1 gives 5.4093%.','=B2/B3-1 gives 6.6667%. Using unrounded spot rates in the accumulation identity gives the same result.','=B2/B5-1 gives 4.3478%. =(B2/B5-B2/B3)*10000 gives about −231.88 bp.'],
 check:['At the revised price of 92, enter the implied forward in percent to two decimal places.',4.35,'Divide 96 by 92, subtract one and multiply by 100. Round only the last figure.'],
 brief:'The higher two-year zero price reduces the implied one-year forward by about 232 basis points. I held the short end fixed and used unrounded discount factors.'
},
{
 id:'c76',related:'c6',t:'Reading the growth assumption inside a share price',zh:'從股價反推股息增長假設',skill:'Reverse a dividend model',
 source:['CFA Institute · Discounted dividend valuation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/discounted-dividend-valuation'],
 sec:[
 ['Begin with a question the price can answer','An analyst covering a mature distributor wants to understand the assumptions behind a HK$30 share price. The next annual dividend is estimated at HK$1.50. Assume a constant 8% required return and a dividend stream that grows forever at a stable rate. The Gordon growth model divides the next dividend by the difference between required return and growth. Rearranging gives an implied growth rate of 3%.'],
 ['Check the timing of the dividend','A dividend just paid belongs to the previous period. The valuation numerator is the first future dividend. If HK$1.50 were the last payment, growth would also affect the numerator. The inverse calculation would then become growth = (price × required return − last dividend) ÷ (price + last dividend). Confirm the date before challenging a colleague’s spreadsheet.\n\nKeep the discount rate and growth rate in matching nominal currency terms. Use per-share figures on the same share basis. A stock split that affects only one input can create an apparent change in growth without changing the economics.'],
 ['Make the sensitivity visible','With a fixed HK$1.50 next dividend, growth of 2% gives HK$25. At 3% the value is HK$30 and at 4% it reaches HK$37.50. The second increase adds more than the first because the denominator is shrinking. If growth reaches the required return the perpetuity loses its finite value. Reject that input rather than displaying a negative price.\n\nA company paying special dividends or changing its payout policy may need a separate near-term forecast. Ask whether retained earnings can support the implied expansion and whether the dividend is covered by recurring cash. Treat the implied rate as a conditional statement about the model.']
 ],
 terms:[['required return','要求回報率','The annual discount rate used for the equity cash flows.'],['implied growth rate','隱含增長率','Growth that reconciles the chosen model with the observed price.'],['payout policy','派息政策','How a firm distributes earnings to shareholders.'],['perpetuity','永續年金','A stream of payments with no final date.']],
 chart:['Assumed growth','%',0,6,0.5,3,'Model value per share','HK$',30,'Next dividend is fixed at HK$1.50. The required return is 8%. Compare against an observed price of HK$30.','Value = 1.50 ÷ (0.08 − growth)','Look at the increasing slope. A one-point change near 6% matters much more than a one-point change near zero.'],
 calc:g=>1.5/(.08-g/100),
 title:'The special dividend in the data feed',setup:'A screen shows HK$2.40 of dividends per share for the year just ended. HK$0.60 was a special payment. The team separately forecasts HK$1.89 of recurring dividends next year. The share price is HK$42 and the assumed required return is 9%.',
 qs:[
 ['Which figure belongs in the model numerator?',['HK$2.40','HK$1.80','HK$1.89'],2,'Use next year’s recurring estimate. The last ordinary dividend was HK$1.80.'],
 ['What stable growth is implied by HK$42?',['4.5%','5.0%','9.0%'],0,'9% minus 1.89 divided by 42 gives 4.5%.'],
 ['If required return rises to 10% while price and next dividend stay fixed, what growth is implied?',['3.5%','5.5%','4.5%'],1,'The dividend yield remains 4.5%. The residual growth assumption rises to 5.5%.']
 ],
 task:'Draft a research note distinguishing the implied growth rate from the next annual dividend increase.',
 model:'The HK$42 price implies 4.5% perpetual growth at a 9% required return. The next ordinary dividend is forecast to rise 5% from HK$1.80 to HK$1.89. The one-off payment should be excluded when comparing recurring distributions.',
 rows:[['Last total',2.40,'HK$ per share'],['Special',0.60,'HK$ per share'],['Next ordinary',1.89,'HK$ per share'],['Observed price',42,'HK$ per share'],['Required return',0.09,'decimal'],['Test growth',0.03,'decimal']],
 tasks:['Compute the next one-year increase on the ordinary dividend.','Back out growth from the share price.','Build a guarded valuation at the test growth rate.'],
 solution:['=B4/(B2-B3)-1 gives 5%. Excluding the special distribution makes the years comparable.','=B6-B4/B5 gives 4.5%. Use percentage formatting.','=IF(B6>B7,B4/(B6-B7),"Check rates") gives HK$31.50. Set growth to 9% to verify the guard.'],
 check:['At 3% growth, how far below the observed price is the model value in HK$ per share?',10.5,'Subtract HK$31.50 from HK$42. The difference measures a sensitivity to assumptions.'],
 brief:'The 3% growth scenario produces HK$31.50, HK$10.50 below the screen price. That gap depends on our required return and payout assumptions. I would check the distribution policy before interpreting it.'
},
{
 id:'c77',related:'c25',t:'Auditing a performance fee after a drawdown',zh:'回撤後的表現費核對',skill:'Test the high-water mark',
 source:['Investor.gov · Hedge funds and performance fees','https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds'],
 sec:[
 ['Read the fee clause before calculating','A model fund charges 20% of the amount by which pre-fee net asset value per unit exceeds the previous high-water mark. It locks in the fee at year end and carries forward the higher of the old mark and closing net value per unit. The example has one investor series, no cash flows, no hurdle and no other fees. These are fictional contract terms. A real review begins with the applicable documents and fee period.'],
 ['Roll the mark through a loss','Begin at HK$100 per unit. In year one gross value reaches HK$115. The manager earns HK$3 per unit on the HK$15 excess. The investor closes at HK$112, which becomes the next reference. In year two the fund falls to HK$90. The fee is zero and the mark remains HK$112.\n\nIn year three the fund recovers to HK$110. Investors have gained HK$20 since the previous close, yet the fee is still zero. A spreadsheet that uses only the prior December value would charge HK$4 on this recovery. That error arises from losing the historic peak when rolling the worksheet forward.'],
 ['Audit the crystallisation','Crystallisation is the point at which the calculated entitlement becomes fixed under the contract. Distinguish a provisional accrual during the year from a charge already locked in. If an estimate is already in the accounting NAV, starting from that number and deducting it again will understate investor assets.\n\nTie the eligible unit count to the register at the appropriate time. A new investor may have a different entry point. Verify series or equalisation terms before spreading one series’ charge over another. A reviewer should be able to reproduce both the fee and the next opening mark from the signed record.']
 ],
 terms:[['high-water mark','高水位線','A carried reference level for assessing new performance fees.'],['crystallisation','表現費結算','The contractual point when a performance fee becomes fixed.'],['accrual','應計費用','An amount recognised before final settlement.'],['investor series','投資者系列','A group of units with a common fee history.']],
 chart:['Year-end pre-fee NAV','HK$',96,128,4,120,'Fee per unit','HK$',0,'The opening mark is HK$112. The sample contract charges 20% only on gains above the mark.','Fee = 20% × max(0, pre-fee NAV − 112)','The line stays flat through recovery. Once NAV exceeds the mark, each extra HK$4 adds HK$0.80 to the fee.'],
 calc:x=>.2*Math.max(0,x-112),
 title:'A recovered fund and an overstated invoice',setup:'Series A has 40,000 units. Its opening high-water mark is HK$105 and its prior closing NAV was HK$96. Year-end NAV before fees is HK$115. The manager invoices 20% of the full HK$19 rebound. Apply the sample contract above.',
 qs:[
 ['How much gain per unit is eligible?',['HK$19','HK$10','HK$9'],1,'Only the HK$10 above the HK$105 mark qualifies.'],
 ['What is the correct fee for Series A?',['HK$80,000','HK$152,000','HK$400,000'],0,'HK$10 × 20% × 40,000 units gives HK$80,000.'],
 ['What mark carries into the next period?',['HK$115','HK$105','HK$113'],2,'The net close is 115 − 2 = 113, higher than the old mark of 105.']
 ],
 task:'Reply to the administrator with the invoice difference and the record required before posting.',
 model:'Please hold the HK$152,000 invoice. The fee above the HK$105 mark is HK$80,000, leaving a HK$72,000 discrepancy. Please send the signed opening mark and eligible unit register before we post the adjustment.',
 rows:[['Prior close',96,'HK$ per unit'],['Opening mark',105,'HK$ per unit'],['Gross close',115,'HK$ per unit'],['Fee rate',0.20,'decimal'],['Eligible units',40000,'units']],
 tasks:['Reproduce the invoice and calculate the permitted fee.','Roll forward the high-water mark after fees.','Repeat at a gross close of HK$101 and explain why a recovery produces no charge.'],
 solution:['=MAX(0,B4-B2)*B5*B6 reproduces HK$152,000. Replace B2 with B3 to obtain HK$80,000.','=MAX(B3,B4-MAX(0,B4-B3)*B5) gives HK$113. Compare values per unit before multiplying by the register.','With B4 at 101 the excess above 105 is zero. The mark stays at 105 and the fee stays at zero.'],
 check:['How much of the invoice should be challenged in HK$?',72000,'The manager applied 20% to HK$9 of recovered losses across 40,000 units.'],
 brief:'The corrected charge is HK$2 per unit. Series A closes at HK$113 net and carries that mark forward. A recovery to HK$101 in the alternative scenario would still leave the old mark intact.'
},
{
 id:'c78',related:'c67',t:'Can the review team handle a new alert threshold?',zh:'預警門檻與覆核能力',skill:'Read a confusion matrix',
 source:['Google · Precision, recall and accuracy','https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall'],
 sec:[
 ['Start with the denominator','A payments team tests an alert rule on a historical sample of 10,000 transfers. Independent review later confirmed 100 problem transactions. A rule that never raises an alert would classify 9,900 transfers correctly. Its 99% accuracy would coexist with zero detection. Ask how many genuine cases the rule finds and how much review capacity it consumes.'],
 ['Fill four cells from the records','At a score threshold of 70 the rule raises 200 alerts. Of these, 80 match confirmed problems. These 80 are true positives. The 120 remaining alerts are false positives. Subtract 80 from the 100 confirmed cases to find 20 missed events. The remaining 9,780 transfers are true negatives. The four cells must add to the full sample.\n\nPrecision divides 80 by the 200 alerts. It answers the queue manager’s question about how often a review finds a problem. Recall divides 80 by the 100 actual problems. It answers the risk owner’s question about coverage. Always label both denominators in the deck.'],
 ['Check whether the evidence travels','The sample represents one day and one mix of payment types. A merchant promotion or a new geography could change both alert frequency and the share of real problems. Split the results by channel and evaluate on a later period that was unavailable when the rule was designed.\n\nIf only alerted transfers received independent labels, the missed count would be unknown. A sample of non-alerted items can help estimate that gap. Record uncertainty, delayed labels and processing time before recommending a controlled trial. A marker in a queue is a reason to review an item, never proof of misconduct.']
 ],
 terms:[['precision','精確率','The share of alerts that match confirmed positives.'],['recall','召回率','The share of confirmed positives detected by the rule.'],['false positives','誤報','Alerts raised on negative cases.'],['true negatives','真陰性','Negative cases correctly left unflagged.']],
 chart:['Score threshold','points',50,90,10,70,'Daily alerts','alerts',180,'A fixed sample has 100 confirmed problems. The team can review 180 alerts per day. Choose one of five observed cut-offs.','Daily alerts = true positives + false positives','Raising the cut-off reduces work but can miss more cases. Compare the hit count as well as the queue.'],
 calc:x=>({50:450,60:300,70:200,80:150,90:80})[x],
 hits:x=>({50:96,60:90,70:80,80:72,90:50})[x],
 title:'An extra hour of review time',setup:'On the same labelled day, threshold 70 yields 200 alerts including 80 genuine cases. Threshold 80 yields 150 alerts including 72 genuine cases. Each review takes three minutes. The team has nine reviewer-hours available and the test set contains 100 confirmed problem transfers.',
 qs:[
 ['What is precision at threshold 80?',['72%','48%','78%'],1,'72 of the 150 alerts correspond to confirmed cases. Recall is 72%.'],
 ['How much extra time would threshold 70 require beyond capacity?',['One hour','Two hours','Thirty minutes'],0,'200 reviews consume 600 minutes. The 540-minute budget leaves a 60-minute gap.'],
 ['What is the trade-off when moving from 70 to 80?',['Eight fewer false positives only','Fifty more reviews','Fifty fewer reviews and eight more missed cases'],2,'Alerts fall by 50 and genuine detections fall from 80 to 72.']
 ],
 task:'Give operations two feasible choices. State the extra time or the extra misses and identify a validation check.',
 model:'Threshold 80 fits the current shift but misses eight more confirmed cases than threshold 70. An extra reviewer-hour would cover the lower threshold on this sample. I would repeat the comparison on later, independently labelled days before a pilot.',
 rows:[['Actual problems',100,'cases'],['Alerts at 70',200,'alerts'],['Hits at 70',80,'cases'],['Alerts at 80',150,'alerts'],['Hits at 80',72,'cases'],['Review time',3,'minutes each'],['Capacity',9,'hours']],
 tasks:['Compute precision and recall at both thresholds.','Rebuild the queue in hours and check against capacity.','Quantify the extra reviews per additional problem found at 70.'],
 solution:['=B4/B3 and =B4/B2 give 40% precision and 80% recall at 70. =B6/B5 and =B6/B2 give 48% and 72% at 80.','=B3*B7/60 gives 10 hours. =B5*B7/60 gives 7.5 hours. Compare each with B8.','=(B3-B5)/(B4-B6) gives 6.25 extra reviews per additional detection. Guard against identical hit counts before reusing the formula.'],
 check:['How many additional review minutes per extra detection does the lower threshold require?',18.75,'The 50 extra reviews take 150 minutes and find eight additional confirmed cases. Divide 150 by eight.'],
 brief:'The incremental effort is 18.75 minutes per extra detection. The result is sample-specific. Check label coverage and repeat it during peak periods before changing staffing.'
}
];
// The last six worksheets in Part 11 use separate, independent desk scenarios.
const DESK_CONTROLS=[
 {id:'c66',skill:'Stress the instalment',chart:['Nominal annual rate','%',3,7,.25,5.25,'Monthly payment','HK$',30500,'Use the requested HK$5.6m over 300 equal monthly payments. The case allows HK$30,500 after other debt service. Use a monthly rate of the annual rate divided by 12.','Payment = principal × r ÷ (1 − (1 + r)⁻³⁰⁰)','The line crosses the sample budget as the rate rises. Check the collateral constraint separately before reporting a feasible amount.'],
 calc:x=>5600000*(x/1200)/(1-(1+x/1200)**-300),
 check:['What monthly payment fits the 50% test on HK$70,000 income after HK$4,500 of other debt?',30500,'The budget is 70,000 × 0.50 − 4,500. This is a classroom assumption.']},
 {id:'c67',skill:'Investigate the cash difference',chart:['Merchant fee','%',1.4,2.2,.1,1.8,'Expected less posted cash','HK$',0,'Use HK$915,400 of captures, HK$31,700 of refunds, HK$5,200 of disputes and HK$861,722.80 posted. Apply the fee to gross captures.','Difference = captures × (1 − fee) − deductions − posted cash','The zero crossing shows the fee consistent with these numbers. A match alone cannot prove which fee was contracted. Check the rate card and settlement date.'],
 calc:x=>915400*(1-x/100)-31700-5200-861722.8,
 check:['How many HK dollars does a 0.10 percentage point rise in the fee remove from the payout?',915.4,'Multiply the gross capture amount by 0.001. The refunds do not change the fee base in this case.']},
 {id:'c68',skill:'Separate capacity from authority',chart:['Liquidity buffer','HK$m',0,.8,.1,.4,'Surplus after both requests','HK$m',0,'Use HK$2.40m cleared cash, HK$0.35m reserved and HK$0.12m of liabilities. The two requests total HK$1.70m. Exclude unsettled sale proceeds.','Surplus = 2.40 − 0.35 − 0.12 − buffer − 1.70','A negative balance flags a cash shortage. Even a positive balance would leave mandate and authorisation checks outstanding.'],
 calc:x=>.23-x,check:['At a buffer of HK$0.40m, enter the shortfall in HK$ millions as a positive amount.',.17,'Available cash is 1.53. The requests total 1.70. The difference is 0.17.']},
 {id:'c69',skill:'Measure leverage after a short squeeze',chart:['Rise in shorted shares','%',0,24,3,12,'Gross leverage','×',3,'Long positions start at HK$180m and fall 8%. The short starts at HK$75m in absolute terms. NAV starts at HK$100m. Use 3× as a fictional review trigger.','Leverage = (165.6 + current short value) ÷ (85.6 − short loss)','A rising short increases the absolute exposure and reduces equity at the same time. Gross leverage can climb quickly even without new trades.'],
 calc:x=>(165.6+75*(1+x/100))/(85.6-.75*x),check:['At a 12% rise, what is the remaining NAV in HK$ millions?',76.6,'Long losses are 14.4 and short losses are 9. Subtract both from the starting 100.']},
 {id:'c70',skill:'Find the capital constraint',chart:['Additional stress RWA','HK$m',0,40,5,20,'CET1 headroom','HK$m',0,'Initial risk-weighted assets are HK$180m. Deduct the HK$3.2m loss from HK$24m of capital. Use the exercise target of 11%.','Headroom = 20.8 − 11% × (180 + extra RWA)','A negative value means a gap to this fictional management target. Reconcile numerator losses and denominator changes separately.'],
 calc:x=>20.8-.11*(180+x),check:['After the loss and HK$20m extra RWA, enter the capital shortfall in HK$ millions.',1.2,'The target amount is 0.11 × 200 = 22. Available capital is 20.8.']},
 {id:'c71',skill:'Isolate the unexplained P&L',chart:['Closing clean price','per 100',98.7,99.2,.05,98.9,'Unexplained P&L','HK$',0,'Revalue HK$20m from 98.40 and HK$5m from 98.60. Add HK$4,000 net carry. Compare with HK$169,000 reported.','Residual = reported P&L − price change P&L − net carry','A negative residual means the rebuilt result is larger than the report. Never select the close just to erase a difference. Obtain independent evidence for the mark.'],
 calc:x=>169000-200000*(x-98.4)-50000*(x-98.6)-4000,check:['What is the change in rebuilt P&L for a 0.01 rise in price, in HK$?',2500,'Apply 0.01 per 100 to the combined HK$25m face amount.']}
];

const DESK=(()=>{
 const models=new Map([...DESK_CASES,...DESK_CONTROLS].map(m=>[m.id,m]));
 const related=new Map(DESK_CASES.map(m=>[m.related,m]));
 const find=id=>models.get(id)||related.get(id);
 const format=new Intl.NumberFormat('en-HK',{maximumFractionDigits:2});
 const num=x=>format.format(Math.abs(x)<.000001?0:x);
 const fmt=(x,u)=>u==='HK$'||u==='HK$m'?(x<-.000001?'−':'')+'HK$'+num(Math.abs(x))+(u==='HK$m'?'m':''):num(x)+(['%','×'].includes(u)?'':' ')+u;
 function points(m){
   const [,,lo,hi,step]=m.chart;
   return Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>{
     const x=Number((lo+i*step).toFixed(6));
     return [x,m.calc(x)];
   });
 }
 function breakdown(m,x){
   if(m.id==='c78'){
     const found=m.hits(x),alerts=m.calc(x);
     return '<table class="desk-matrix"><caption>10,000 transfers · Confirmed outcome</caption><thead><tr><th>Rule</th><th>Problem</th><th>Clear</th></tr></thead><tbody>'+
       '<tr><th>Alert</th><td class="desk-hit">'+found+' hits</td><td>'+num(alerts-found)+' false</td></tr>'+
       '<tr><th>No alert</th><td class="desk-miss">'+(100-found)+' missed</td><td>'+num(9900-alerts+found)+' clear</td></tr></tbody></table>'+
       '<p>Precision '+num(100*found/alerts)+'% · Recall '+found+'%</p>';
   }
   if(m.id==='c73'){
     const vals=[8,8+x,x-3,3],coords=[42,127,212,297],y=a=>112-7*a;
     return '<p>Cash path · HK$m</p><svg class="desk-chart desk-path" viewBox="0 0 337 151" aria-hidden="true">'+
       '<path class="desk-target" d="M12 112H324"/><polyline points="'+vals.map((v,i)=>coords[i]+','+y(v)+(i<3?' '+coords[i+1]+','+y(v):'')).join(' ')+'"/>'+
       vals.map((v,i)=>'<circle cx="'+coords[i]+'" cy="'+y(v)+'" r="4"/><text x="'+coords[i]+'" y="'+(y(v)-7)+'" text-anchor="middle">'+v+'</text><text x="'+coords[i]+'" y="150" text-anchor="middle">'+['Open','Early','Noon','14:00'][i]+'</text>').join('')+'</svg>'+
       '<p>Open 8 → early '+(8+x)+' → noon '+(x-3)+' → close 3. Funding to protect the HK$1m floor is '+fmt(Math.max(0,4-x),'HK$m')+'.</p>';
   }
   if(m.id==='c74'){
     const items=[['Local asset',8],['Currency',x],['Interaction',.08*x],['HKD return',m.calc(x)]];
     return '<p>Contribution in percentage points</p>'+items.map(([k,v])=>'<div class="desk-bridge"><span>'+k+'</span><i><b style="left:'+(50+Math.min(0,v)*3)+'%;width:'+Math.abs(v)*3+'%;background:var(--'+(v<0?'bad':'jade')+')"></b></i><strong>'+num(v)+'</strong></div>').join('');
   }
   return '';
 }


 function plot(m,val){
   const [,,lo,hi,,,,,ref]=m.chart;
   const pts=points(m),ys=pts.map(p=>p[1]).concat(ref),min=Math.min(...ys),max=Math.max(...ys);
   const x=a=>66+236*(a-lo)/(hi-lo),y=b=>139-116*(b-min)/(max-min||1);
   const tick=v=>Math.abs(v)>=1000?num(v/1000)+'k':num(v);
   const axis=[min,(min+max)/2,max].map(a=>'<path d="M66 '+y(a)+'H302"/><text x="59" y="'+(y(a)+4)+'" text-anchor="end">'+tick(a)+'</text>').join('');
   const ticks=pts.filter((p,i)=>i===0||i===Math.floor(pts.length/2)||i===pts.length-1).map(([a])=>'<text x="'+x(a)+'" y="162" text-anchor="middle">'+num(a)+'</text>').join('');
   return '<svg viewBox="0 0 332 173" aria-hidden="true" class="desk-chart">'+axis+ticks+
    '<path class="desk-target" d="M66 '+y(ref)+'H302"/><polyline points="'+pts.map(([a,b])=>x(a)+','+y(b)).join(' ')+'"/>'+
    pts.map(([a,b])=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="2.8"/>').join('')+
    '<g data-focus transform="translate('+x(val)+' '+y(m.calc(val))+')"><circle r="10" opacity=".2"/><circle r="5.5"/></g></svg>';
 }
 function status(m,value){
   const [,,,,,,,out,ref]=m.chart;
   const delta=m.calc(value)-ref;
   return (Math.abs(delta)<1e-7?'At the reference level.':(out==='%'?num(Math.abs(delta))+' percentage points':fmt(Math.abs(delta),out))+(delta>0?' above':' below')+' the reference.');
 }
 function render(id){
   const m=find(id);if(!m)return '';
   const [label,unit,lo,hi,step,val,metric,out,ref,context,formula,note]=m.chart;
   const partner=m.id===id?m.related:m.id,other=partner&&bkById(partner);
   const link=other?'<a class="desk-next" href="#lib-book-'+partner+'">'+(m.id===id?'Review the concept':'Try the case and worksheet')+' · Chapter '+bkNum(other)+' ›</a>':'';
   return '<section class="desk" id="bk-desk-'+id+'" tabindex="-1" data-model="'+m.id+'" lang="en">'+
    '<div class="desk-label">Interactive chart · Simulated data</div><h3>'+esc(m.skill)+'</h3><p>'+esc(context)+'</p>'+
    '<div class="desk-panel"><div class="desk-line"><span>'+esc(metric)+'</span><strong data-value>'+fmt(m.calc(val),out)+'</strong></div>'+
    plot(m,val)+'<div class="desk-key">Reference '+fmt(ref,out)+'</div>'+
    '<label class="desk-line" for="desk-slider-'+id+'">'+esc(label)+'<b data-input>'+fmt(val,unit)+'</b></label>'+
    '<input id="desk-slider-'+id+'" type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+val+'" data-desk-range aria-valuetext="'+fmt(val,unit)+'" aria-describedby="desk-result-'+id+'">'+
    '<div class="desk-line"><span id="desk-result-'+id+'" aria-live="polite">'+status(m,val)+'</span><button type="button" data-act="desk-reset" data-c="'+id+'">Reset</button></div><div data-breakdown>'+breakdown(m,val)+'</div></div>'+
    '<p class="desk-note">'+esc(note)+'</p><details><summary>Formula and data</summary><p>'+esc(formula)+'</p><table><thead><tr><th scope="col">'+esc(label)+'</th><th scope="col">'+esc(metric)+'</th></tr></thead><tbody>'+
    points(m).map(([a,b])=>'<tr><td>'+fmt(a,unit)+'</td><td>'+fmt(b,out)+'</td></tr>').join('')+'</tbody></table></details>'+
    (m.qs?'':'<p class="desk-lesson">'+esc(m.lesson)+'</p>'+check(m))+link+'</section>';
 }
 function refresh(el){
   const panel=el.closest('[data-model]'),m=models.get(panel.dataset.model);
   const [,unit,lo,hi,,,,out,ref]=m.chart,a=el.valueAsNumber,b=m.calc(a);
   const values=points(m).map(p=>p[1]).concat(ref),min=Math.min(...values),max=Math.max(...values);
   panel.querySelector('[data-focus]').setAttribute('transform','translate('+(66+236*(a-lo)/(hi-lo))+' '+(139-116*(b-min)/(max-min||1))+')');
   panel.querySelector('[data-input]').textContent=fmt(a,unit);
   panel.querySelector('[data-value]').textContent=fmt(b,out);
   el.setAttribute('aria-valuetext',fmt(a,unit));
   panel.querySelector('[aria-live]').textContent=status(m,a);
   panel.querySelector('[data-breakdown]').innerHTML=breakdown(m,a);
 }
 function check(m){
   return '<form class="desk-test" data-check="'+m.id+'"><label for="desk-answer-'+m.id+'">'+esc(m.check[0])+'</label><div><input id="desk-answer-'+m.id+'" name="answer" type="text" inputmode="decimal" autocomplete="off" maxlength="32" required><button class="btn pri" type="submit">Check</button></div><p role="status"></p><details><summary>Show calculation</summary><p>'+esc(m.check[2])+' Answer · '+num(m.check[1])+'.</p></details></form>';
 }
 document.addEventListener('submit',e=>{
   const form=e.target;if(!form.matches('.desk-test'))return;
   e.preventDefault();
   const entry=models.get(form.dataset.check)||(typeof MARKET!=='undefined'&&MARKET.lessons.get(form.dataset.check));
   if(!entry)return;
   const [,answer,why]=entry.check,field=form.elements.answer;
   const str=field.value.trim(),ok=/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?|\.\d+)$/.test(str);
   const right=ok&&Math.abs(Number(str.replace(/,/g,''))-answer)<1e-7;
   const out=form.querySelector('[role=status]');
   out.className=right?'desk-good':'desk-retry';
   out.textContent=!ok?'Enter a number without units. Use a decimal point if needed.':right?'Correct. '+why:'Try again. '+why;
 });
 function reset(id){
   const el=$('desk-slider-'+id);if(!el)return;
   el.value=el.defaultValue;refresh(el);
 }
 return {find,render,refresh,reset,check,models};
})();
// Extra review procedures for the original Part 11 worksheets.
const deskReviews = [
 'Build two columns for the same loan, one at the initial coupon and one at the stressed coupon. Hold the balance and number of payments constant. In a spreadsheet, use a positive loan amount and negate PMT to show a positive cash outflow. As a cross-check, split the first instalment between interest and principal. The first month’s interest is opening balance times monthly rate. A negative principal repayment on an ordinary fully amortising schedule is a reason to revisit rate units and signs. State which constraint binds and what evidence could change that conclusion.',
 'Trace one settlement reference from capture through the processor statement to the bank entry. Keep refund date, dispute date and cash value date in separate columns. Group by merchant, settlement currency and batch before comparing totals. A fee difference scales with turnover. A duplicated refund tends to equal an identifiable item. Test both hypotheses using line items. If a cash difference reverses the next business day, link the two bank entries and retain evidence of the cut-off rather than forcing the original batch to agree.',
 'Prepare a dated schedule with three columns for cleared funds, committed payments and conditional receipts. Match each reserve to a separate supporting document so that the same obligation cannot be deducted twice. Show what happens if the investment sale settles one day late. Record a second decision alongside cash capacity covering who may approve the proposed transfer and which instruction is current. A successful sale changes the cash schedule but leaves the authority question open. Send both records for independent review.',
 'Rebuild the stressed balance sheet one leg at a time. A long position falling in price reduces both exposure and net assets. A short rising in price increases the liability and reduces net assets. Freeze cash and units for this test. Compare the stressed ratio with an alternative calculation that keeps yesterday’s NAV in the denominator. The difference isolates the denominator effect. Before describing an actual margin need, request broker collateral terms, eligible balances and settlement times. A leverage multiple alone cannot tell the operations team how much cash must move.',
 'Draft a bridge in currency units. Start from eligible capital less the target charge on opening risk-weighted assets. Deduct the capital loss and then deduct the target percentage times incremental risk-weighted assets. Reconcile to the closing ratio using the closing denominator. A one-percentage-point gap has different cash implications at different balance sheet sizes. Label any proposed response by its mechanism. Raising eligible capital changes the numerator. Reducing exposure may shrink the denominator and can also crystallise a loss. Model both effects before presenting a combined scenario.',
 'Freeze quantities and timestamps before comparing two closing marks. Reprice the opening holding from yesterday’s close and today’s purchase from its execution price. Apply the price difference per 100 of face value. Record carry and funding separately so that a clean-price movement cannot absorb an accrual. Rebuild the same calculation using the desk mark. The difference between the two rebuilt results isolates the valuation effect. Any remaining gap to reported P&L needs another explanation. Attach the independent quote, transaction blotter and an owner to the exception record.'
];
DESK_CONTROLS.forEach((m,i)=>{m.lesson=deskReviews[i]});
