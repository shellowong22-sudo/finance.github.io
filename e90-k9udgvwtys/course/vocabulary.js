// Daily extensions use the same vocabulary entries as the lesson, search and flashcards.
const COURSE_VOCABULARY = (() => {
  const entries = {
    1:[
      'Good to see you|見到你真好（通常是再見面）|Good to see you again, May.|May，又見到你真好。',
      'Pleased to meet you|很高興認識你（初次見面，較正式）|Pleased to meet you, Ms Chan.|陳女士，很高興認識你。',
      'say that again|再說一次|Could you say that again a little more slowly?|可以慢一點再說一次嗎？',
      'How do you spell …?|……怎樣拼寫？|How do you spell the name of the company?|這間公司的名字怎樣拼？',
      'call me …|叫我……就好|My name is Wai Man, but please call me May.|我叫惠敏，叫我 May 就好。',
      'Let me check|讓我核對一下|Let me check I’ve got your name right.|讓我核對一下有沒有記對你的名字。'
    ],
    2:[
      'come from|來自|I come from Foshan, but I live in Kowloon now.|我來自佛山，現在住在九龍。',
      'be based in|以某地為工作或生活據點|I’m based in Hong Kong, but I work with teams abroad.|我以香港為工作據點，但與海外團隊合作。',
      'grow up in|在某地長大|I grew up in Shenzhen and moved here last year.|我在深圳長大，去年搬到這裏。',
      'speak … at home|在家說某種語言|We speak Cantonese at home.|我們在家說廣東話。',
      'be new to|剛接觸；對某事還不熟悉|I’m new to finance, so I’m learning from my team.|我剛入金融行業，正在向團隊學習。',
      'work with|與某人合作；接觸某類人或材料|I work with clients in different time zones.|我的工作會接觸不同時區的客戶。'
    ],
    3:[
      'the last four digits|最後四位數字|Could you confirm the last four digits of your number?|你可以確認電話號碼的最後四位嗎？',
      'area code|電話區號|Do I need the area code when I call from here?|從這裏打電話需要加上區號嗎？',
      'country code|國家或地區的國際電話代碼|Put the country code before the local number.|把國際電話代碼放在本地號碼之前。',
      'hyphen|連字符（-）|There’s a hyphen between the two names.|兩個名字中間有個連字符。',
      'read out|大聲讀出|Please read out the reference number slowly.|請慢慢讀出參考編號。',
      'one digit at a time|一次讀一位數字|Let’s check the number one digit at a time.|我們逐位核對這個號碼吧。'
    ],
    4:[
      'close friend|親密的朋友|I met a close friend from school for lunch.|我和一位學生時代的好友吃了午飯。',
      'side of the family|父親或母親一方的親屬|Most people on my mother’s side of the family live nearby.|我母親一方的親戚大多住得很近。',
      'have a lot in common|有很多共同點|My cousin and I have a lot in common.|我和表親有很多共同點。',
      'keep in contact|保持聯絡|We don’t see each other often, but we keep in contact.|我們不常見面，但仍會保持聯絡。',
      'look up to|敬佩某人|I look up to my sister because she stays calm under pressure.|我很敬佩姐姐，因為她在壓力下仍能保持冷靜。',
      'take after|長相或性格像某位親人|I take after my father in the way I talk.|我說話的方式像爸爸。'
    ],
    5:[
      'half an hour|半小時|I can meet you in half an hour.|我半小時後可以見你。',
      'a quarter to|差一刻到某個鐘點|Let’s meet at a quarter to nine.|我們八點四十五分見吧。',
      'later this week|這星期稍後|Can I call you later this week?|我可以在這星期稍後打給你嗎？',
      'the day after tomorrow|後天|The training starts the day after tomorrow.|培訓後天開始。',
      'at short notice|通知後很快；事前通知時間很短|Thank you for meeting me at short notice.|謝謝你在這麼短的通知時間內見我。',
      'put back by|推遲一段時間|Can we put the start time back by fifteen minutes?|我們可以把開始時間推遲十五分鐘嗎？'
    ],
    6:[
      'first thing in the morning|早上一開始就做|I check my messages first thing in the morning.|我一早就查看訊息。',
      'from time to time|偶爾|I walk to work from time to time.|我偶爾步行上班。',
      'run errands|外出辦一些日常雜事|I run errands near the office during my lunch break.|我午休時在辦公室附近辦些雜事。',
      'head home|動身回家|I usually head home before seven.|我通常七時前動身回家。',
      'have a lie-in|比平日晚一點起床（英式）|I have a lie-in on Sundays.|我星期日通常會睡晚一點。',
      'stick to a routine|按固定作息做事|I find it easier to study if I stick to a routine.|我發現按固定作息就比較容易堅持學習。'
    ],
    8:[
      'a table for two|兩位的座位|Could we have a table for two, please?|請問有兩位的座位嗎？',
      'eat in|在店內用餐|Would you like to eat in or take it away?|你想在店內用餐還是外賣？',
      'sold out of|某物已售罄|We’re sold out of chicken for today.|我們今天的雞肉賣完了。',
      'come with|隨附；包括|Does the set lunch come with a drink?|午市套餐包括飲品嗎？',
      'without any|不加任何……|Could you make the tea without any sugar?|奶茶可以不加糖嗎？',
      'a separate bill|獨立結帳的帳單|Could I have a separate bill for these two dishes?|這兩道菜可以另外結帳嗎？'
    ],
    9:[
      'across from|在……對面（美式常用）|The clinic is across from the station.|診所在車站對面。',
      'at the end of|在……盡頭|You’ll see the lift at the end of the corridor.|走廊盡頭就是升降機。',
      'go along|沿着……走|Go along this street until you reach the market.|沿這條街走到街市。',
      'round the corner|轉角附近；就在拐角後|There’s a cash machine just round the corner.|轉角就有提款機。',
      'pedestrian crossing|行人過路處|Use the pedestrian crossing outside the library.|請用圖書館外的行人過路處。',
      'within walking distance|步行可達|The branch is within walking distance of the pier.|由碼頭步行就能到這家分行。'
    ],
    10:[
      'bound for|前往（巴士、列車等）|This train is bound for Admiralty.|這班列車前往金鐘。',
      'final stop|終點站|Get off at the final stop.|在終點站下車。',
      'service disruption|服務中斷或受阻|There’s a service disruption on the route today.|這條路線今天服務受阻。',
      'take a detour|繞路|We had to take a detour because the main road was closed.|主路封閉，我們只好繞路。',
      'off-peak hours|非繁忙時段|The route is quieter during off-peak hours.|這條路線在非繁忙時段較少人。',
      'last train|尾班列車|What time does the last train leave?|尾班車幾點開出？'
    ],
    11:[
      'full price|正價|I paid full price for the jacket last week.|我上星期以正價買了那件外套。',
      'a better deal|較划算的選擇|Buying two is a better deal if you need both.|如果兩件都需要，一次買兩件比較划算。',
      'contactless payment|感應式付款|Do you accept contactless payment?|你們接受感應式付款嗎？',
      'refund policy|退款政策|Could you explain the refund policy before I pay?|我付款前，你可以說明退款政策嗎？',
      'store credit|只可在該商戶使用的購物額|They offered store credit instead of a cash refund.|他們提供店內購物額，沒有退現金。',
      'itemised receipt|逐項列明的收據|Could you give me an itemised receipt for my expenses?|可以給我一張逐項列明的收據用來報銷嗎？'
    ],
    12:[
      'overcast|陰天；雲層密布|It’s overcast, but it hasn’t started raining.|天陰，但還未開始下雨。',
      'a brief shower|短暫陣雨|There may be a brief shower around lunchtime.|午飯時間前後可能有一陣短雨。',
      'heatwave|熱浪|The heatwave made it difficult to sleep.|熱浪令人難以入睡。',
      'cool down|天氣變涼；使降溫|It should cool down after sunset.|太陽下山後應該會涼一點。',
      'clear up|天氣轉晴；雨停雲散|If it clears up, we can eat outside.|如果天氣轉晴，我們可以在外面吃飯。',
      'feel muggy|感覺又暖又潮濕、不舒服|It feels muggy even before sunrise.|還未日出，已經覺得悶熱潮濕。'
    ],
    13:[
      'take up a hobby|開始培養一項愛好|I took up a hobby that gets me outdoors.|我開始了一項可以讓我走到戶外的愛好。',
      'get into|逐漸對……有興趣（口語）|I got into photography after borrowing a camera.|我借過相機之後開始對攝影有興趣。',
      'make time for|特意騰出時間做某事|I try to make time for reading at weekends.|我盡量在週末騰時間閱讀。',
      'switch off|暫時放下壓力或工作（口語）|Cooking helps me switch off after work.|下班後做飯能幫我放鬆。',
      'work out|做運動；在健身房鍛鍊|I work out before breakfast twice a week.|我每星期有兩天在早餐前做運動。',
      'give something a go|試試做某事（口語）|I’ve never played squash, but I’d give it a go.|我從未打過壁球，但願意試試。'
    ],
    15:[
      'be tied up|正忙着，暫時無法抽身（口語）|I’m tied up with a client until eleven.|我正忙着接待客戶，十一時前不能抽身。',
      'go over|查看、核對或溫習一遍|I’m going over the figures before the call.|通話前我正在核對數字。',
      'be in the middle of|正在做某事，尚未完成|I’m in the middle of replying to a client.|我正在回覆客戶，還沒回完。',
      'give someone a hand|幫某人一把|I’m giving Lee a hand with the files.|我在幫 Lee 處理檔案。',
      'look into|着手了解或調查|We’re looking into the delay now.|我們正在調查延誤原因。',
      'call you shortly|稍後很快打給你|I’m just finishing the report. I’ll call you shortly.|我快寫完報告了，稍後就打給你。'
    ],
    16:[
      'start the day with|以某項活動開始一天|I started the day with a short team call.|我以一個簡短的團隊通話開始一天。',
      'tick off|完成後從清單上剔除|I ticked off the first two tasks before lunch.|午飯前我已完成清單上頭兩項工作。',
      'leave … unfinished|讓某件事未完成|I left the report unfinished because a client called.|有客戶來電，我沒有完成報告。',
      'the previous day|前一天（相對於過去某天）|On Friday I reviewed the figures we received the previous day.|星期五我核對了星期四收到的數字。',
      'follow the steps|按步驟做|I followed the steps in the guide and saved the file.|我按指引的步驟操作並儲存了檔案。',
      'by the end of the day|在當天結束之前|We opened all the files by the end of the day.|我們當天結束前已打開所有檔案。'
    ],
    17:[
      'set off|出發|We set off early to beat the crowds.|我們提早出發，好避開人潮。',
      'end up|結果變成；最後去了|We missed the ferry and ended up taking the bus.|我們錯過渡輪，最後搭了巴士。',
      'come across|無意中遇到或找到|We came across a quiet café near the pier.|我們無意中在碼頭附近找到一間安靜的咖啡店。',
      'lose track of time|沒留意時間已過了多久|We lost track of time while we were talking.|我們聊天聊到忘了時間。',
      'make it in time|及時趕到|We ran to the stop and made it in time.|我們跑到車站，及時趕上了。',
      'bring back memories|勾起回憶|That walk brought back memories of my first visit.|那次散步勾起我第一次到訪的回憶。'
    ],
    18:[
      'put aside money|存起一筆錢備用|I’m putting aside money for a course next year.|我正在存錢，預備明年讀一個課程。',
      'a back-up plan|備用方案|If the venue is full, we have a back-up plan.|如果場地滿了，我們有備用方案。',
      'set a target|訂立目標|I’ve set a target of three practice calls a week.|我訂了每星期練習三次通話的目標。',
      'in the near future|在不久的將來（較正式）|I hope to take on more responsibility in the near future.|我希望不久後能承擔更多責任。',
      'be due to|按安排將會……|The new team is due to start in September.|新團隊預定九月開始運作。',
      'keep my options open|暫時保留不同選項|I’m looking at two courses, so I’m keeping my options open.|我正在比較兩個課程，暫時會保留兩個選項。'
    ],
    19:[
      'in what sense|在哪方面；具體指甚麼|In what sense is the second option safer?|第二個選項在哪方面較安全？',
      'be more specific|說得更具體|Could you be more specific about the deadline?|你可以把截止時間說得更具體嗎？',
      'give an example|舉個例子|Could you give an example of an acceptable document?|可以舉一個符合要求的文件例子嗎？',
      'get this right|正確理解某事|Let me make sure I’ve got this right. The form goes to Jo?|讓我確認沒有聽錯。表格交給 Jo 嗎？',
      'find out whether|查明是否……|I need to find out whether the office is open tomorrow.|我需要查一下辦公室明天開不開。',
      'what if|如果……會怎樣？|What if the client can’t come in person?|如果客戶不能親身來，怎麼辦？'
    ],
    20:[
      'roughly the same|大致相同|The two fares are roughly the same.|兩種車費大致相同。',
      'slightly cheaper|便宜一點|The bus is slightly cheaper if you change at Central.|如果在中環轉車，巴士會便宜一點。',
      'nowhere near as|遠遠不及……|This route is nowhere near as crowded as the other one.|這條路線遠沒有另一條那麼擠迫。',
      'good value for money|物有所值|A monthly ticket is good value for money if you travel every day.|如果你每天乘車，月票很划算。',
      'weigh the options|權衡各個選項|Let’s weigh the options before we book.|預訂前先比較各個選項吧。',
      'come down to|最終取決於|For me, it comes down to travel time.|對我來說，最後要看路程需時多久。'
    ],
    22:[
      'desk drawer|辦公桌抽屜|You’ll find blank forms in the top desk drawer.|空白表格在辦公桌最上層的抽屜。',
      'have access to|有權使用；能查閱|Do you have access to the shared calendar?|你能查看共用行事曆嗎？',
      'keep … on file|將……存檔備查|Please keep the signed form on file.|請把已簽名的表格存檔。',
      'out of order|設備故障，無法使用|The printer is out of order, so I used the one downstairs.|打印機壞了，所以我用了樓下那部。',
      'raise a support ticket|提交技術支援請求|I raised a support ticket about the login issue.|我就登入問題提交了一個技術支援請求。',
      'room availability|房間是否有空|Check room availability before you send the invite.|發邀請前先查一下有沒有空房。'
    ],
    23:[
      'be in charge of|負責管理一項工作或團隊|Jo is in charge of training new staff.|Jo 負責培訓新同事。',
      'work alongside|與……並肩工作|Analysts work alongside the operations team.|分析員與營運團隊一起工作。',
      'refer a case to|把個案轉交給某人或部門|Please refer unusual cases to the review team.|請把不尋常的個案轉交覆核團隊。',
      'job remit|職責範圍（英式）|Checking payments falls within our job remit.|核對付款屬於我們的職責範圍。',
      'process an application|處理申請|Operations processes each application before review.|營運部在覆核前處理每份申請。',
      'coordinate with|與某人協調|I coordinate with Legal when a contract changes.|合約有變時，我會與法務部協調。'
    ],
    24:[
      'get someone on the line|讓某人加入通話|I’ll see if I can get May on the line.|我看看能否請 May 接通電話。',
      'speak a little louder|說大聲一點|Could you speak a little louder? There’s a lot of noise here.|你可以說大聲一點嗎？我這邊很吵。',
      'hold the line|不要掛斷；在線稍候|Could you hold the line while I check?|我核對一下，請你先在線等候，好嗎？',
      'reach me on|用某電話號碼聯絡我|You can reach me on the number in my email.|你可以打我電郵上的號碼找我。',
      'the line went dead|電話突然斷線|The line went dead before I could give my name.|我還沒說名字，電話就斷了。',
      'pass on a message|轉達口訊|I’ll pass on your message as soon as she’s back.|她一回來，我就會轉達你的口訊。'
    ],
    25:[
      'pencil in|先把時間暫定下來（口語）|Can we pencil in Thursday until the room is confirmed?|會議室確認前，我們可以先暫定星期四嗎？',
      'work around|繞開限制來安排|We can work around your morning appointments.|我們可以避開你早上的預約來安排。',
      'bring forward|把時間提前（英式）|Could we bring the call forward to ten?|我們可以把通話提前到十點嗎？',
      'a scheduling conflict|時間安排撞期|I’ve got a scheduling conflict on Monday afternoon.|我星期一下午的安排撞期了。',
      'confirm the venue|確認會面地點|I’ll confirm the venue once it has been booked.|預訂完成後，我會確認會面地點。',
      'check your availability|核對你有空的時間|Could you check your availability for next Friday?|可以查看你下星期五甚麼時間有空嗎？'
    ],
    26:[
      'would it be possible to|可否……（較委婉）|Would it be possible to send just the signed page?|可否只把已簽名的那一頁寄過來？',
      'at a time that suits you|在方便你的時間|We can call back at a time that suits you.|我們可以在你方便時回電。',
      'spare a few minutes|撥出幾分鐘|Could you spare a few minutes to check the totals?|可以撥幾分鐘核對總數嗎？',
      'send over|把資料寄過來（口語）|Could you send over the revised file before lunch?|你可以午飯前把修訂檔寄過來嗎？',
      'the file won’t open|檔案無法打開|The file won’t open on my phone. Could you send a PDF?|這個檔案在我手機上打不開。可以寄 PDF 嗎？',
      'much appreciated|很感激（簡潔，電郵常見）|Any help with this would be much appreciated.|十分感謝你能幫忙處理這件事。'
    ],
    27:[
      'double from … to …|由某數值增加到兩倍|The total doubled from 50 to 100.|總數由 50 增至 100，變成原來的兩倍。',
      'round to|四捨五入到某位或某數|Round the rate to two decimal places.|把利率四捨五入到小數點後兩位。',
      'on a per-client basis|按每位客戶計算|The cost fell on a per-client basis.|按每位客戶計算的成本下降了。',
      'the starting value|計算的起始值|Divide the difference by the starting value to find the percentage change.|把差額除以起始值，得出變動比例。',
      'just over|略多於|Just over half of the clients replied.|略多於一半的客戶回覆了。',
      'a change of 50 basis points|50 個基點的變動|A move from 4 to 4.5 per cent is a change of 50 basis points.|從 4% 到 4.5% 是 50 個基點的變動。'
    ],
    29:[
      'a transferable skill|可應用於其他職位的技能|Explaining complex fees clearly is a transferable skill.|能清楚解釋複雜費用，是可應用於其他職位的技能。',
      'a good fit for|很適合某職位或團隊|My operations experience makes me a good fit for this role.|我的營運經驗讓我很適合這個職位。',
      'bring experience in|帶來在某領域的經驗|I bring experience in handling payment enquiries.|我帶來處理付款查詢的經驗。',
      'build on|在已有的基礎上發展|I’d like to build on what I’ve learnt in operations.|我希望在營運工作所學的基礎上再發展。',
      'a career path into|進入某領域的職業路徑|This role offers a career path into client advisory work.|這個職位提供進入客戶諮詢工作的職業路徑。',
      'be drawn to|被某個特點吸引|I’m drawn to this role because it combines data and client contact.|這個職位把數據和客戶接觸結合起來，因此吸引我。'
    ],
    31:[
      'take on responsibility|承擔職責|I took on responsibility for the monthly checks last May.|去年五月起，我負責每月核對工作。',
      'make a measurable difference|帶來可以量度的改善|The checklist made a measurable difference to the time spent on reviews.|清單令覆核時間出現可量度的改善。',
      'first-hand experience|親身經驗|I gained first-hand experience of a branch opening.|我親身參與過分行開業。',
      'carry out a review|進行覆核|I carried out a review of failed payments.|我覆核了未成功的付款。',
      'move into|轉入另一職位或領域|After two years on the service desk, I moved into operations.|在服務台工作兩年後，我轉到營運部。',
      'be accountable for|要對結果負責|I was accountable for the accuracy of the final report.|我要對最終報告的準確性負責。'
    ],
    32:[
      'for your records|供你存檔|I’ve attached the signed agreement for your records.|隨信附上已簽署的協議，供你存檔。',
      'as discussed|如雙方討論過的|As discussed, Finance will send the figures on Thursday.|按已討論的安排，財務部會於星期四發送數字。',
      'please acknowledge receipt|請確認收到（正式）|Please acknowledge receipt of the revised figures.|請確認已收到修訂後的數字。',
      'send a brief update|發送簡短進度|Could you send a brief update by noon, even if the review is still open?|即使覆核尚未完成，你也可以在中午前發個簡短更新嗎？',
      'copy someone in|電郵抄送某人|Could you copy me in when you send the final version?|你發出終稿時可以抄送我嗎？',
      'address an email to|以某人作為收件人|Please address the email to the case owner.|請將電郵寄給該個案負責人。'
    ],
    33:[
      'set the scene|先提供必要背景|I’ll set the scene before we look at the two proposals.|看兩項提議之前，我先交代必要背景。',
      'set a time limit|訂定時間上限|Let’s set a time limit of ten minutes for this item.|這項議程我們限時十分鐘吧。',
      'stick to the agenda|按議程進行|We need to stick to the agenda if we want to finish by noon.|如果要中午前結束，就要按議程走。',
      'take something off the agenda|將議題從議程移除|We took the pricing question off the agenda until the figures were ready.|數字未準備好，我們暫把定價問題從議程移除。',
      'chair the meeting|主持會議|May will chair the meeting while Jo takes notes.|May 主持會議，Jo 做筆記。',
      'open the floor|開放給與會者發言|I’ll open the floor to questions after the update.|更新完畢後，我會開放大家提問。'
    ],
    34:[
      'a defensible view|有理據支持的看法|It’s a defensible view if we limit it to the branches in the trial.|如果只針對參與試行的分行，這個看法有理據支持。',
      'make the case for|提出支持某事的理由|Can you make the case for keeping a staffed route?|你能說說為甚麼要保留有人值班的渠道嗎？',
      'a matter of judgement|需要判斷的事|Whether to wait another week is a matter of judgement.|是否再等一星期需要作判斷。',
      'give due weight to|妥善考量某因素的重要性|We should give due weight to feedback from the busiest branches.|我們應充分考量最繁忙分行的回饋。',
      'look at both sides|考慮兩方面的理由|Before deciding, we should look at both sides.|作決定前，兩方面的理由都要考慮。',
      'be open to revising|願意在新資料下修正|I’m open to revising my view if the waiting times improve.|如果等候時間改善，我願意修正看法。'
    ],
    36:[
      'agree in principle|原則上同意，細節待定|I agree in principle, but we still need a cost limit.|我原則上同意，但我們還要定出成本上限。',
      'take issue with|對某點有異議（較正式）|I take issue with the assumption that every branch has the same workload.|我對每家分行工作量相同的假設有異議。',
      'find common ground|找出共同立場|We found common ground on the reporting deadline.|我們在報告限期上找到了共同立場。',
      'see the merits of|看見某方案的可取之處|I can see the merits of both approaches.|我看得出兩種做法各自的好處。',
      'have reservations about|對某事有所保留|I have reservations about extending a trial with no quality checks.|我對延長一項沒有品質檢查的試行有所保留。',
      'an acceptable compromise|可以接受的折衷|Two deadlines might be an acceptable compromise.|設兩個時限可能是可接受的折衷。'
    ],
    37:[
      'be under an obligation to|有義務做某事（正式）|Under the agreement, we are under an obligation to keep the records secure.|按協議，我們有義務安全保管紀錄。',
      'be exempt from|獲豁免於某項要求|Certain applicants are exempt from the usual fee under this policy.|按這項政策，部分申請人獲豁免繳交一般費用。',
      'meet the requirements|符合要求|The application did not meet the requirements in the checklist.|申請沒有符合清單上的要求。',
      'be at your discretion|由你酌情決定|Whether to hold a second meeting is at your discretion.|是否開第二次會議由你酌情決定。',
      'take reasonable steps|採取合理措施|Take reasonable steps to check the source before sharing a figure.|分享數字前應採取合理措施核對來源。',
      'an internal guideline|機構內部指引|An internal guideline suggests a second review for complex cases.|內部指引建議複雜個案做第二次覆核。'
    ],
    38:[
      'a plausible explanation|說得通的解釋，仍待驗證|A timing difference is a plausible explanation for the gap.|時間差是解釋差距的一個合理可能。',
      'be far from certain|仍遠未能確定|A September launch is far from certain.|九月推出仍遠未能確定。',
      'there is some indication that|有些跡象顯示……|There is some indication that waiting times have improved.|部分跡象顯示等候時間有所改善。',
      'a reasonable assumption|合乎情理的假設|It’s a reasonable assumption for planning, but we should test it.|這是合理的規劃假設，但仍要驗證。',
      'remain inconclusive|尚無定論|The comparison remains inconclusive because the sample is small.|由於樣本太小，比較尚無定論。',
      'be contingent on|取決於某條件（正式）|The launch date is contingent on testing being completed.|推出日期取決於測試能否完成。'
    ],
    39:[
      'gather pace|速度加快|The recovery gathered pace in the final quarter.|復甦在最後一季加快。',
      'lose momentum|失去動力；升勢或進展放慢|Sales growth lost momentum after April.|四月後銷售增長放慢了。',
      'bottom out|跌至低位後止跌|The series bottomed out in June before starting to recover.|數據在六月觸底，之後開始回升。',
      'a sustained rise|持續一段時間的升幅|One strong month does not establish a sustained rise.|一個月表現強勁，不能證明升勢持續。',
      'a temporary setback|短暫挫折或回落|The team saw April as a temporary setback.|團隊認為四月的回落只是暫時的。',
      'follow an upward trend|呈上升趨勢|Ridership followed an upward trend despite two weak months.|即使有兩個月偏弱，乘客量仍整體向上。'
    ],
    40:[
      'make a withdrawal|提款|Can I make a withdrawal without paying a charge?|我提款需要付費嗎？',
      'the balance stands at|結餘目前為……|The balance stands at just under HK$5,000.|目前戶口結餘接近五千港元。',
      'an outstanding balance|尚未支付或仍未清還的結餘|Please check the outstanding balance before you close the account.|結束戶口前請核對尚未清還的款項。',
      'set up a standing order|設定定額定期轉帳指示|I set up a standing order to pay rent each month.|我設定了每月繳租的定期轉帳指示。',
      'take out a loan|向金融機構借款|Before taking out a loan, compare the total cost of borrowing.|貸款前先比較整體借款成本。',
      'a charge for early repayment|提前還款費用|Check whether there is a charge for early repayment.|先查有沒有提前還款費用。'
    ],
    41:[
      'a broadly based rally|由多個行業或個股帶動的升勢|A broadly based rally lifted most sectors.|多個行業同步上升，整體市場被推高。',
      'trade on the secondary market|在二手市場交易|Once issued, some bonds trade on the secondary market.|發行後，部分債券在二手市場交易。',
      'a fixed coupon|以固定利率計算的票息|The bond pays a fixed coupon under its terms.|該債券按條款支付定息票息。',
      'creditworthiness|履行還債義務的能力與信用|We checked the issuer’s creditworthiness before considering the bond.|考慮這隻債券前，我們先核查發行人的信用及還款能力。',
      'a sharp reversal|走勢突然逆轉|The index rose in the morning but saw a sharp reversal after lunch.|指數早上上升，但午飯後急速逆轉。',
      'an unrealised gain|尚未透過出售實現的收益|The price rise created an unrealised gain while the shares were still held.|股票仍然持有，價格上升帶來未實現收益。'
    ],
    43:[
      'put someone at ease|讓某人放鬆，不再拘謹|A clear explanation of the process can put a new client at ease.|清楚講解流程，可以讓新客戶安心。',
      'build rapport with|與對方建立融洽關係|You build rapport with clients by listening and following through.|聆聽並兌現承諾，有助與客戶建立融洽關係。',
      'establish what matters most|弄清楚對方最重視甚麼|Before discussing products, establish what matters most to the client.|討論產品前，先弄清楚客戶最重視甚麼。',
      'check the client’s understanding|核對客戶是否理解|To check the client’s understanding, ask them to describe the main risk in their own words.|要確認客戶是否理解，可請對方用自己的話說出主要風險。',
      'take the time to|特意花時間做某事|Thank you for taking the time to explain your situation.|感謝你花時間說明自己的情況。',
      'discuss in confidence|私下保密討論|We can discuss your financial circumstances in confidence.|我們可以私下討論你的財務狀況。'
    ],
    44:[
      'the main selling point|主要賣點|The main selling point is quick access to the funds.|主要賣點是能快速提取資金。',
      'an illustrative figure|用作示例的數字|The 5 per cent is an illustrative figure based on those assumptions.|這個 5% 是根據這些假設計算的示例數字。',
      'carry a risk of|存在某種風險|Selling early carries a risk of losing part of your initial investment.|提前出售有機會損失部分初始投資。',
      'incur a charge|因某操作而產生／須付費用|You may incur a charge if you withdraw early.|提早提款可能要付費。',
      'read the fine print|閱讀容易略過的詳細條款|Read the fine print before relying on the advertised rate.|把宣傳的利率納入考慮前，要先看詳細條款。',
      'be eligible for|符合領取或參加的資格|New customers may be eligible for a fee waiver if they meet the conditions.|新客戶如符合條件，可能獲豁免收費。'
    ],
    45:[
      'acknowledge the inconvenience|承認事情對對方造成不便|We acknowledge the inconvenience caused by the delay.|我們了解延誤為你帶來不便。',
      'log a complaint|把投訴登記入記錄|I’ve logged the complaint and will send you the reference.|我已登記你的投訴，會把參考編號發給你。',
      'look into the matter|調查這件事（較正式）|Our team will look into the matter and update you by noon.|我們團隊會調查這件事，並於中午前更新進度。',
      'a duplicate charge|重複扣款|The statement appears to show a duplicate charge.|月結單似乎顯示一筆重複扣款。',
      'make a goodwill gesture|作出善意補償或安排|We offered to waive the service fee as a goodwill gesture.|我們提議免除服務費，以表示善意。',
      'keep someone informed|讓對方持續知悉情況|I’ll keep you informed even if the investigation takes longer.|即使調查需時較長，我仍會隨時通知你進度。'
    ],
    46:[
      'put forward a proposal|提出建議|The supplier put forward a proposal for phased delivery.|供應商提出分階段交付的建議。',
      'a firm commitment|明確承諾|We will need a firm commitment before reserving the venue.|預留場地前，我們需要明確承諾。',
      'room for manoeuvre|可作調整的空間（英式）|There is some room for manoeuvre on the delivery date.|交付日期還有一些調整空間。',
      'on the condition that|以……為條件|We can reduce the fee on the condition that the scope stays the same.|如果範圍維持不變，我們可以調低費用。',
      'settle on a figure|商定一個數值|We settled on a figure that both sides could accept.|我們商定了一個雙方都能接受的數字。',
      'reach an agreement in principle|達成原則協議|We reached an agreement in principle, subject to written approval.|我們已達成原則協議，仍須書面批准。'
    ],
    47:[
      'meet a deadline|在限期前完成|We can still meet the deadline if the figures arrive today.|如果今天收到數字，我們仍可趕上限期。',
      'run behind schedule|進度比計劃落後|The second stage is running behind schedule.|第二個階段的進度比計劃落後。',
      'allow extra time for|為某事預留額外時間|We allowed extra time for the final checks.|我們為最後核對預留了額外時間。',
      'a revised deadline|修訂後的截止日期|Please agree a revised deadline before informing the client.|通知客戶前，請先商定新的截止日期。',
      'depend on a third party|取決於第三方|The timing depends on a third party sending a certificate.|時間取決於第三方能否寄出證明。',
      'fall through the cracks|因分工或流程疏漏而沒人處理|Two requests fell through the cracks when the handover changed.|交接變更時有兩個請求漏了處理。'
    ],
    48:[
      'split the workload|分擔工作量|Let’s split the workload by case type.|我們按個案種類分工吧。',
      'pool our expertise|匯集各自的專長|The two teams pooled their expertise to check the unusual cases.|兩個團隊匯集各自專長來核對不尋常的個案。',
      'hand over an open case|交接未完成的個案|I’ll hand over an open case when Jo starts her shift.|Jo 開始值班時，我會交接一宗未完成個案。',
      'give constructive feedback|給可幫助改進的回饋|She gave constructive feedback with an example we could act on.|她給了具體、可採取行動的改進意見。',
      'pull your weight|盡自己應盡的一份力（口語）|Everyone pulled their weight during the busy week.|忙碌的一星期裏，每個人都盡了一份力。',
      'a clear point of contact|已明確指定的聯絡人|Each branch needs a clear point of contact for urgent queries.|每家分行都需要為緊急查詢指定聯絡人。'
    ],
    50:[
      'lead with the conclusion|開頭先講結論|Lead with the conclusion so the team knows what you recommend.|開頭先講結論，讓團隊知道你的建議。',
      'get the audience’s attention|吸引聽眾注意|I opened with a short question to get the audience’s attention.|我用一個簡短問題開場，吸引聽眾注意。',
      'give a brief overview of|簡短概述|I’ll give a brief overview of how the pilot worked.|我會簡短介紹這次試行是怎樣運作的。',
      'outline the main findings|概述主要發現|Let me outline the main findings before showing the chart.|看圖之前，讓我先概述主要發現。',
      'set out the scope|說明範圍|We need to set out the scope before presenting the results.|呈報結果前要先說明涵蓋範圍。',
      'signpost the next section|明示接著談甚麼|I’ll signpost the next section by saying what we will compare.|我會先說明接下來比較甚麼，提示進入下一部分。'
    ],
    51:[
      'on a like-for-like basis|在相同或可比較口徑下|Sales rose on a like-for-like basis after excluding the new outlets.|排除新開店後，銷售按可比較口徑上升。',
      'allow for seasonality|把季節性因素納入比較|Allow for seasonality before comparing December with January.|比較十二月和一月之前，請先考慮季節性。',
      'break down by|按某分類拆分|Break down the totals by branch and by type of request.|把總數按分行和請求類別拆分。',
      'a gap of six percentage points|相差六個百分點|The rates were 48 and 54 per cent, a gap of six percentage points.|兩個比率是 48% 和 54%，相差六個百分點。',
      'distort the average|令平均值失真或失去代表性|One very long case distorted the average waiting time.|一個用時特別長的個案令平均等候時間失去代表性。',
      'a consistent denominator|定義一致的分母|Use a consistent denominator, such as all applicants, when comparing completion rates.|比較完成率時，要用定義一致的分母，例如所有申請人。'
    ],
    52:[
      'answer the question directly|直接回答問題|I’ll answer the question directly: the two periods are different.|我直接回答：兩組數字的涵蓋期間不同。',
      'there is a caveat|有一項需要說明的限制|There is a caveat: we haven’t checked the branch records yet.|有一項限制：我們尚未核對分行紀錄。',
      'check against the source|與來源資料核對|I’ll check the figure against the source before confirming it.|我會先跟來源資料核對，再確認數字。',
      'come back to someone on|查清後再就某事回覆對方|I’ll come back to you on the fee before Friday.|我會在星期五前再回覆你費用的問題。',
      'be beyond my remit|超出我的職責範圍（英式）|Approving a new rate is beyond my remit.|批准新利率不屬於我的職權。',
      'address the underlying concern|回應問題背後真正的顧慮|We need to address the underlying concern about delays.|我們要回應對方真正擔心的延誤問題。'
    ],
    53:[
      'strike up a conversation|主動開啟閒談|I struck up a conversation with someone waiting for the panel.|我與一位正在等候座談會的人開始聊天。',
      'exchange contact details|互換聯絡資料|Would you like to exchange contact details?|你想交換聯絡資料嗎？',
      'make a connection|與某人建立聯繫|I made a connection with an analyst who works on the same sector.|我認識了一位研究相同行業的分析員。',
      'follow up after an event|活動後聯絡|I followed up after the event and mentioned the talk we discussed.|活動後我聯絡對方，提到我們談過的演講。',
      'introduce someone to|把某人介紹給另一人|I can introduce you to our research lead next week.|下星期我可以把你介紹給我們的研究主管。',
      'have you come across …?|你以前接觸過……嗎？|Have you come across any useful training for new analysts?|你接觸過適合新分析員的實用培訓嗎？'
    ],
    54:[
      'read between the lines|察覺字面未明說的意思|I didn’t want to read between the lines, so I asked what deadline she meant.|我不想靠猜，所以問她指哪個期限。',
      'make the request explicit|明確說出要求|Could you make the request explicit so the next shift knows what to do?|可以把要求寫清楚，讓下一更知道該做甚麼嗎？',
      'a direct but courteous tone|直接而有禮的語氣|A direct but courteous tone works well when following up on a delay.|跟進延誤時，直接而有禮的語氣很適合。',
      'give feedback in private|私下給回饋|If the issue is sensitive, give feedback in private.|如果問題敏感，就私下給回饋。',
      'avoid making assumptions|避免自行假定|To avoid making assumptions, ask which version they need.|為免自行假定，先問對方要哪個版本。',
      'a shared understanding|各方共同理解的意思|We read the action list aloud to check for a shared understanding.|我們朗讀待辦清單，確保大家理解一致。'
    ],
    55:[
      'verify someone’s identity|核實某人的身分|We must verify the applicant’s identity before moving to the next step.|進入下一步前，我們須核實申請人身分。',
      'a supporting document|佐證文件|The reviewer asked for one supporting document to confirm the address.|覆核員要求一份文件核實地址。',
      'an inconsistency in the records|檔案記載不一致之處|We found an inconsistency in the records and asked for clarification.|我們發現檔案不一致，因此請對方說明。',
      'refer for further review|轉交作進一步覆核|The case was referred for further review after the check.|核對後，該個案被轉交作進一步覆核。',
      'document the rationale|把作決定的理由記錄下來|Document the rationale so another reviewer can follow the decision.|把理由記錄下來，讓另一位覆核員看懂決定。',
      'handle information securely|安全處理資料|Use the approved channel to handle information securely.|請用獲批准的渠道安全處理資料。'
    ],
    57:[
      'demonstrate initiative|展現主動性|I demonstrated initiative by building a checklist the team could reuse.|我主動製作了團隊可重複使用的清單。',
      'deal with uncertainty|處理不確定情況|The project taught me how to deal with uncertainty without losing focus.|這個項目教我在不確定情況下如何保持專注。',
      'a concrete example|具體事例|A concrete example is the time I found a difference in the reporting dates.|一個具體例子是我發現報告日期不一致的那一次。',
      'take the lead on|主導某項工作|I took the lead on rewriting the process notes.|我主導改寫流程說明。',
      'verify the outcome|驗證結果|I verified the outcome against the case log.|我對照個案記錄驗證結果。',
      'an area for development|可加強的能力（面試措辭）|Speaking more concisely is an area for development for me.|如何說得更簡潔，是我還要加強的地方。'
    ],
    58:[
      'own up to|坦承自己犯的錯（口語）|I owned up to sending the old draft and fixed it immediately.|我承認是我寄了舊稿，並立即改正。',
      'put things right|把出錯的事情糾正|I sent a corrected version to put things right.|我發出修正版以糾正錯誤。',
      'prevent it from happening again|防止再次發生|I added a date check to prevent it from happening again.|我新增了日期核對，防止再次發生。',
      'a lapse in judgement|一時判斷失誤|Sending the file without a second check was a lapse in judgement.|沒有第二次核對就寄出檔案，是一時判斷失誤。',
      'deal with competing priorities|處理互相衝突的工作優先次序|I dealt with competing priorities by agreeing which task could wait.|我先協商哪項工作可以延後，來處理優先次序衝突。',
      'act on feedback|依照回饋作改變|I acted on feedback by shortening the weekly update.|我依照回饋縮短了每週進度匯報。'
    ],
    59:[
      'day-to-day responsibilities|日常工作職責|What are the main day-to-day responsibilities in this role?|這個職位主要有哪些日常職責？',
      'the first few months|入職後首幾個月|What would you expect me to achieve in the first few months?|入職後首幾個月，你期望我做到甚麼？',
      'a learning curve|熟悉新工作所需的學習過程|How steep is the learning curve for someone moving from operations?|對從營運部轉入的人來說，上手有多難？',
      'assess progress against|按某項標準評估進度|Which targets would you assess my progress against?|你會按哪些目標評估我的進度？',
      'opportunities to shadow|跟隨資深同事觀摩的機會|Are there opportunities to shadow experienced advisers?|有機會跟資深顧問觀摩學習嗎？',
      'what the next stage involves|下一輪會包含甚麼|Could you tell me what the next stage involves?|可以告訴我下一輪有甚麼流程嗎？'
    ],
    61:[
      'preserve access to cash|保留動用現金的能力|An emergency reserve can preserve access to cash when plans change.|計劃有變時，應急儲備有助保持現金可用。',
      'capacity for loss|可負擔的虧損程度|Her capacity for loss was limited by the fees due next year.|由於明年要繳費，她能負擔的虧損有限。',
      'willingness to take risk|承受風險的意願|A high willingness to take risk does not tell us how much loss the client can afford.|願意承受高風險，並不能說明客戶可負擔多少虧損。',
      'draw on savings|動用儲蓄|They may need to draw on savings while one parent is on leave.|一位家長休假期間，他們可能要動用儲蓄。',
      'maintain a cash buffer|保留一筆現金作緩衝|The charity maintains a cash buffer for months when donations are low.|這間慈善機構留一筆現金，以應付捐款較少的月份。',
      'meet an income shortfall|填補收入缺口|They used part of their savings to meet a temporary income shortfall.|他們動用部分儲蓄填補暫時的收入缺口。'
    ],
    62:[
      'an insurance excess|索償時須自己支付的金額|The policy has a HK$500 excess on each eligible claim.|這份保單每宗合資格索償有 500 港元自付額。',
      'make a claim|提出索償|You can make a claim online and upload the receipt.|你可以在網上索償並上傳收據。',
      'limit of indemnity|保險合約下的賠償限額|Check the limit of indemnity before comparing premiums.|比較保費前，先核對賠償限額。',
      'a lapse in cover|保障中斷的一段期間|She checked the start date to avoid a lapse in cover.|她查清生效日，避免保障中斷。',
      'be covered under|受某保單或某項條款保障|The repair may be covered under the policy if it meets the conditions.|維修如符合條件，可能受保單保障。',
      'pay out on a claim|就索償支付賠償|The insurer paid out on the claim after reviewing the documents.|保險公司覆核文件後，就該索償支付了賠償。'
    ],
    64:[
      'a partial fill|一張訂單只成交一部分|We had a partial fill: 500 of the 1,000 shares traded.|訂單只部分成交：一千股中成交了五百股。',
      'leave the order open|讓訂單維持有效|Leave the order open while we confirm the remaining quantity.|我們核對餘下數量時，請讓訂單維持有效。',
      'an execution price|實際成交價|The execution price differed from the quote on the screen.|實際成交價與螢幕上的報價不同。',
      'a settlement instruction|交收指示|We checked the settlement instruction against the trade record.|我們對照成交紀錄核對交收指示。',
      'available at the quoted price|可按報價取得|Only 500 shares were available at the quoted price.|報價上只有五百股可以成交。',
      'be filled in full|整張訂單全部成交|The order was not filled in full before the close.|到收市時，訂單仍未全部成交。'
    ],
    65:[
      'a comparable reporting period|可比較的報告期間|Use a comparable reporting period before ranking the funds.|給基金排序前，先用可比較的報告期間。',
      'net return after fees|扣費後的淨回報|The factsheet reports the net return after fees for this share class.|基金概覽列出這類股份扣費後的淨回報。',
      'a currency-hedged share class|有貨幣對沖的基金股份類別|A currency-hedged share class aims to reduce the effect of exchange-rate movements.|有貨幣對沖的股份類別旨在減少匯率波動的影響。',
      'a benchmark-relative return|相對於基準的回報|The report explains the fund’s benchmark-relative return for the quarter.|報告解釋基金當季相對於基準的回報。',
      'a concentrated holding|集中的持倉|A concentrated holding can make the portfolio more sensitive to one company.|集中的持倉可讓組合更易受一家公司影響。',
      'price movement over a period|某段期間的價格變動|A price movement over a period is only one part of total return.|一段期間的價格變動只是總回報的一部分。'
    ],
    66:[
      'file a listing application|提交上市申請|The company filed a listing application in May.|這家公司在五月提交上市申請。',
      'a provisional timetable|暫定時間表|The team circulated a provisional timetable for internal review.|團隊發出暫定時間表，供內部覆核。',
      'address outstanding queries|處理尚未解決的查詢|The advisers are addressing outstanding queries about the financial statements.|顧問正在處理關於財務報表的未決問題。',
      'a material uncertainty|可能影響判斷的重大不確定性|The financing arrangement remains a material uncertainty.|融資安排仍是重大不確定因素。',
      'proceeds from the offering|發售所籌得的資金|The prospectus explains how the proceeds from the offering may be used.|招股書解釋發售所得資金的可能用途。',
      'a transaction is on hold|交易暫停推進|The transaction is on hold until both parties agree on the terms.|雙方就條款達成協議前，交易暫停推進。'
    ],
    67:[
      'an inventory build-up|存貨累積|An inventory build-up may tie up cash even if sales are rising.|即使銷售增加，存貨累積仍可能佔用現金。',
      'collect trade receivables|收回應收貨款|The business took longer to collect trade receivables this quarter.|企業今季需要較長時間收回應收貨款。',
      'a non-recurring item|非經常性項目|A non-recurring item made last year’s profit unusually high.|一項非經常性收益令去年的利潤異常高。',
      'underlying performance|排除特殊因素後的基本表現|Compare continuing operations to see whether underlying performance improved.|比較持續營運的業務，看基本表現有否改善。',
      'accrued expenses|已發生但未支付的開支|Higher accrued expenses can affect the link between profit and cash flow.|應計開支增加可影響利潤與現金流之間的關係。',
      'tie up working capital|佔用營運資金|Holding more spare parts can tie up working capital.|持有更多備件可能佔用營運資金。'
    ],
    68:[
      'residual risk|採取控制後仍存在的風險|A second check reduces errors, but some residual risk remains.|第二次核對可減少錯誤，但仍有剩餘風險。',
      'a single point of failure|一出問題便可令整個系統失靈的環節|The hospital’s online booking system depended on one server, a single point of failure.|醫院的網上預約系統依賴一部伺服器，一旦它失靈，整個系統就會停頓。',
      'an early-warning threshold|達到便觸發預警的門檻|The team set an early-warning threshold of ten unresolved cases.|團隊定下十宗未解決個案的預警門檻。',
      'reduce the likelihood of|降低某事發生的可能性|Independent review can reduce the likelihood of errors going unnoticed.|獨立覆核可以降低錯誤未被發現的可能性。',
      'limit the impact of|限制某事的影響|A backup route can limit the impact of a service failure.|後備渠道可減輕服務中斷的影響。',
      'trigger an escalation|觸發上報處理|Two failed checks in succession will trigger an escalation in this exercise.|在這個練習中，連續兩次不通過核對便要上報。'
    ],
    69:[
      'pass on a rate change|把利率變動傳遞給客戶|Lenders may pass on a rate change at different speeds.|不同貸款人把利率變動傳給客戶的速度可以不同。',
      'a knock-on effect|一項變化帶來的間接連鎖影響|Higher commuting costs had a knock-on effect on spending near stations.|通勤成本上升間接影響車站附近的消費。',
      'dampen demand|抑制或減弱需求|Higher fares may dampen demand during off-peak hours.|車費上調可能減弱非繁忙時段的需求。',
      'with a time lag|隔一段時間才反映|Changes in funding costs may reach borrowers with a time lag.|資金成本變動可能隔一段時間才傳到借款人。',
      'an offsetting factor|抵消部分影響的因素|Lower energy costs were an offsetting factor when rent rose.|能源成本下降抵消了部分租金上漲的影響。',
      'put upward pressure on|對某事物造成上升壓力|A shortage of available homes can put upward pressure on rents.|可租住的房屋不足可令租金面對上升壓力。'
    ],
    71:[
      'a barrier to access|妨礙使用或取得的障礙|An app-only booking system can be a barrier to access for some patients.|只可用應用程式預約，可能妨礙部分病人使用服務。',
      'an assisted route|有工作人員協助的辦理渠道|We kept an assisted route open during the trial.|試行期間我們保留有人協助的渠道。',
      'drop out of the process|在完成之前退出流程|Some applicants dropped out of the process at the identity check.|部分申請人在身分核對時退出了流程。',
      'an adoption rate|採用新服務或做法的比率|The adoption rate was higher among staff who received training.|接受過培訓的員工採用率較高。',
      'a false positive|把正常情況誤判為有問題的結果|The system raised a false positive for an ordinary transfer.|系統誤把一筆普通轉帳標記成有問題。',
      'make a service more accessible|讓更多需要的人能使用服務|Offering telephone support can make the service more accessible.|提供電話支援能讓更多人使用這項服務。'
    ],
    72:[
      'price in news|在消息正式發生或公布前已把預期反映在價格|Some investors thought the market had already priced in the news.|部分投資者認為市場價格早已反映對消息的預期。',
      'a short-lived rally|維持時間很短的升勢|A short-lived rally faded before the end of the session.|短暫升勢在交易時段結束前已消退。',
      'weigh on sentiment|對市場情緒造成負面影響|Uncertainty over costs continued to weigh on sentiment.|成本的不明朗繼續拖累市場情緒。',
      'point to a possible cause|指向某個可能原因|The timing points to a possible cause, but we need more data.|時間上的吻合指向一個可能原因，但仍需要更多數據。',
      'a shift in expectations|對未來的預期發生變化|The data prompted a shift in expectations about transport demand.|數據令市場修正對交通需求的預期。',
      'take a cautious view of|對某事持審慎看法|We take a cautious view of the recovery until orders improve.|訂單改善前，我們對復甦持審慎看法。'
    ],
    73:[
      'a point of agreement|意見達成一致的一點|The timetable was the only point of agreement.|時間表是唯一達成共識的一點。',
      'remain to be agreed|仍須達成一致|The budget and delivery dates remain to be agreed.|預算和交付日期仍待商定。',
      'reflect that in the notes|在紀錄中如實反映某點|Thanks for the correction. I’ll reflect that in the notes.|謝謝你更正，我會把更正反映在紀錄中。',
      'restate in plain English|用清楚易懂的英文重新表達|Let me restate the condition in plain English.|讓我用簡單清楚的英文重述這個條件。',
      'leave an issue open|保留問題，暫不作決定|Let’s leave the fee question open until we receive the schedule.|收到收費表前，先保留費用問題。',
      'check we mean the same thing|確認雙方指的是同一回事|Before using the word safe, let’s check we mean the same thing.|用「安全」一詞前，我們先確認雙方的意思一致。'
    ],
    74:[
      'establish a need|先確認實際需要|Establish a need before discussing a paid add-on.|討論付費附加服務前，先確認對方有需要。',
      'an optional add-on|可自由選擇的附加項目|The extra service is an optional add-on with a separate fee.|額外服務可自由選擇，並有獨立收費。',
      'decline without pressure|在沒有壓力的情況下拒絕|Customers should be able to decline without pressure.|客戶應能在不受壓力的情況下拒絕。',
      'an ongoing commitment|持續要付出時間或金錢的承諾|Explain the ongoing commitment before the client signs up.|客戶登記前，說清楚要持續承擔甚麼責任。',
      'serve a specific purpose|符合一個具體用途|The add-on serves a specific purpose for teams with many accounts.|附加服務對要管理很多戶口的團隊有具體作用。',
      'keep the existing arrangement|保留現行安排|You can keep the existing arrangement after we compare the fee and benefits.|比較費用與好處後，你仍可保留現行安排。'
    ],
    75:[
      'a break in the audio|音訊短暫中斷|There was a break in the audio just before you said the total.|你說出總額前，音訊斷了一下。',
      'read back the figure|把數字原樣覆述作核對|I’ll read back the figure to make sure I heard it correctly.|我把數字覆述一遍，確認沒有聽錯。',
      'clarify the comparison period|釐清比較所用的期間|Could you clarify the comparison period before we circulate the number?|發佈數字前，可以釐清比較所用的期間嗎？',
      'an agreed action|各方已同意要做的事|Let’s confirm each agreed action before we end the call.|結束通話前，逐一確認大家已同意的待辦。',
      'cut in briefly|短暫插話|May I cut in briefly to correct the date?|我可以插一句，更正一下日期嗎？',
      'lose your train of thought|一時忘了自己剛才說到哪裏|I lost my train of thought when the call dropped.|通話斷線時，我一時忘了自己說到哪裏。'
    ],
    76:[
      'request a decision on|請對方就某事作決定|I’m requesting a decision on whether to extend the pilot.|我請你決定是否延長試行。',
      'two pieces of evidence|兩項證據（evidence 本身不可數）|Two pieces of evidence support a limited extension.|兩項證據支持有限度延長。',
      'the main trade-off|最主要的取捨|The main trade-off is speed versus the risk of more review errors.|主要取捨在速度和覆核錯誤增加的風險之間。',
      'seek approval to proceed|尋求批准繼續推進|We’ll seek approval to proceed after checking the costs.|核對成本後，我們會尋求批准推進。',
      'what is at stake|成敗會影響到甚麼|Open with what is at stake for the client if we miss the deadline.|開頭就說清如果過了限期，客戶會受到甚麼影響。',
      'a time-sensitive decision|對時機敏感、需要及時作出的決定|The team had to make a time-sensitive decision before the release.|團隊須在發佈前及時作出決定。'
    ],
    78:[
      'concede a point|承認對方論點其中一部分成立|I concede that a full launch would simplify scheduling.|我承認全面推出會讓排班變簡單。',
      'a credible alternative|值得認真考慮的替代方案|A limited expansion is a credible alternative to a full launch.|有限度擴展是全面推出以外一個值得考慮的方案。',
      'acknowledge a limitation|承認資料或方案的限制|Acknowledge a limitation before proposing a wider rollout.|在建議擴大推行前，先承認其中一項限制。',
      'address a counterargument|正面回應反方論點|The speaker addressed the counterargument about cost with figures from the trial.|講者用試行數字回應關於成本的反方論點。',
      'be outweighed by|重要性被另一因素超過|The short-term savings could be outweighed by the extra review costs.|額外覆核成本可能超過短期可節省的金額。',
      'make a compelling case|提出很有說服力的理由|The same improvement in several schools would make a compelling case for expansion.|若多間學校都有同樣改善，便有力支持擴展計劃。'
    ],
    79:[
      'break the news|把重要消息告知當事人|She broke the news as soon as the delay was confirmed.|延誤一確認，她就通知了相關人士。',
      'give a realistic timeframe|給出切實可行的時間範圍|Give a realistic timeframe for the next update.|就下一次更新給一個可以做到的時間範圍。',
      'take responsibility for a delay|為延誤承擔責任|We took responsibility for the delay and set a new delivery date.|我們為延誤承擔責任，並設定新的交付日期。',
      'what we can confirm|目前可以確認的事|What we can confirm is that the payment reached the receiving bank.|目前可以確認的是，款項已到達收款銀行。',
      'repair the relationship|修補受損的關係|A sincere apology helped repair the relationship.|真誠道歉有助修補關係。',
      'a discrepancy in the figures|數字之間的差異|There is a discrepancy in the figures, so we’re checking the source.|數字有一處不一致，所以我們正在查原始資料。'
    ],
    80:[
      'emissions intensity|每單位活動或產出的排放量|Emissions intensity fell, but total emissions rose as production increased.|每單位產出的排放下降，但產量增加令總排放上升。',
      'absolute emissions|排放總量；未按產出作比例調整的排放量|The report gives absolute emissions and emissions per unit of output.|報告列出排放總量及每單位產出的排放。',
      'a common baseline|共用的比較基準|Use a common baseline before comparing the two reduction targets.|比較兩項減排目標前，先使用同一基準。',
      'independent verification|由獨立一方核實|The claim needs independent verification before we rely on it.|採信這個說法前，需要獨立核實。',
      'the scope of a claim|某項聲明所涵蓋的範圍|Check the scope of the claim: it covers offices, not the supply chain.|查清聲明範圍：它涵蓋辦公室，但不含供應鏈。',
      'continuing operations|扣除已退出部分後仍在營運的業務|Compare emissions from continuing operations after the factory sale.|出售工廠後，只比較仍在營運的業務所產生的排放。'
    ],
    81:[
      'the scope of authorisation|獲批准可從事業務的範圍|Check the scope of authorisation before describing what a firm can offer.|描述公司可提供甚麼服務前，先查核其獲准的業務範圍。',
      'fall outside the remit of|不屬於某機構的職權|This issue may fall outside the remit of the department you contacted.|這個問題可能不屬於你聯繫的部門的職權。',
      'consult the public register|查閱供公眾查核的名冊|Consult the public register to check the firm’s current status.|查閱公開名冊，核實公司目前的狀態。',
      'a statutory regulator|依法成立、有法定職權的監管機構|A statutory regulator has powers set out in law.|法定監管機構的權力由法律訂明。',
      'meet a licensing requirement|符合一項牌照要求|Passing an exam may help a candidate meet a licensing requirement.|通過考試可幫助候選人符合一項牌照要求。',
      'be subject to oversight|受監督|A provider can be subject to oversight even if it offers services online.|服務商即使在網上提供服務，也可以受監督。'
    ],
    82:[
      'distil complex information|把複雜資料整理成精華|I distil complex information into short updates managers can act on.|我把複雜資料整理成主管能採取行動的簡短匯報。',
      'turn evidence into action|根據證據採取行動|I help teams turn evidence into action when the numbers disagree.|數字不一致時，我幫團隊根據證據決定下一步。',
      'adapt the message to the audience|按聽眾調整說法|I adapt the message to the audience by changing the level of detail.|我按聽眾調整細節程度。',
      'a verifiable result|可核實的結果|Cases closing on time gave us a verifiable result.|個案按時結案，提供了可核實的結果。',
      'offer a concrete example|主動給一個具體例子|If you’d like, I can offer a concrete example from the last quarter.|如果你想了解，我可以舉上季的一個具體例子。',
      'a natural next step|順勢提出的下一步|A brief follow-up call is a natural next step if the team is interested.|如果團隊有興趣，下一步可以順勢約個簡短電話。'
    ],
    83:[
      'align with the role|與職位要求相符|My experience in checking payment records aligns with the role.|我核對付款紀錄的經驗符合這份工作的需要。',
      'fill a gap in my experience|補足經驗中缺少的一環|Shadowing an adviser would help fill a gap in my experience.|跟隨顧問觀摩可補足我經驗中缺少的一環。',
      'a transferable strength|可在新情境中發揮的強項|Translating technical details into plain language is a transferable strength.|把技術細節轉成易懂的說法是可遷移的強項。',
      'support a claim with evidence|用證據支持自己所說的話|Support a claim with evidence from a project you actually worked on.|用自己確實參與的項目提供證據。',
      'take a systematic approach|用有步驟的方法處理|I took a systematic approach by checking dates before totals.|我有步驟地先核對日期，再核對總數。',
      'a steep learning curve at first|起初上手需要相當努力|It was a steep learning curve at first, so I sought feedback every week.|起初很難上手，所以我每週主動尋求回饋。'
    ],
    85:[
      'revisit the recommendation|根據新資料重新評估建議|If the payment date changes, we should revisit the recommendation.|付款日期如有改變，就應重新評估建議。',
      'a revised priority|改變後的優先事項|Easy access to part of the savings is the revised priority.|新的優先事項是可以方便地動用部分儲蓄。',
      'a downside scenario|不利情況的示例|The adviser explained a downside scenario and its assumptions.|顧問說明一種不利情況及其假設。',
      'an exit cost|提早退出時的成本|Check the exit cost before comparing the two options.|比較兩個選項前，先查清退出成本。',
      'keep funds readily available|讓資金可隨時或很快動用|We need to keep enough funds readily available for school fees.|我們要留足夠可以很快動用的資金來交學費。',
      'have a chance to consider|有時間考慮選擇|I’ll send the terms so you have a chance to consider both options.|我會寄上條款，讓你有時間考慮兩個選項。'
    ],
    86:[
      'defer a decision|延後作出決定（正式）|The committee deferred a decision until the figures had been checked.|委員會等數字核對後再決定。',
      'invite a quieter colleague to speak|邀請較少發言的同事說話|The chair invited a quieter colleague to speak before calling for a vote.|表決前，主席邀請一位較少發言的同事發表意見。',
      'an unresolved issue|尚未解決的事項|The missing page is the only unresolved issue.|缺少的一頁是唯一尚未解決的問題。',
      'record a dissenting view|記錄不同意見|The minutes recorded a dissenting view on the proposed date.|會議紀錄記下一項對建議日期的不同意見。',
      'assign an action to|把行動項目派給某人|We assigned the data check to May.|我們把核對數據這項工作交給 May。',
      'agree a deadline for|就某件事商定限期|Can we agree a deadline for checking the remaining files?|我們可以為剩下的檔案核對訂一個限期嗎？'
    ],
    87:[
      'steer the conversation towards|自然地把話題帶往某方面|She steered the conversation towards weekend walks.|她自然地把話題帶到週末散步。',
      'bring up a topic|提起一個話題|He brought up local food while we waited for lunch.|等午餐時，他提起了本地食物。',
      'a conversational opening|能開展對話的說法或機會|The weather gave us a conversational opening while we waited.|等候時，天氣話題讓我們自然開始聊天。',
      'ask about dietary needs|詢問飲食需要|The host asked about dietary needs before choosing the restaurant.|選餐廳前，主人先詢問客人的飲食需要。',
      'put it another way|換一種說法|Put it another way: it’s the covered path next to the ferry terminal.|換個說法，就是碼頭旁有上蓋的那條路。',
      'leave on a friendly note|以友好語氣道別|We left on a friendly note and agreed to meet again.|我們友好地道別，並約好再見面。'
    ],
    88:[
      'a rough estimate|粗略估算（比 ballpark figure 正式）|The cost is a rough estimate based on current prices.|成本是按目前價格作的粗略估算。',
      'keep someone updated|持續通知對方進展|I’ll keep you updated while the checks are in progress.|核對期間，我會繼續通知你進展。',
      'still to be decided|尚待決定|The date is still to be decided.|日期仍待決定。',
      'set something aside for now|暫把某事放在一旁|Let’s set the pricing question aside for now.|我們先把定價問題放在一邊。',
      'take the next step|採取下一步行動|Jo will take the next step once the client gives approval.|客戶批准後，Jo 會採取下一步行動。',
      'act without preparation time|在沒有準備時間的情況下就採取行動|We had to act without preparation time when the booking system failed.|預約系統故障時，我們得在沒有準備時間的情況下立即處理。'
    ],
    89:[
      'keep your composure|在壓力下仍保持鎮定|Taking a short pause helped me keep my composure.|短暫停一停有助我保持鎮定。',
      'clarify before answering|先釐清再作答|I clarified before answering because the question could refer to two projects.|問題可能指兩個項目，所以我先釐清再回答。',
      'cite a specific outcome|說出一項具體成果|Cite a specific outcome you can support with records.|說出一項有紀錄支持的具體成果。',
      'qualify a claim|說明某句主張的限制|I qualified the claim by explaining that we had not measured satisfaction.|我說明我們未量度滿意度，為這項主張加上限制。',
      'respond to an unexpected follow-up|回應預料之外的追問|I responded to an unexpected follow-up by giving a new example.|我用一個新的例子回答預料之外的追問。',
      'add a detail rather than repeat yourself|補充新細節，避免重複同一句|If asked why, add a detail rather than repeat yourself.|被問原因時，補一項新細節，而非重複同一句話。'
    ]
  };

  // Individual headwords sit alongside the longer phrases and collocations.
  const headwords = {
    1:['greeting|問候語（名詞）|A friendly greeting is a good way to start a conversation.|友善的問候是開始對話的好方法。','pronounce|讀出；發某個音（動詞）|How do you pronounce your first name?|你的名字怎樣讀？'],
    2:['occupation|職業（名詞，表格常用）|Write your occupation in this box.|在這格填上職業。','bilingualism|使用兩種語言的能力或狀態（名詞）|Bilingualism can help staff serve more customers.|使用兩種語言的能力可以幫助員工服務更多客戶。'],
    3:['separator|分隔符（名詞）|Use a space as the separator between the two groups of digits.|兩組數字之間用空格作分隔符。','extension number|分機號碼（名詞）|Do you know the extension number for the service desk?|你知道服務台的分機號碼嗎？'],
    4:['sibling|兄弟或姊妹（名詞）|I have one sibling, an older brother.|我有一位手足，是哥哥。','neighbour|鄰居（名詞）|My neighbour helped me find the new clinic.|鄰居幫我找到了新診所。'],
    5:['midday|中午（名詞）|Let’s aim to finish the call before midday.|我們盡量在中午前結束通話。','overnight|一整晚；在夜間（副詞）|We stayed overnight near the airport.|我們在機場附近過了一晚。'],
    6:['routine|規律作息；固定流程（名詞）|My morning routine includes a short walk.|我的早晨作息包括短程散步。','regularly|定期；經常（副詞）|I call my parents regularly.|我經常打電話給父母。'],
    8:['ingredient|食材；成分（名詞）|Could you check whether sesame is an ingredient?|你可以查一下成分有沒有芝麻嗎？','portion|一份食物；一個份量（名詞）|We ordered a small portion of rice.|我們點了一小份飯。'],
    9:['junction|道路交匯處（名詞）|Turn right at the next junction.|到下一個路口向右轉。','signpost|指路標誌（名詞）|Follow the signpost for the library.|循着圖書館的路標走。'],
    10:['departure|出發；開出班次（名詞）|The next departure is at nine.|下一班九點開出。','interchange|轉車站；換乘處（名詞）|We changed buses at the interchange.|我們在轉車站換了巴士。'],
    11:['affordable|價格可負擔的（形容詞）|I’m looking for an affordable winter coat.|我在找一件負擔得起的冬天外套。','faulty|有故障的；有瑕疵的（形容詞）|The shop replaced the faulty charger.|店舖換掉了有故障的充電器。'],
    12:['humidity|濕度（名詞）|High humidity can make the afternoon feel hotter.|濕度高時，下午會感覺更熱。','visibility|能見度（名詞）|Fog reduced visibility near the coast.|海岸一帶的霧降低了能見度。'],
    13:['pastime|消遣活動（名詞）|Reading is my favourite pastime on the train.|坐火車時，我最喜歡用閱讀消遣。','enthusiast|某項活動的愛好者（名詞）|I went on a walk with a group of photography enthusiasts.|我跟一群攝影愛好者去散步。'],
    15:['occupied|正在使用的；忙於某事的（形容詞）|The interview room is occupied until three.|這間面試室有人用到三點。','temporarily|暫時地（副詞）|The help desk is temporarily closed.|服務台暫時關閉。'],
    16:['afterwards|後來；其後（副詞）|I checked the files and called Jo afterwards.|我核對檔案後，打電話給 Jo。','completion|完成（名詞）|I sent a short note after completion of the checks.|核對完成後，我發了一則短訊。'],
    17:['unexpectedly|出乎意料地（副詞）|It started to rain unexpectedly after lunch.|午飯後突然下起雨來。','picturesque|景色優美如畫的（形容詞）|We found a picturesque village by the sea.|我們在海邊找到一個景色優美的村莊。'],
    18:['intention|打算；意圖（名詞）|My intention is to take the course next spring.|我打算明年春天讀這個課程。','backup|後備安排或人手（名詞）|We have a backup if May can’t cover the shift.|如果 May 不能代班，我們有後備安排。'],
    19:['clarification|釐清；補充說明（名詞）|Could I ask for clarification on the deadline?|可以請你再說明截止時間嗎？','specifics|具體細節（複數名詞）|Can you give me the specifics before I book?|預訂前，你可以給我具體細節嗎？'],
    20:['comparable|可作公平比較的（形容詞）|The fares are comparable if we include both legs of the journey.|計入兩段路程的話，車費可以直接比較。','convenience|便利程度（名詞）|We chose the train for convenience.|我們因為方便而選擇乘火車。'],
    22:['supplies|工作或日常用品（複數名詞）|Office supplies are kept in the top cupboard.|辦公用品放在上層櫃。','authorise|正式准許（動詞，英式）|Only the duty manager can authorise access.|只有值班主管可以批准使用。'],
    23:['specialism|專長領域（名詞，英式）|Payments are the team’s main specialism.|付款是團隊的主要專長。','liaise|與相關人士溝通協調（動詞）|I liaise with Compliance on unusual cases.|我就不尋常的個案與合規部協調。'],
    24:['receptionist|接待員（名詞）|The receptionist transferred me to the sales team.|接待員把電話轉到銷售部。','audible|可以聽見的（形容詞）|Your voice is barely audible over the noise.|噪音太大，你的聲音幾乎聽不見。'],
    25:['tentative|暫定的；未落實的（形容詞）|I’ve added a tentative meeting to the calendar.|我已把暫定會議加到行事曆。','rescheduling|改期；重新安排時間（名詞）|Thanks for helping with the rescheduling.|謝謝你幫忙改期。'],
    26:['readable|清楚可讀的（形容詞）|The second page isn’t readable on my phone.|第二頁在我的手機上看不清楚。','courteous|有禮貌的（形容詞）|Her reply was brief and courteous.|她的答覆簡短有禮。'],
    27:['denominator|分母（名詞）|Use the previous month’s total as the denominator.|以往月總數作分母。','precision|精確程度（名詞）|Extra decimal places do not always mean greater precision.|多寫幾位小數不一定代表更精確。'],
    29:['candidacy|某人的候選資格（名詞）|The interview is an opportunity to explain what strengthens your candidacy.|面試是說明自己有哪些競爭優勢的機會。','aptitude|做某事的天分或能力傾向（名詞）|She has an aptitude for explaining technical details.|她很擅長解釋技術細節。'],
    31:['tenure|在某職位的任期（名詞）|During her tenure as team lead, she introduced a new checklist.|她擔任組長期間推出了一份新清單。','hands-on experience|親身操作的經驗（名詞）|I gained hands-on experience in checking payment records.|我取得了核對付款記錄的實際經驗。'],
    32:['acknowledgement|確認收到；確認訊息（名詞）|I sent an acknowledgement when the file arrived.|收到檔案後，我回覆確認收悉。','correspondence|往來信件或電郵（不可數名詞）|Keep a copy of the correspondence for reference.|保留往來電郵副本，以供查閱。'],
    33:['facilitator|引導討論的人（名詞）|The facilitator gave everyone a chance to speak.|引導人讓每個人都有機會發言。','attendance|出席；出席情況（名詞）|Attendance fell when the meeting was moved to Friday.|會議改到星期五後，出席人數減少了。'],
    34:['stance|對議題的立場（名詞）|My stance changed after we saw the results by branch.|看了各分行的結果後，我的立場改變了。','qualifier|限制說法適用範圍的用詞（名詞）|Adding the qualifier “in this sample” makes the claim more precise.|加上「在此樣本中」能讓這句話更準確。'],
    36:['principled|有明確原則的（形容詞）|The chair encouraged a principled disagreement about the scope of the trial.|主席鼓勵大家就試行範圍提出有原則的異議。','reconcile|使有分歧的看法相容；核對帳目（動詞）|Can we reconcile the two proposals without adding more work?|我們能否在不加重工作量之下協調兩個方案？'],
    37:['permissible|規則上獲准的（形容詞）|Check whether sharing a summary is permissible under the policy.|查清按政策是否可以分享摘要。','discretionary|可由負責人酌情決定的（形容詞）|The fee waiver is discretionary under this policy.|按這項政策，費用豁免可由負責人酌情決定。'],
    38:['plausibility|看來合理的程度（名詞）|We tested the plausibility of the timing explanation against the records.|我們用紀錄檢驗時間差這個解釋是否合理。','preliminary|初步的（形容詞）|These figures are preliminary and may change after review.|這些是初步數字，覆核後可能會變。'],
    39:['plateau|穩定期；進入平穩期（名詞或動詞）|Applications rose for two months and then plateaued.|申請量上升兩個月後轉為平穩。','rebound strongly|強力反彈（動詞搭配）|Sales rebounded strongly in the final quarter.|銷售在最後一季強力反彈。'],
    40:['overdrawn|已透支的（形容詞）|The account was overdrawn after the annual fee was charged.|扣除年費後，戶口出現透支。','instalment|分期付款的一期款項（名詞，英式）|The first instalment is due next month.|第一期款項下月到期。'],
    41:['issuance|發行證券的過程（名詞）|The report distinguishes bond issuance from later trading.|報告區分債券發行和其後的交易。','divest|出售或撤出投資（動詞）|The fund plans to divest from the sector over time.|基金計劃逐步撤出該行業的投資。'],
    43:['attentive|細心留意他人需要的（形容詞）|The adviser was attentive to what the client actually asked.|顧問細心留意客戶真正問的事。','discretion|謹慎處理私隱的分寸（名詞；也指酌情權）|The discussion called for discretion because it concerned personal finances.|討論涉及個人財務，需要謹慎處理。'],
    44:['projected|根據假設推算的（形容詞）|The projected income depends on the assumptions in the table.|推算收入取決於表中的假設。','redeemable|可按條款贖回的（形容詞）|The units are redeemable subject to the terms of the fund.|基金單位可按基金條款贖回。'],
    45:['resolution|問題的解決；處理結果（名詞）|The client asked for a written record of the resolution.|客戶要求一份問題處理結果的書面紀錄。','remedy|補救方法（名詞）|Waiving the duplicate fee was one possible remedy.|免除重複收費是一項可能的補救措施。'],
    46:['negotiable|可協商的（形容詞）|The delivery date is negotiable if the scope stays the same.|只要範圍維持不變，交付日期可以商議。','reciprocal|相互對等的（形容詞）|The agreement set out reciprocal obligations for both parties.|協議列明雙方相互承擔的義務。'],
    47:['slippage in the schedule|時間表出現延誤（名詞搭配）|We allowed two extra days for possible slippage in the schedule.|為應付時間表可能延誤，我們多預留兩天。','dependency|工作必須依賴的外部事項（名詞）|The supplier’s certificate is the main dependency.|供應商的證明是最主要的外部依賴。'],
    48:['collaboration|共同協作（名詞）|The checks require collaboration across two teams.|這些核對工作需要兩個團隊協作。','handover|交接（名詞）|A clear handover helped the next shift pick up the cases.|清楚的交接令下一更能接續處理個案。'],
    50:['overview slide|總覽投影片（名詞）|The overview slide lists the three decisions for today.|總覽投影片列出今天的三個決定。','scope|涵蓋的範圍（名詞）|The second branch was outside the scope of the pilot.|第二家分行不在試行範圍內。'],
    51:['representative|具代表性的（形容詞）|The surveyed branches may not be representative of the whole network.|接受調查的分行未必能代表整個網絡。','disaggregate|把合計數據拆成各組（動詞）|Disaggregate the completion figures by age group.|將合計的完成數據按年齡組別拆分。'],
    52:['speculation|缺乏充分證據的推測（名詞）|I separated confirmed information from speculation.|我區分了已確認的資料與推測。','provisional|暫定的；待確認的（形容詞）|The provisional figure will be checked tomorrow.|暫定數字將在明天核對。'],
    53:['introductions|介紹互相認識的安排（複數名詞）|The host made introductions before the panel began.|座談開始前，主持人介紹大家認識。','contactable|可聯絡到的（形容詞）|I’m contactable by email after the event.|活動後可以透過電郵聯絡我。'],
    54:['tactful|得體且顧及別人感受的（形容詞）|She found a tactful way to ask about the missed deadline.|她得體地問起錯過的限期。','ambiguity|意思不明、可有多種理解（名詞）|The word “soon” created ambiguity about the deadline.|「盡快」令截止時間不明確。'],
    55:['authentication|認證；核實身分的流程（名詞）|The system requests a second step of authentication.|系統要求進行第二步身分認證。','traceability|可以追查來源和處理過程的特性（名詞）|The log improves traceability when records are updated.|紀錄可讓人更容易追查資料的更新。'],
    57:['resourceful|懂得靈活利用現有資源的（形容詞）|The team needed a resourceful person who could work with incomplete data.|團隊需要一位能善用不完整數據的人。','adaptability|適應變化的能力（名詞）|Her adaptability helped her learn two new systems.|她的適應能力幫助她學會兩個新系統。'],
    58:['oversight|無意的疏忽；也可指監督（名詞）|A missing date was a minor oversight, but it affected the whole comparison.|漏填日期雖是小疏忽，卻影響了整個比較。','rectify|糾正問題（動詞）|I rectified the error before the report went out.|我在發出報告前糾正了錯誤。'],
    59:['developmental|有助能力發展的（形容詞）|What developmental opportunities are available in the first year?|入職第一年有甚麼成長或培訓機會？','mentorship|由較有經驗的人提供指導（名詞）|The team offers mentorship to new analysts.|團隊為新分析員提供導師指導。'],
    61:['liquid|資產易於變現的（形容詞）|They kept part of their savings in liquid assets for emergencies.|他們把部分儲蓄放在易於變現的資產作應急之用。','affordability|金額在經濟上可負擔的程度（名詞）|Affordability matters as much as the advertised price.|負擔能力和廣告價格一樣重要。'],
    62:['indemnity|就合約承保損失作出的賠償（名詞）|The policy sets out the indemnity available for covered losses.|保單載明承保損失可獲的賠償。','insurable|按條件可受保的（形容詞）|The insurer checked whether the risk was insurable under the policy.|保險公司檢查了保單是否可承保這項風險。'],
    64:['marketable|容易出售的；可交易的（形容詞）|Some marketable securities can be sold quickly under normal conditions.|在正常情況下，部分可交易證券可以很快出售。','execution|執行；交易成交（名詞）|The order was accepted, but there was no execution before the close.|指示已獲接收，但到收市前尚未成交。'],
    65:['diversification|分散投資或來源（名詞）|Diversification can reduce dependence on a single sector.|分散投資可降低對單一行業的依賴。','allocation effect|由配置比例差異帶來的影響（名詞）|The attribution report separated the allocation effect from security selection.|歸因報告區分配置比例的影響與選擇個別證券的影響。'],
    66:['indicative|僅供參考、尚未確定的（形容詞）|The indicative price range may change before pricing is finalised.|正式定價前，參考價格區間可能變動。','subscription|認購；訂閱（名詞）|The subscription period ends on Friday.|認購期星期五結束。'],
    67:['accrual|款項尚未收付而已確認的項目（名詞）|An accrual can put an expense in a period before it is paid.|應計項目可把尚未付款的開支記入對應期間。','impairment|資產減值（名詞）|The impairment reduced reported profit for the year.|資產減值令該年呈報利潤下降。'],
    68:['severity|嚴重程度（名詞）|The review considered the likelihood and severity of each risk.|覆核考慮每項風險的可能性及嚴重程度。','resilience|受衝擊後維持運作或恢復的能力（名詞）|A backup route improved the resilience of the service.|後備渠道提高了服務在中斷時維持運作的能力。'],
    69:['transmission|政策或變動的傳導（名詞）|The report explains the transmission of higher rates to borrowers.|報告解釋較高利率如何傳到借款人。','demand-side|需求一方的（形容詞）|The report identifies both supply-side and demand-side pressures.|報告指出供應和需求兩方面的壓力。'],
    71:['accessibility|人們能否順利使用服務（名詞）|The new design improved accessibility for users with older phones.|新設計令用舊款手機的人較易使用服務。','adoption|採用或開始使用（名詞）|Adoption varied widely across age groups.|不同行齡組別的採用情況差別很大。'],
    72:['divergence|走勢或看法出現分歧（名詞）|There was a divergence between bank shares and the wider market.|銀行股和整體市場的走勢出現分歧。','sensitivity|對某因素變化的敏感程度（名詞）|The report measures sensitivity to changes in funding costs.|報告量度結果對資金成本變化的敏感程度。'],
    73:['confirmation bias|偏好支持既有看法的證據（名詞）|We checked the unfavourable cases to reduce confirmation bias.|我們也核對不利個案，以減少確認偏誤。','misinterpretation|誤解他人意思（名詞）|Reading the decision back helped prevent misinterpretation.|把決定覆述一遍有助防止誤解。'],
    74:['disclose|把重要資訊說明或披露（動詞）|The adviser disclosed the monthly fee before taking the application.|顧問在接收申請前已說明月費。','consent|在了解情況後的同意（名詞）|Ask for consent before adding the service.|加入服務前，先問客戶是否同意。'],
    75:['interruption|打斷；中斷（名詞）|A brief interruption made us miss the last figure.|短暫的中斷讓我們沒聽到最後一個數字。','garbled|聲音或資訊混亂、難以明白的（形容詞）|The audio was garbled when you read out the address.|你讀地址時聲音不清楚。'],
    76:['endorse|公開或明確支持（動詞）|The director endorsed the limited extension after reviewing the evidence.|主管看過證據後，表示支持有限度延長。','actionable|可據以採取行動的（形容詞）|The update was actionable because it identified a decision and a deadline.|更新列明所需的決定及限期，所以可以據此行動。'],
    78:['counterargument|反方論點（名詞）|Her counterargument focused on service quality rather than cost.|她的反方論點集中於服務品質。','persuasive|有說服力的（形容詞）|The comparison was persuasive because it used the same criteria for both options.|比較對兩個方案使用相同準則，因此有說服力。'],
    79:['empathise|理解並體會對方感受（動詞，英式）|You can empathise with the client while checking what went wrong.|查清問題時，也可以表示理解客戶的感受。','frankness|坦率直接的態度（名詞）|The client appreciated our frankness about the delay.|客戶欣賞我們坦率地交代延誤。'],
    80:['attribution|把變化歸因於某個來源（名詞）|Selling a factory may complicate attribution of the drop in emissions.|出售工廠可令減排原因更難確定。','verifiable|可以獨立核實的（形容詞）|A credible target needs a verifiable baseline.|可信的目標需要可核實的基準。'],
    81:['jurisdiction|法定管轄權或管轄範圍（名詞）|Which authority has jurisdiction over this activity?|哪個主管機構有權管轄這項活動？','exemption|豁免（名詞）|Check whether a specific exemption applies to the activity.|核對該項活動是否有特定豁免。'],
    82:['distillation|將複雜內容提煉成重點的過程（名詞）|The one-minute update is a distillation of the longer report.|一分鐘匯報是長篇報告的重點提煉。','relevance|與當前問題的相關性（名詞）|Explain the relevance of your operations experience to this role.|說明你的營運經驗與這份工作的關係。'],
    83:['convincing|令人信服的（形容詞）|A detailed example makes the claim more convincing.|有細節的例子令這句話更令人信服。','demonstrable|可以用例子或證據證明的（形容詞）|Give one example with a demonstrable result.|舉一個結果可以核證的例子。'],
    85:['liquidate|出售資產以取得現金（動詞）|She may need to liquidate part of the investment before the payment is due.|款項到期前，她可能要把部分投資變現。','suitably|以配合具體需要的方式（副詞）|The information was presented in suitably plain language for a first-time client.|考慮到客戶第一次接觸，資料以合適的易懂語言解釋。'],
    86:['dissent|反對意見；表達反對（名詞或動詞）|The chair recorded the dissent before moving to the vote.|主席在表決前記下反對意見。','deferral|延後處理或決定（名詞）|The reason for the deferral was recorded in the minutes.|會議紀錄寫明了延後的理由。'],
    87:['anecdote|短小的生活故事（名詞）|She told a short anecdote about getting lost on the harbour walk.|她說了個在海旁步道迷路的小故事。','inclusive|有意讓更多人可以參與的（形容詞）|An inclusive host checks everyone’s dietary needs.|照顧每位來客的主人會查問各人的飲食需要。'],
    88:['figurative|帶有比喻意味的（形容詞）|“On the back burner” has a figurative meaning in this email.|這封電郵中的 on the back burner 用了比喻意思。','literal|按字面意思的（形容詞）|The literal meaning of the phrase is different from what the speaker intended.|這短語的字面意思跟講者的用意不同。'],
    89:['composed|沉着冷靜的（形容詞）|She remained composed when the panel challenged the figure.|當面試小組質疑數字時，她仍保持冷靜。','succinct|簡明扼要的（形容詞）|A succinct reply states the result and one supporting detail.|簡明的回答會說出結果及一個支持細節。']
  };

  // Each contrast starts with a decision a learner can make before revealing the answer.
  const contrasts = {
    1:['你第一次見新同事。說 “Good to see you again” 還是 “Pleased to meet you”？','Pleased to meet you.','meet 指初次見面。see you again 暗示已經見過。'],
    2:['你住在九龍，但主要與海外客戶合作。用 live in 說住所，再用 be based in 說工作據點。','I live in Kowloon. I’m based in Hong Kong and work with overseas clients.','be based in 用來說主要工作地點；它的範圍可以比居住地更廣。'],
    5:['“At a quarter to nine” 和 “at a quarter past nine” 是哪兩個時間？再把 8:45 改約遲 15 分鐘。','A quarter to nine is 8:45. A quarter past nine is 9:15. Could we put the meeting back to nine?','to 是未到九點，past 是已過九點。put something back 表推遲。'],
    8:['店員說 “We’re sold out of chicken”。魚還有。請用自己的話點魚，並確認套餐有沒有飲品。','I’ll have the fish instead. Does the set lunch come with a drink?','sold out of 接售罄的貨品。come with 引出餐點一併附送的東西。'],
    11:['店方提供 “store credit”。你要把原款退回付款卡。怎樣問才不會讓對方誤會？','Could I get a refund to my original card instead of store credit?','store credit 只能在該商戶使用。refund to my original card 指退回原付款卡。'],
    13:['想講「最近開始跑步」和「下班後藉跑步放鬆」。各說一句。','I’ve taken up running. It helps me switch off after work.','take up 描述開始；switch off 描述放鬆、暫時不想工作的效果。'],
    17:['你原本打算搭渡輪，最後改搭巴士。用 set off 和 end up 各交代一個環節。','We set off early to catch the ferry but ended up taking the bus.','set off 是出發，end up 加動名詞交代實際結果。'],
    20:['把 “The ferry is better.” 改得更具體，說清是比較哪兩件事。','The ferry offers better value, but the train runs more often. For me, it comes down to waiting time.','better 須有比較準則。用 better value、runs more often 或 waiting time 說清差別。'],
    24:['通話突然中斷是 “the line went dead” 還是 “hold the line”？再請對方慢慢讀出編號。','The line went dead a moment ago. Could you read out the reference number again?','hold the line 是請人保持通話；went dead 描述連線已經斷開。'],
    25:['星期四只是暫排，場地還沒確認。英文怎樣寫才不會把它說成已落實？','Let’s pencil in Thursday. I’ll confirm the venue once it has been booked.','pencil in 是暫定，confirm 是正式核實或落實。'],
    27:['利率由 4% 到 4.5%。分別用 percentage points、basis points 和 per cent 說變幅。','The rate rose by 0.5 percentage points, or 50 basis points. That was a 12.5 per cent increase from the starting rate.','百分點是兩個比率相減；相對增幅要用差額除以起點。'],
    31:['用 take on responsibility 和 be accountable for，分開說你接手了甚麼、你要對哪個結果負責。','I took on responsibility for the monthly checks. I was accountable for the accuracy of the final report.','take on 表接手工作；be accountable for 表對結果可被問責。'],
    32:['同事只要知道附件已收到。把 “Can you reply to my email?” 改成更準確的一句。','Please acknowledge receipt of the signed agreement.','acknowledge receipt 只要求確認收到；reply 可以是任何內容的回覆。'],
    36:['你同意試行的原則，但對全行推廣有保留。用兩個今天的表達說出來。','I agree in principle, but I have reservations about rolling it out to every branch.','agree in principle 是原則上同意，細節仍可商議。have reservations about 可接名詞或動名詞。'],
    37:['某人獲豁免交一份文件。另一件事由主管酌情決定。用不同詞說清楚。','The applicant is exempt from providing that document. An extra review is at the manager’s discretion.','exempt from 是不受某要求約束。at someone’s discretion 說決定權在誰手上。'],
    38:['資料只支持可能解釋。改寫 “This proves the delay was caused by a cut-off difference.”','A cut-off difference is a plausible explanation, but the comparison remains inconclusive.','plausible 表說得通；inconclusive 表現有資料仍不足以下結論。'],
    39:['銷售仍然增加，只是增長比前期慢。用 “lost momentum” 還是 “fell”？','Sales growth lost momentum after April.','增長速度放慢時，銷售總額仍可能增加。Sales fell 會說成銷售額下降。'],
    41:['你看到持有的股票升了 10%，尚未賣出。怎樣向對方表達收益的狀態？','We have an unrealised gain while we still hold the shares.','unrealised 表尚未透過出售等處置實現；它不等於現金已收到。'],
    44:['把 “The return is 5%.” 改寫成條件式說明。這只是一個例子，提早取款可能收費。','Five per cent is an illustrative figure. You may incur a charge if you withdraw early.','illustrative figure 是示例。如果是真正獲承諾的條款，才可使用 guaranteed。'],
    47:['A 階段落後，但最終交付仍可按時。分開描述這兩件事。','Stage A is running behind schedule, but we can still meet the deadline.','behind schedule 說相對計劃的進度；meet the deadline 說能否按時交付。'],
    51:['同一指標兩次為 48% 和 54%。先說差距，再說可比較時需要核對甚麼。','There is a gap of six percentage points. Check that the two rates use comparable denominators and reporting periods.','比較要同一口徑；如果新增門市或群體範圍不同，就不能直接歸因。'],
    52:['你收到關於費用的追問。未核對來源前，怎麼回覆而不只說 “I don’t know”？','I can confirm the first figure. I’ll check the second against the source and come back to you on it by Friday.','check against 引出核對標準；come back to someone on 表稍後就指定問題回覆。'],
    55:['資料有兩處不一致，需要交給另一組覆核。先描述情況，再說下一步。','We identified an inconsistency in the records and referred the case for further review.','inconsistency 是記錄不同；它本身不是故意作假的證據。'],
    58:['面試時把 “I made a mistake.” 擴成兩句，說清如何承擔及防止重演。','I owned up to sending an old draft and issued a correction. I added a date check to prevent it from happening again.','own up to 後接名詞或動名詞。第二句說實際改動，讓聽者看見你怎樣處理。'],
    61:['客戶願意承受波動，但明年必須付學費。分開意願和實際可負擔的風險。','She may have a high willingness to take risk, but the school fees limit her capacity for loss.','willingness 是主觀意願；capacity for loss 要看有多少資金可承受損失。'],
    62:['Premium 是自付額還是為取得保障付的款項？向客戶解釋兩者。','The premium is what you pay for cover. The excess is what you may pay towards an eligible claim.','premium 通常按保單付款安排支付；excess 和一宗合資格索償相關。兩者受不同條款規管。'],
    64:['報價 18.42 港元，只有一半數量成交，尚未交收。用英文把三個狀態分開。','The quote was HK$18.42. We had a partial fill, and the executed portion has not settled yet.','quote 是報價；fill 是成交；settlement 是資金與證券交收。'],
    65:['A 基金報 6% net of fees，B 報 7% before fees。試說為甚麼不能直接排名。','Fund B has a higher headline figure, but the fee bases differ. I’d check the net returns for a comparable reporting period.','net 用來說扣除指定項目後的數值；before fees 說費用尚未扣除。'],
    66:['已提交申請，仍有問題要答，日期暫定。向同事用三個不同表達更新。','We’ve filed a listing application. The team is addressing outstanding queries, and the timetable is provisional.','file 指已遞交；outstanding 指仍未處理；provisional 表暫定且可變。'],
    67:['利潤上升但現金流轉弱。用 inventory 和 receivables 各說一個有待核實的解釋。','An inventory build-up may have tied up cash, or the company may have taken longer to collect trade receivables.','inventory 是存貨；trade receivables 是客戶尚未付的貨款。這兩項都要驗證。'],
    68:['新增覆核可減低風險，但只可攔截已進系統的個案。用 reduce 和 residual 表達。','The extra review reduces the likelihood of missed errors. Cases that never enter the system remain a source of residual risk.','reduce the likelihood 說機會變低；residual risk 是措施實施後還存在的風險。'],
    69:['把 “A rate rise immediately reduces spending.” 改寫成保留條件和時間差的一句。','If lenders pass on the rate rise, it may dampen demand with a time lag.','pass on 說傳導的前提。dampen 表削弱，with a time lag 說可能遲一段時間才見到影響。'],
    71:['電子預約增加使用率，但長者在身分核對頁大量退出。用不同詞概述。','The overall adoption rate rose, but many older users dropped out at the identity check. The extra step may be a barrier to access.','adoption 說採用；drop out 說中途退出；barrier 是阻礙的原因或設計。'],
    72:['早上升市下午回落，成本消息可能影響情緒。分開觀察和推測。','The index saw a short-lived rally. Uncertainty over costs may have weighed on sentiment later in the session.','short-lived 是觀察到的持續時間；may have weighed 只是對影響的推測。'],
    74:['客戶不需要增值服務。怎樣說清楚這是選擇，並保留原安排？','It’s an optional add-on. You can keep the existing arrangement if it meets your needs.','optional 表可以選擇；ongoing commitment 形容選了以後持續承擔的成本或責任。'],
    76:['把 “We need to talk about the pilot.” 改寫成主管可立即處理的請求。','I’m requesting a decision on whether to extend the pilot. The main trade-off is a faster launch versus more review errors.','request a decision 要說清須決定哪件事，再點出實際取捨。'],
    78:['你承認擴展計劃可省人手，但品質風險更大。用 concede 和 outweigh 說清立場。','I concede that a full launch might save staff time, but those savings could be outweighed by the risk of more errors.','concede 承認對方有道理的一點。be outweighed by 表後者權重更高。'],
    80:['總排放上升，每件產品排放下降。用兩個今天的詞說清楚。','Absolute emissions rose, but emissions intensity fell per unit of output.','absolute 是總量。intensity 是按活動或產出單位計算的比率；可同時朝相反方向變動。'],
    81:['知道公司出現在名冊上，但未核對批准範圍。用 register 和 authorisation 表達。','The firm appears on the public register. I still need to check its scope of authorisation for this activity.','register 說查閱的公開名冊。scope of authorisation 說獲准從事哪些活動。'],
    85:['對方突然需要半年內動用部分資金。換掉 “The product is still suitable.”','Given the revised priority, let’s revisit the recommendation and check which funds will be readily available.','revisit 表因新資料重新評估。readily available 重點是能否及時取用。'],
    86:['會議延後決定，但有明確待辦和限期。用兩句記錄。','We deferred a decision until the figures had been checked. We assigned the check to May and agreed a Friday deadline.','defer 指把決定延後；assign 指把工作交給已指定的人。'],
    88:['把口頭說法 “It’s still up in the air. I’ll keep you posted.” 換成適合電郵的講法。','The date is still to be decided. I’ll send an update after Friday’s review.','口語習語可直接換成未決事項與下一次更新，對跨語言團隊更清楚。'],
    89:['你說交付更快，主管追問滿意度。用 qualify a claim 限定你能說的結論。','The records show we closed cases faster. We didn’t measure satisfaction, so I can’t say it improved.','qualify a claim 表注明結論的條件或限制，讓說法不超出證據。']
  };

  function apply(days) {
    for (const [day, records] of Object.entries(entries)) {
      const words = days[day].words;
      for (const record of headwords[day].concat(records)) {
        const [en, zh, ex, exzh] = record.split('|');
        words.push({en, zh, ex, exzh, extension: true});
      }
    }
  }

  function contrast(day) {
    return contrasts[day];
  }

  return { apply, contrast };
})();
