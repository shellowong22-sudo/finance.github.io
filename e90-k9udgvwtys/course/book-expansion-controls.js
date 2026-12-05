const BOOK_EXPANSION_CONTROLS = [
  {
    id:'c66',part:11,lv:3,t:'Mortgage Underwriting and Household Credit',zh:'按揭審批與個人信貸',
    sub:'用供款、入息、抵押品估值和壓力測試，解釋銀行如何審核按揭申請。',
    kw:[['loan-to-value ratio (LTV)','按揭成數'],['debt servicing ratio (DSR)','供款與入息比率'],['verified income','經核實收入'],['amortisation','分期攤還本金'],['valuation shortfall','估值低於成交價所形成的差額'],['floating rate','浮動利率'],['stress test','壓力測試']],
    sec:[
      ['Separate the borrower from the collateral','Collateral limits the lender’s potential loss after default. Repayment capacity addresses whether the borrower can make scheduled payments. Confirm the purchase price, eligible property value and applicant’s source of equity independently. Use the institution’s defined valuation basis when calculating LTV. An appraisal may be below the agreed price, leaving the buyer to finance more of the purchase in cash even when the stated LTV is unchanged.'],
      ['Build an evidence-based affordability figure','Use eligible, verified income and recurring debt obligations on consistent monthly terms. Check how the lender treats irregular commissions, allowances, co-borrower income and existing guarantees. Confirm liabilities against authorised records and distinguish the monthly debt service ratio from residual cash left for household expenses. A household with a low ratio may still have little protection against an income interruption if its essential expenses are high.'],
      ['Model the repayment and challenge the assumptions','For a standard fully amortising balance with a constant monthly rate, multiply principal by the monthly rate and divide by one minus the discount factor for all remaining payments. Increase the assumed rate to measure payment sensitivity and test weaker eligible income separately. Actual floating rates, caps, fees, reset terms and payment conventions depend on the contract. Explain eligibility ratios, lender discretion and the cash needed at completion without promising approval.']
    ],
    visual:{
      title:'How a rate reset changes the monthly payment',
      context:'This independent illustration uses a HK$3 million loan over 20 years with monthly amortisation and a constant rate in each scenario. Points show separate assumptions, with fees excluded.',
      takeaway:'A move from 3% to 6% raises the monthly payment from about HK$16,638 to HK$21,493. A floating-rate stress test holds the balance, horizon and other assumptions fixed to isolate this change.',
      type:'line',unit:'HK$ per month',points:[['3%',16638],['4%',18179],['5%',19799],['6%',21493]]
    },
    case:{
      title:'估值低過成交價，申請額能照原計劃批出嗎？',
      setup:'An applicant agrees to buy a flat for HK$6.8 million and applies for a HK$4.6 million mortgage. The bank’s independent appraisal is HK$6.4 million. The applicant provides salary slips, but a large quarterly commission appears only in one recent statement. A renovated kitchen is mentioned as supporting the purchase price. The statement also shows recurring transfers to a finance company, and the purpose has not been confirmed. The seller’s agent asks the banker to tell the buyer that financing is in place. The bank uses the lower of the purchase price and appraisal as its internal lending base in this case. The analyst must record the verified inputs, distinguish open questions and leave the approval decision to the authorised underwriter.',
      vocabulary:[['drawdown conditions','放款前必須達到的條件。'],['document recurring liabilities','核實並記錄經常性債務。'],['lending base','用於計算抵押品可支持貸款額的估值基礎。']],
      questions:[
        ['Which amount goes into the denominator of the application’s LTV?',['HK$6.8m agreed purchase price','HK$6.4m independent appraisal','HK$4.6m proposed loan'],1,'本案例指定使用成交價及估價中的較低者。HK$4.6m 是分子。'],
        ['What should the banker do before confirming the financing?',['Treat the single commission receipt as guaranteed income.','Exclude unexplained transfers from the application.','Verify recurring income and the transfers, and await authorised approval.'],2,'佣金的穩定性和轉賬是否屬於債務都未核實，正式批核前不作承諾。']
      ],
      task:'Give the buyer an English status update on the valuation gap and the two outstanding evidence checks.',
      model:'The independent valuation is HK$6.4 million, which is below the agreed purchase price. We are confirming the eligible portion of the commission income and whether the recurring transfers are debt repayments. The loan amount and completion funding remain subject to formal credit approval.'
    },
    lab:{
      title:'Calculate LTV, stressed DSR and an affordability ceiling',
      scenario:'Use the lower of price and appraisal. The exercise uses a fictional 50% stressed DSR ceiling only, with a standard 300-month amortising loan and monthly rate equal to annual rate divided by 12. Ignore fees, caps and other constraints.',
      columns:['Input','Amount'],rows:[['Purchase price (HK$)','8300000'],['Appraisal (HK$)','8000000'],['Loan requested (HK$)','5600000'],['Verified monthly income (HK$)','70000'],['Other monthly debt service (HK$)','4500'],['Annual initial rate (%)','3.75'],['Annual stress rate (%)','5.25'],['Term (months)','300']],
      tasks:['Calculate LTV and the buyer’s equity before fees.','Calculate initial and stressed monthly payments and total DSR.','Work backward from the fictional 50% stressed DSR ceiling to estimate the largest principal it alone would support.'],
      solution:['LTV = 5,600,000 ÷ 8,000,000 = 70.0%. Equity against the agreed purchase price = 8,300,000 − 5,600,000 = HK$2,700,000 before transaction costs.','Use payment = principal × r ÷ [1 − (1+r)^(−300)], where r is the monthly rate. The initial payment is about HK$28,791, giving an initial DSR of 47.56%. The stressed payment is about HK$33,558, giving a stressed DSR of 54.37%. Include HK$4,500 of other debt in each DSR.','The maximum stressed mortgage payment is 70,000 × 50% − 4,500 = HK$30,500 per month. Discounting those 300 payments at 5.25% ÷ 12 gives about HK$5.09m of principal, before any other limit or approval requirement.'],
      deliverable:'Write a two-sentence English credit note stating what binds in the stress test and what would need to be confirmed.',
      model:'The proposed HK$5.6m advance is 70% of the lending valuation, but the stressed DSR is 54.37%, above the exercise ceiling. On the stated assumptions, affordability limits the principal to approximately HK$5.09m, subject to verification and the other underwriting conditions.'
    },
    sources:[['HKMA · Property Mortgage Basics','https://www.hkma.gov.hk/eng/smart-consumers/mortgages/']]
  },
  {
    id:'c67',part:11,lv:3,t:'Card Acquiring, Disputes and Fraud Operations',zh:'銀行卡收單、爭議款與防詐作業',
    sub:'分開授權、請款、清算和商戶結算，練習核對淨入賬及在時限內整理爭議證據。',
    kw:[['acquirer','收單機構'],['issuer','發卡機構'],['authorisation','授權'],['capture','請款'],['settlement batch','結算批次'],['chargeback','退單／拒付'],['merchant reserve','商戶風險準備金']],
    sec:[
      ['Follow the transaction and the money','An issuer makes the authorisation decision for an eligible card transaction. A merchant subsequently submits the captured transaction, and clearing records allow the relevant institutions to exchange transaction details and calculate obligations. Settlement is the movement of funds. The acquirer’s merchant payout may follow its own timetable and include fees, refunds, reserve movements and prior-period adjustments. A receipt shows a transaction event, while the funding statement explains how cash reaches the merchant.'],
      ['Read the dispute reason before gathering evidence','A dispute can concern suspected unauthorised payment, duplicate processing, delivery or an overdue refund. Confirm the applicable network and current procedural requirements with the acquirer. Collect evidence proportionate to the reason, including approved transaction records and order fulfilment or refund references where relevant. Authorisation alone does not establish that goods were delivered or that a refund ultimately reached the cardholder. An independent reviewer should check amounts, date and currency before submission.'],
      ['Keep the fraud and settlement controls separate','Monitor fraud indicators and exception volumes as part of authorised risk controls. Protect cardholder information and use only approved evidence channels. Reconcile the merchant ledger, acquirer statement and bank receipt at batch level. Maintain an audit trail for each dispute’s owner, decision and deadline. When an acquirer withholds a merchant reserve, record the documented basis and expected release terms.']
    ],
    visual:{
      title:'Two paths through a card payment',
      context:'A simplified flow for a captured purchase. A dispute, when raised, is attached to the original transaction after the cardholder contacts the issuer.',
      takeaway:'Each stage produces different evidence. A valid authorisation is the wrong record for proving a later merchant payout or completed refund.',
      type:'flow',points:[['Authorisation','The issuer responds and the system records the approval.'],['Capture and clearing','The merchant submits the charge for matching against the relevant records and obligations.'],['Merchant funding','The acquirer’s statement bridges captured sales to net bank cash.'],['Dispute review','If a dispute is raised, reconcile the reason and original transaction, then submit approved evidence on time.']]
    },
    case:{
      title:'客戶稱重複收費，授權紀錄能證明沒有退單風險嗎？',
      setup:'A merchant’s customer says they were charged twice for the same online purchase. Customer service has two authorisation approvals of HK$880 and one shipping reference. The captured-transactions file shows two records with different merchant references. One entry has a completed refund reference, but its link to the customer’s second charge is unclear. The acquirer has sent a dispute notice and a response date. The merchant proposes to send both authorisation approvals as proof of two separate orders. Operations has access to the order records and settlement statements but must limit the submission to information relevant to the dispute. The reviewer must distinguish a duplicate approval from duplicate settlement and check whether the refund resolved the specific payment.',
      vocabulary:[['match the original transaction','用交易日期、金額和識別碼相配原交易。'],['verify the refund reference','核對退款紀錄有否連回正確交易。'],['dispute deadline','適用程序下，提交爭議證據的最後期限。']],
      questions:[
        ['Which check best establishes whether two charges settled for one order?',['Compare the capture references and amounts to the order and settlement records.','Count the number of authorisation approvals.','Use the shipping label as evidence of both payments.'],0,'由商戶訂單和兩筆請款開始對應清算紀錄，才能辨別重複授權及重複扣款。'],
        ['How should the apparently completed refund be handled?',['Assume the dispute is automatically closed.','Match it to the disputed charge and confirm its status with the acquirer.','Send unrelated refunds to show the merchant usually pays promptly.'],1,'同一筆退款須能核對至遭爭議的扣款，並確定入賬狀態及適用的申報要求。']
      ],
      task:'Write a handover that gives the analyst the question, the records to match and the next approval step.',
      model:'A duplicate-payment dispute is open on two HK$880 captures. Please match both references to the underlying order and settlement batch, then verify which charge the recorded refund credited. Have the dispute reviewer approve the response before the acquirer’s stated deadline.'
    },
    lab:{
      title:'Reconcile an acquirer batch to bank cash',
      scenario:'All figures are in HK dollars. Assume the merchant fee is calculated on gross captured sales. The statement contains no disclosed reserve movement, currency conversion or rounding adjustment.',
      columns:['Settlement field','Value'],rows:[['Gross captured sales','915400'],['Refund deductions','31700'],['Chargeback deductions','5200'],['Fee on gross captured sales (%)','1.8'],['Cash posted by the bank','861722.80']],
      tasks:['Calculate the merchant fee and expected settlement after listed deductions.','Calculate the signed bank-minus-expected difference and propose the first reconciliation action.','State the minimum evidence needed before classifying the difference as a reserve withholding.'],
      solution:['Fee = 915,400 × 0.018 = HK$16,477.20. Expected settlement = 915,400 − 31,700 − 5,200 − 16,477.20 = HK$862,022.80.','Signed difference = 861,722.80 − 862,022.80 = −HK$300. Match the payout reference, value date and currency to the settlement statement before deciding the break belongs in the ledger.','Ask for a line-item reserve statement and check it against the merchant agreement, opening and closing reserve balances and the original payout reference. Record the cause as unconfirmed until the evidence supports it.'],
      deliverable:'Write a short settlement enquiry with the exact amount and the document needed from the acquirer.',
      model:'Our HKD payout was HK$300 below the net amount expected from the disclosed batch items. Please provide the adjustment detail for the payout and confirm whether it relates to the merchant reserve. We have left the difference open pending reconciliation.'
    },
    sources:[['Visa · Merchant Dispute Resolution','https://www.visa.com/en-us/support/business/dispute-resolution']]
  },
  {
    id:'c68',part:11,lv:3,t:'Trust Governance and Wealth Succession Operations',zh:'信託管治與財富傳承作業',
    sub:'讀懂委託人、受託人及受益人的分工，練習核對分配權限、流動性和決策文件。',
    kw:[['settlor','委託人'],['trustee','受託人'],['beneficiary','受益人'],['trust instrument','信託文書'],['fiduciary duty','受信責任'],['letter of wishes','意願書'],['distribution reserve','分配前保留的現金儲備']],
    sec:[
      ['Identify the decision-maker and the governing document','A trust arrangement assigns roles described by its governing instrument and law. The settlor establishes the arrangement, the trustee administers trust assets and the beneficiaries may receive benefits on the terms of the trust. An adviser or protector may have defined powers, so verify the documents before accepting an instruction. A letter of wishes often informs a discretionary decision. Verify its precise status under the terms and governing law.'],
      ['Separate authority, cash and fairness','Check whether a proposed payment is authorised for the beneficiary and purpose, whether a consent is required, and whether distributions are discretionary. A valid payment may still be imprudent when cash is insufficient for expenses and reasonably foreseeable liabilities. Use independent records to distinguish available cleared cash from unsettled proceeds, then review known commitments and documented reserves. Compare requests consistently, identify conflicts and refer uncertainties to the designated professional.'],
      ['Leave an auditable decision record','Reconcile ownership and instruction records before a change in investment mandate or signing powers. A transition plan assigns an accountable reviewer, verifies the version of governing documents and records what evidence was available at the decision date. Limit disclosures to authorised recipients. Where legal or tax treatment is uncertain, seek qualified assistance and document the dependency as a separate approval condition.']
    ],
    visual:{
      title:'Build a cash figure before considering a distribution',
      context:'Separate illustration. A trust begins with HK$1.50m of cleared cash. This bridge deducts established obligations and illustrative reserves before anyone assesses an instruction.',
      takeaway:'HK$0.75m remains as an operating estimate. Check distribution authority, conflicts, approvals and applicable duties before making a decision.',
      type:'bridge',unit:'HK$ m',points:[['Cleared cash',1.5],['Due expenses',-0.2],['Contingency reserve',-0.25],['Operating buffer',-0.3],['Indicative cash available',0.75]]
    },
    case:{
      title:'家族成員轉寄的電郵，能否視為受託人指示？',
      setup:'A family office asks a trustee to pay HK$700,000 to a young adult’s tuition provider. A family member forwards an email said to be from the settlor, and a scanned letter of wishes mentions education. The file contains two versions of the trust instrument, but the records do not identify which amendment was executed. A relationship manager has verbally endorsed the request. This will be the first payment to the institution. The custody balance includes unsettled sale proceeds, and next month’s fees have already been approved. The trustee must confirm authorisation and beneficiary details independently before committing funds. An operations officer is asked to distinguish evidence of purpose from the governing authority to commit trust assets.',
      vocabulary:[['authenticate an instruction','經獨立渠道核對發出指示的人及授權。'],['discretionary distribution','由有權人士按信託文書行使酌情權的分配。'],['document the decision basis','保存決策所據的文書、事實與審批紀錄。']],
      questions:[
        ['What establishes who can approve the distribution?',['The verified current instrument, applicable law and relevant consent provisions','The forwarded email by itself','The amount requested and the custody balance'],0,'電郵及意願書可説明目的，但要核對生效文件、所需同意和正式權限。'],
        ['Does the custody account balance establish available funding?',['Yes, unsettled proceeds can always be paid ahead.','No. Confirm cleared balances and deduct approved commitments and reserves.','Yes, if the relationship manager endorses the payment.'],1,'總資產或含未交收款項的結餘，不代表當日可動用現金。']
      ],
      task:'Draft an internal status note stating which documents, beneficiary data and funding evidence are still required.',
      model:'The tuition request is logged, but no payment instruction has been approved. Please verify the executed instrument and any consent requirements, independently confirm the beneficiary and payee, and reconcile cleared cash after commitments. Refer any ambiguity to the designated governance reviewer.'
    },
    lab:{
      title:'Calculate cash available for a proposed distribution',
      scenario:'Amounts are in HK$ millions. Treat the reserves and liquidity buffer as fixed for this exercise. Sale proceeds settle next week and are excluded from today’s available cash. Authority and payment instructions have not been approved.',
      columns:['Input','HK$ million'],rows:[['Cleared cash','2.40'],['Unsettled investment sale','0.60'],['Reserve for assessed items','0.35'],['Verified operating liabilities','0.12'],['Operating liquidity buffer','0.40'],['Beneficiary request A','0.90'],['Beneficiary request B','0.80']],
      tasks:['Calculate indicative available cash today and the gap against both requests.','Recalculate after confirmed settlement, assuming no other changes.','Name three checks needed before paying either request.'],
      solution:['Available today = 2.40 − 0.35 − 0.12 − 0.40 = HK$1.53m. Requests total HK$1.70m. The cash gap is HK$0.17m.','With proceeds credited, availability = 1.53 + 0.60 = HK$2.13m. That exceeds the total requested by HK$0.43m, without settling whether the distributions should be made.','Verify the operative terms and signing powers, independently verify beneficiary and recipient records, and reconcile cleared cash and latest reserve assumptions. Resolve required consents and document the decision before releasing any funds.'],
      deliverable:'Prepare a three-sentence trustee memo separating liquidity facts, uncertainty about next week and payment authority.',
      model:'Indicative available cash is HK$1.53m, HK$0.17m below the combined requests. Confirmed receipt of the sale proceeds would raise that figure to HK$2.13m if commitments remain unchanged. Payment remains pending the applicable trustee decision, consent checks and recipient verification.'
    },
    sources:[['HKMA · TB-1 Regulation and Supervision of Trust Business','https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20220527-2-EN/TB-1.pdf']]
  },
  {
    id:'c69',part:11,lv:3,t:'Hedge Fund Leverage and Prime Brokerage',zh:'對沖基金槓桿與主經紀業務',
    sub:'同時計算總敞口與淨敞口，追蹤融資、抵押品和追繳保證金如何放大現金壓力。',
    kw:[['prime broker','主經紀商'],['gross exposure','總敞口'],['net exposure','淨敞口'],['securities borrowing','證券借貸中的借入證券'],['margin call','追繳保證金'],['short squeeze','挾淡倉'],['wrong-way risk','錯向風險']],
    sec:[
      ['Measure gross and net before discussing leverage','Prime brokers can provide financing, securities borrowing, custody and related trading services. In a cash-equity book, gross exposure adds long market value to the absolute short market value. Net exposure subtracts short market value from longs. Divide either by NAV to obtain the corresponding ratio. A low net figure can coexist with a large gross book, holding highly differentiated names, factors, borrow risks and liquidity exposures.'],
      ['Explain how financing turns losses into cash needs','A short position loses money when the borrowed security rises and may be costly or difficult to borrow again. A long financing leg may face collateral haircuts or reduced advance rates. A stressed portfolio can therefore lose NAV, increase exposure ratios and use liquidity to meet calls at the same time. For derivatives, specify whether the measure uses notional, delta-equivalent exposure, or a risk estimate. Each measure answers a different question and none alone determines how much cash is due.'],
      ['Reconcile positions by counterparty and deadline','Aggregate positions by issuer, factor, liquidity bucket and prime broker, then check enforceable netting and collateral eligibility separately for each relationship. Where a falling portfolio value and higher counterparty credit exposure can occur together, study the potential wrong-way relationship. Confirm trade date, valuation time, sign, currency and latest margin notice when reconciling own and broker figures. Report the time of any expected collateral movement separately from when funds are actually usable.']
    ],
    visual:{
      title:'NAV bridge after a long-and-short stress',
      context:'Independent one-day scenario with a concentrated cash-equity book. Longs fall and shorted securities rally. A separate hedge partly offsets the losses.',
      takeaway:'Both long and short positions can lose in the same scenario. The lower NAV can push the gross exposure ratio higher even if the fund reduces position size.',
      type:'bridge',unit:'HK$ m',points:[['Opening NAV',100],['Long book loss',-10],['Short book loss',-5],['Hedge gain',2],['Closing NAV',87]]
    },
    case:{
      title:'淨敞口不高，基金需要預留多少保證金現金？',
      setup:'A fund manages long equity positions and several crowded shorts with two prime brokers. NAV is HK$120 million, long market value is HK$210 million and short market value in absolute terms is HK$185 million. A risk report labels the fund only 21% net long. Broker A calls for cash in the afternoon. Broker B holds a surplus of collateral, but consent, eligibility and same-day transfer timing are unresolved. Over half the short financing is concentrated in one broker, and several shares have risen sharply. The portfolio manager asks whether the second broker’s surplus can be shown as covering the call. Treasury must separate cash that is committed and accessible from possible sources with unconfirmed transfer.',
      vocabulary:[['gross exposure remains elevated','即使好淡倉相抵後不大，未相抵的總敞口仍高。'],['collateral trapped at a counterparty','抵押品受合約流程或時間所限，暫不能轉用。'],['confirm the funding cut-off','核實資金最遲須到賬的時間。']],
      questions:[
        ['What does roughly 21% net long leave out?',['The short book is fully hedged under every scenario.','The size of the offsetting gross positions and their funding needs.','It already includes transferable broker collateral.'],1,'淨敞口以相抵後淨值計算，不能代替總敞口或融資壓力。'],
        ['How should Broker B’s surplus be described?',['Confirmed cash available at Broker A.','Available unless a counterparty objects afterwards.','A potential source subject to authority, eligibility, transfer and timing confirmation.'],2,'要核對抵押品可否轉移，並確認能否在對手方截止時間前到賬。']
      ],
      task:'Write a brief English margin alert distinguishing the confirmed call from a potential collateral source.',
      model:'Broker A has issued a confirmed cash call. Broker B’s collateral surplus is a potential source, pending both permissions and evidence of timely transfer. Treasury is checking accessible cash and will update the funding gap before the settlement cut-off.'
    },
    lab:{
      title:'Compute gross leverage before and after a two-sided loss',
      scenario:'Cash-equity long and short positions are in HK$ millions. Assume no fees, contributions, position reductions or cash transfers during the stress. The short position is measured at absolute value in the input.',
      columns:['Portfolio field','Value'],rows:[['Starting long market value (HK$m)','180'],['Starting absolute short market value (HK$m)','75'],['Starting NAV (HK$m)','100'],['Long securities return in stress (%)','-8'],['Shorted securities return in stress (%)','12']],
      tasks:['Calculate gross exposure, net exposure and both ratios to starting NAV.','Calculate each book’s P&L, closing NAV and gross exposure ratio after the stress.','Name two pieces of evidence needed to turn this exposure calculation into a margin cash forecast.'],
      solution:['Gross exposure = 180 + 75 = HK$255m, or 2.55× NAV. Net exposure = 180 − 75 = HK$105m, or 1.05× NAV.','Long P&L = −HK$14.4m and short P&L = −HK$9.0m. NAV falls to HK$76.6m. Long value becomes HK$165.6m and absolute short value HK$84.0m. Gross ratio = (165.6 + 84.0) ÷ 76.6 ≈ 3.26×.','Obtain current counterparty margin terms or notices and reconcile eligible collateral and transferable liquid cash, including the currency and cut-off of each call. The P&L is distinct from actual margin cash movements.'],
      deliverable:'Draft an English risk message explaining the rise in gross leverage and giving one explicit next action.',
      model:'Gross leverage rose from 2.55× to about 3.26× as the HK$23.4m combined losses reduced NAV more rapidly than gross positions. Please confirm the broker-specific margin requirements and reconcile the cash we can deliver before each cut-off.'
    },
    sources:[['Bank for International Settlements · Prime Brokers, Hedge Fund Leverage and Bank Risk','https://www.bis.org/publications/prime-broker-hedge-fund-nexus-recent-evolution-and-implications-bank-risks']]
  },
  {
    id:'c70',part:11,lv:3,t:'Bank Capital, Risk-Weighted Assets and Headroom',zh:'銀行資本、風險加權資產與緩衝空間',
    sub:'拆解資本比率分子、分母，分析信貸惡化、資產重新分類和資本損失如何改變批核空間。',
    kw:[['Common Equity Tier 1 (CET1)','普通股權一級資本'],['risk-weighted assets (RWA)','風險加權資產'],['regulatory adjustment','監管調整'],['capital headroom','資本緩衝空間'],['risk-weight density','風險權重密度'],['capital conservation buffer','資本留存緩衝'],['leverage ratio','槓桿比率']],
    sec:[
      ['Separate eligible capital from accounting equity','The CET1 ratio uses eligible Common Equity Tier 1 capital after the applicable adjustments as numerator and risk-weighted assets as denominator. Accounting equity and regulatory capital can differ because of deductions and the regulatory scope of consolidation. Eligible instruments, deductions and buffers are framework-dependent. Before comparing banks or months, reconcile reporting dates, currency, consolidation and the definitions of the ratio and target.'],
      ['Trace the risk-weighted denominator','Risk-weighted assets reflect risk measures for credit, market and operational risk under the applicable method. In a simplified illustration, multiply each credit exposure amount by its assigned risk weight and add the other RWA components, which have already been converted into comparable units. In production, check eligible mitigants, off-balance-sheet treatment, model or standardised methodology and the source mapping. An exposure migration can raise RWA without increasing the nominal loan balance.'],
      ['Turn a ratio into decision-useful headroom','Measure ratio headroom in percentage points above a stated threshold. Measure amount headroom as capital less the capital implied by the threshold and current RWA. Under stress, earnings or losses move capital, while new business and risk migration can move RWA. Review both changes before interpreting the final ratio. A risk-based ratio, a non-risk-weighted leverage ratio and a liquidity measure describe different constraints, so passing one gives no approval under another.']
    ],
    visual:{
      title:'Read capital headroom against a stated target',
      context:'Independent scenario with two modelled CET1 ratios and a fictional internal target. Ratios share the same definition and reporting perimeter.',
      takeaway:'Compare the ratio gap in percentage points. To convert that gap into a cash amount, multiply it by the corresponding scenario’s RWA.',
      type:'bars',unit:'%',points:[['Base CET1 ratio',13.5],['Illustrative target',11],['Stress CET1 ratio',10.6]]
    },
    case:{
      title:'總貸款沒變，為何資本空間會縮小？',
      setup:'Two business units submit a capital return for the same bank. Both report no change in the nominal commercial portfolio during the month. The credit-risk team notes that some counterparties migrated to a higher risk category. The market-risk team reports more volatile positions. A separate adjustment also reduced eligible CET1. Treasury’s first draft attributes the full decline in the capital ratio to new lending. The reviewer has summary data but has not reconciled the updated exposure classes or whether the timing of the deduction matches the reporting scope. Management wants a bridge that identifies each effect and separates a regulatory capital ratio from a liquidity concern.',
      vocabulary:[['migration to a higher risk category','借款人風險分類上調，可能改變適用風險權重。'],['numerator impact','影響比率分子的變動。'],['reconcile the reporting perimeter','核對兩期間的納入實體及計算口徑。']],
      questions:[
        ['How can the denominator rise while loan balances do not?',['A change in risk classification or other risk components can raise RWA.','CET1 is always equal to RWA.','Only lending growth changes the denominator.'],0,'即使本金不變，信貸風險遷移、市場或其他風險變動也可影響加權資產。'],
        ['How should the CET1 deduction be analysed?',['Count it as overnight cash funding.','Treat it first as a numerator effect, subject to reconciliation.','Ignore it because it is absent from the loan balance.'],1,'把普通股權一級資本扣減與風險加權資產增加分開量化。']
      ],
      task:'Give a three-sentence English summary setting out the two drivers, evidence needed and the decision implication.',
      model:'The reported ratio fell because both the eligible CET1 amount and the effective risk density changed. Please reconcile the deduction and migration records at the same reporting date and explain each contribution to the ratio. Reassess available capital headroom after the bridge is signed off.'
    },
    lab:{
      title:'Calculate capital headroom before and after stress',
      scenario:'Amounts and already-converted market and operational RWA are in HK$ millions. Risk weights and the 11% management threshold are fictional teaching inputs. Assume the stated loss flows entirely into eligible CET1 and apply the stated RWA increase separately.',
      columns:['Input','Exposure / amount','Weight (%)'],rows:[['Credit pool A','120','50'],['Credit pool B','90','100'],['Credit pool C','50','20'],['Market risk RWA','12',''],['Operational risk RWA','8',''],['Starting eligible CET1','24',''],['Stress loss to CET1','3.2',''],['Additional RWA in stress','20','']],
      tasks:['Compute credit RWA, total RWA, the CET1 ratio and amount headroom above 11% in the base case.','Recalculate CET1, RWA and amount headroom after the loss and additional RWA.','Calculate the stressed ratio gap in percentage points, and explain one limitation of the simplified exercise.'],
      solution:['Credit RWA = 120 × 50% + 90 × 100% + 50 × 20% = HK$160m. Total is HK$180m. CET1 ÷ RWA = 24 ÷ 180 = 13.33%. Amount headroom = 24 − 180 × 11% = HK$4.20m.','Stressed CET1 = HK$20.8m and RWA = HK$200m. Required capital at the assumed target = HK$22m, leaving −HK$1.20m of headroom.','Stressed CET1 ratio = 20.8 ÷ 200 = 10.4%, or 0.60 percentage points below the assumed target. A production bridge would require independently reconciled eligible capital adjustments and the applicable policies, buffers and RWA methodology.'],
      deliverable:'Write an English risk committee note giving the base and stressed capital position, one caveat and one follow-up.',
      model:'CET1 falls from 13.33% to 10.40% under the stated scenario. The resulting HK$1.20m shortfall is relative to the assumed management threshold only. Please reconcile the capital adjustments and RWA increase before assessing remediation options.'
    },
    sources:[['Basel Committee on Banking Supervision · Risk-Based Capital Requirements and RWA Calculation','https://www.bis.org/committees/bcbs/basel-framework/standard/rbc/20/inforce/2023-01-01/published/2020-11-26']]
  },
  {
    id:'c71',part:11,lv:3,t:'Product Control, Independent Pricing and Daily P&L Explain',zh:'產品控制、獨立驗價與每日損益歸因',
    sub:'把交易簿損益拆成持倉變動、新交易、利息和調整，再以獨立價格及時間戳核對殘差。',
    kw:[['product control','產品控制'],['independent price verification (IPV)','獨立驗價'],['P&L explain','損益歸因'],['clean price','不含應計利息的淨價'],['carry','持有收益'],['valuation adjustment','估值調整'],['unexplained P&L','未解釋損益']],
    sec:[
      ['Lock the close before comparing numbers','Reconcile position quantities, book and trade identifiers, base currencies, price conventions and observation timestamps before explaining P&L. Payment or coupon cash flows, trading gains and valuation changes can be recorded in different components. For bonds, separate clean-price movement from interest accrual if the model does so consistently. Otherwise, a coupon or accrual can be counted twice. Confirm the market date and any cut-off or holiday mismatch between pricing runs.'],
      ['Build an explain bridge with signed effects','Start from reported daily P&L and calculate the contribution of opening positions marked from prior to current price. Then add the economics of trades executed during the day, signed carry and funding, FX conversion and approved valuation adjustments as appropriate. Report residual P&L as the reported number less these explained effects. A small residual relative to gross gains is not evidence of control quality if two errors offset one another. Validate each economically meaningful component.'],
      ['Challenge valuations with independent evidence','Check that comparable sources refer to the same instrument, side of market, quote size, currency and timestamp before treating a difference as a valuation break. Broker indications, executed prices and model values can have different reliability. Document stale or unobservable inputs and the reasoning for any valuation adjustment under approved governance. An independent value challenge is separate from daily P&L attribution and provides evidence for it, without giving an analyst authority to override a mark automatically.']
    ],
    visual:{
      title:'Daily trading P&L explain with signed components',
      context:'Independent illustration. Positive effects increase P&L and negative effects reduce it. The ending bar is explained P&L before comparison with the actual desk result.',
      takeaway:'Compare the ending HK$80,000 subtotal with reported P&L. The difference should stay visible while the controller investigates and records evidence.',
      type:'bridge',unit:'HK$ k',points:[['Opening explain',0],['Market moves',120],['New trades',-45],['Carry',12],['Funding',-7],['Explained P&L',80]]
    },
    case:{
      title:'前台與獨立報價相差 0.35，應該直接調整估值嗎？',
      setup:'The desk marks a corporate bond at a clean price of 97.70. An independent service shows 97.35, but the record is stamped ninety minutes earlier and quotes a smaller trade size. A late comparable transaction has a different settlement date. P&L also includes an accrual adjustment sourced from a separate system. The controller identifies a material residual and the valuation analyst asks for the 97.35 quote to be loaded into the reporting book. The reviewer can access instrument terms, trade confirmations, vendor timestamps and market quote records but cannot authorise a manual price override. The team must reconcile like-for-like price inputs before deciding whether the residual is a real valuation break.',
      vocabulary:[['like-for-like price comparison','統一時點、報價類型及交易單位再比較。'],['capture an exception','按程序記錄殘差或差異及負責人。'],['substantiated adjustment','有足夠證據並經批准的調整。']],
      questions:[
        ['What should be checked before replacing the desk mark?',['Whether the lower price would reduce P&L.','Whether both quotes are on the same valuation time, terms and treatment basis.','Whether the desk mark is shown in a spreadsheet.'],1,'時間、規模及結算口徑不同，須先核對可比性。'],
        ['How should the material residual be treated during review?',['Record and escalate it with underlying evidence and an assigned owner.','Release a silent adjustment to make the residual zero.','Assume all of it relates to the bond quote.'],0,'殘差可有多項來源，須保留審核紀錄並查證，不能由差額自動倒推單一原因。']
      ],
      task:'Write a brief handover with the valuation difference, the uncertainty and the evidence required before any override.',
      model:'The independent quote is 0.35 below the desk’s clean mark, but it is earlier and applies to a smaller size. We are aligning the quote evidence, settlement terms and accrued-interest treatment before attributing the residual. Any override remains subject to the approved valuation process.'
    },
    lab:{
      title:'Rebuild a bond desk P&L explain',
      scenario:'Clean prices are quoted per HK$100 of face value. All positions are long, there were no sales, and there are no other sources of P&L for this exercise. Treat the carry and funding entries as given.',
      columns:['Input','Value'],rows:[['Opening face value (HK$)','20000000'],['New purchases face value (HK$)','5000000'],['Prior close clean price','98.40'],['New purchase clean price','98.60'],['Independent closing clean price','98.90'],['Desk closing clean price','99.10'],['Recognised carry (HK$)','9000'],['Funding expense (HK$)','5000'],['Reported desk P&L (HK$)','169000']],
      tasks:['Compute market movement on opening positions and mark-to-close P&L on new trades using the independent close.','Include carry and funding to obtain explained P&L and the signed unexplained residual.','Test whether the closing price difference could reconcile the residual, and identify the next control action.'],
      solution:['Opening price effect = 20,000,000 × (98.90 − 98.40) ÷ 100 = HK$100,000. New trade effect = 5,000,000 × (98.90 − 98.60) ÷ 100 = HK$15,000.','Explained P&L = 100,000 + 15,000 + 9,000 − 5,000 = HK$119,000. Desk minus independent explain = 169,000 − 119,000 = +HK$50,000.','The price difference applied to closing face value is 25,000,000 × (99.10 − 98.90) ÷ 100 = HK$50,000. It accounts for the arithmetic difference. Verify the quote basis and timestamp independently, document the exception and obtain authorisation before changing any mark.'],
      deliverable:'Submit an English P&L comment stating the explained total, the reason the desk differs and one action for the controller.',
      model:'Independent marks explain HK$119,000 of daily P&L, leaving a positive HK$50,000 residual against the desk result. The difference is consistent with a 0.20 clean-price gap applied to HK$25m closing face value. Please validate both quote bases and refer the mark exception for approval.'
    },
    sources:[['Basel Committee on Banking Supervision · Prudent Valuation and Independent Price Verification','https://www.bis.org/committees/bcbs/basel-framework/standard/cap/50/inforce/2019-12-15/published/2019-12-15']]
  }
];
