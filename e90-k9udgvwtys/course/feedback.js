// Reasons follow the original question order. Added reading passages carry their own reasons.
const COURSE_FEEDBACK = (() => {
  const readings = {
    1:'開首 It is Monday morning 直接交代時段。|A man smiles ... I’m Tom 介紹的是在辦公室遇到的人。|the manager 跟在 Ms. Lee 後面說明職位。|doesn’t understand it 之後，Shello 用 could you 請對方重複。|文末 At six o’clock 後接道別。|問候、認識同事、開會和下班都發生在同一天，合起來是入職第一天。|她有一個新詞聽不懂，便足以否定 understands every word。',
    2:'first name 和 surname 分別是名和姓；surname 後是 Wong。|出生、長大及敘述中的工作地點都在香港。|a small investment firm in Central 的 in 交代所在。|At work 這句並列 English and Cantonese。|English is very important for my job 後用 so 說明學習動機。|a little English 和 I’m learning ... every day 指仍在學習。|文本明說 small investment firm，和 big international bank 相矛盾。',
    3:'以文中的香港電話號碼格式為準，總共八位。|double 表示同一數字連續出現兩次。|文中把 -teen 和 -ty 的兩組讀法對照，包括 thirteen 和 thirty。|thirty 的重音在第一音節，和末尾較突出的 thirteen 對照。|不確定時她以問句要求對方重複。|位數、重音和覆述等例子都服務於準確傳遞數字。|文中展示發音技巧，沒有交代是經理教她的。',
    4:'父母段落的地名是 Sha Tin。|描述母親時，teacher 是職業。|介紹 Mia 的句子用 cousin 表明親屬關係。|Mia 的孩子數量是 two。|Kelly 既是工作上認識的人，也是朋友；題目需要兩種身分。|文章以家庭、親人及同事朋友組織內容，重點是身邊的人。|Auntie 是文中孩子對 Shello 的實際稱呼。',
    5:'Monday 和 the team meeting 配對，at nine 交代鐘點。|課程在 Tuesday afternoon；勿套用星期一開會時間。|end of the month 是加班原因。|Sunday 對應打電話給父母。|生日的日期用 on，15 May 表五月十五日。|同事為她的生日作表示，由行為可以推知友善。|文中有訓練時段，但沒有訓練主題。',
    6:'an analyst 是職位，at a bank 是工作機構。|about forty minutes 對應 commute；a quarter to eight 是出門鐘點。|工作到達後首先做的是查電郵。|sometimes 加上 at the end of the month，限定忙到十點的情況。|文末以 always 強調午夜前睡；其他作息有 usually 或 often。|從起床到通勤、工作和睡覺，主題是通常的一天。|with her colleagues 表明通常有人一起吃午飯。',
    7:'office 後的 in Central 是地點；樓層是另一類資料。|take the MTR 指乘地鐵。|與金融工作有關的需要解釋了她學英文的原因。|居住、通勤、工作和學習串成香港生活的概述。|文本講了她學英文，沒有交代是否在語言學校上課。',
    8:'Hong Kong-style café 是文中給的解釋，定義了 cha chaan teng。|套餐列出 soup、a main dish、a drink 三項。|Tom 的主菜是 curry beef noodles；留意人物，以免和 Shello 的餐點混淆。|一點較繁忙，所以半點提早到店。|問 each person，讀每位約付六十元，避免把整桌金額當作一人金額。|split 指分開，各人付一部分。|她的奶茶要求與 extra sugar 相反，文本足以判錯。',
    9:'開始指路時指定 Exit K。|從出口出來先看到前方的銀行；中心大廈是目的地。|on the corner 說在街角，opposite a mall 說在商場對面。|28th floor 是辦公室樓層。|about seven minutes 是整段步行時間。|從出口、轉彎到目的地，重點是走法。|交通燈是她實際過馬路的地標。',
    10:'because 後面列出 fast、clean、usually on time 三個理由。|top it up 後面並列車站和便利店。|during the rush hour 限定早上最擠迫的時段。|slow 描述速度，only costs a few dollars 描述費用。|heavy traffic 是條件；goes up quickly 說車費迅速增加。|文中比較地鐵、巴士、電車、渡輪和的士。|文中各自介紹渡輪和電車，沒有比較兩者票價。',
    11:'價格以 Hong Kong dollars 標示。|in January and in summer 是兩段大減價時期。|the receipt 是換貨要留的憑證。|用 some 限定商店，refund 指退回款項。|建議同時考慮需要和負擔能力。|文中涵蓋商店、付款、交易憑證和退換貨。|文本把 Octopus 列為多數店舖接受的方式。',
    12:'summer 和最長季節對應；不能因冬季冷而推成最長。|在室內穿外套與冷氣強有關。|文本以 most 描述八號風球時停開的學校及辦公室。|autumn 一段把舒適天氣與行山連起來。|many homes have no heating 解釋室內為何也覺得冷。|以天氣問句示範低壓力開場，並非要對方預報天氣。|文本描述冬季短且較溫和，與 long and very cold 不符。',
    13:'列舉愛好時，hiking 被列作特別普遍的一項。|about forty percent 修飾郊野公園所佔面積。|in Central 限定晚上較滿的健身室所在地。|Ben 的興趣是 photography。|她把英文書和影片結合娛樂及語言練習。|行山、健身、攝影、閱讀和看電影一同支持多樣性。|有提及行山，但沒有說公司設有行山會。',
    14:'咖啡店的習慣點單有 milk tea 和 sandwich。|用 always carry 表習慣，because 後指出隨時可能下雨。|兩個理由是較便宜和有益健康。|她主動列出常去的地方和喜歡做的事，可推知喜歡外出。|next to a small café 交代書店與咖啡店的位置關係。',
    15:'is preparing 是正在做的事；report 是準備的東西。|on the phone with a client 說明通話對象。|In the meeting room 是銷售部同事所在位置。|looking for 的受詞是 the stapler。|Shello 代接與 Kelly 正忙有關。|文中以同一時間列出多人正在做的工作。|文中 Kelly 不在座位上，與 sitting at her desk 相反。',
    16:'early client call 是提前工作原因；十點的事件是之後才發生。|at ten 後的討論主題是 new savings product。|幫她做圖表的動作與 Kelly 連在一起。|完成工作的鐘點為 eight，先後關係不同於早開始。|after work 後提到學英文一小時。|從提早上班到晚下班的歷程顯示工作日又長又忙。|有來電時間，沒有提供客戶是否生氣的訊息。',
    17:'in the east 交代方向，by the sea 補出地理特徵。|先乘 MTR，再轉小巴，兩段缺一不可。|午餐內容是 fresh seafood。|got home 的時間為 seven。|on Sunday afternoon 對應學英文。|活動的正面描寫支持她玩得愉快，臨時細節不等於不滿意。|她與兩位朋友同行，文本交代了同行者。',
    18:'first 引出當務之急：完成 180 天課程。|考牌與想成為 investment adviser 的目標連在一起。|probably 表暫定，next spring 是時間。|save money 的目的由 to move 引出，重點是搬去更大的單位。|長期職位目標是 senior relationship manager。|短期、中期和長期的打算都屬未來規劃。|文章是 bigger flat；smaller 把比較方向倒轉。',
    19:'害怕提問的原因是擔心別人評價自己的英文。|what does that mean 用來問詞義。|I went to Japan 已交代國家，Where did you go? 要求下一層具體地點。|主管用 There are no stupid questions 鼓勵提問。|at least five 表最少五個。|示範句和工作習慣都支持主動提問可以學習和交流。|文末把好的提問與專業表現連起來。',
    20:'依文章對照，深圳在規模上較大。|段落將較低生活成本歸到深圳。|英文使用和國際銀行兩個線索支持 more international。|香港在文中比較的金融工資通常較高，usually 保留例外。|想與 international clients 工作是 Shello 的選擇理由。|on the other hand 把深圳的描述轉到香港的另一面。|選擇在哪裏工作並未透露過往是否曾在深圳居住。',
    21:'上山所用交通工具是 cable car；往返其他地點的方式另計。|下雨後去咖啡店，先後關係亦解釋去的原因。|即將面試構成她想加強口語的動機。|行程和其後練英文是兩條主要內容。|途中曾下雨，所以 all day sunny 不成立。',
    22:'規則寫的是 staff badge；at all times 表適用整段在職場時間。|save 用來交代儲存位置，指定 shared drive。|online calendar 是預訂渠道。|extension 指分機，IT 的號碼為 300。|urgent 觸發即時告知主管。|員工證、檔案和會議室等全是新員工須知。|文中的茶水間咖啡免費，因而無須付錢。',
    23:'directly with clients 修飾 front office 的工作。|compliance 一段說其職能是確保遵守規則。|payments 和 settlements 屬 back office 的營運工作。|hires and trains 是 human resources 的職責。|report to 表直屬上司，職位是 head of settlements。|她向交收主管匯報，而交收在文中屬後勤，兩項線索推出結論。|提過法律及 IT 團隊，沒有比較人數。',
    24:'讀到電話沒有表情線索、對話又快，兩項因素解釋難度。|開首指引用姓名及公司來表明身分。|聽不清時先明說，禮貌要求重複。|留言要讓人知道誰打來、怎樣回電和打來的目的。|get easier with practice 指愈練愈容易。|從開場、澄清到留言都屬實際電話技巧。|Ben 建議事前準備，與不必準備的說法相反。',
    25:'in advance 表提前；時間量是 a few days。|多個 slots 是供對方選擇。|時間 agreed 之後才送出 calendar invite。|the day before 說的是提醒的時機。|已知會遲五分鐘時應先發訊息。|re- 有重新安排的意思；reschedule 是把會面改至另一個時間。|文本把視像連結列作邀請可以附上的資料。',
    26:'直接祈使語欠缺緩和語，可能顯得不客氣。|Could you 開頭加 please 是文本示範的請求。|Sorry to bother you 適用於提出請求前。|appreciate it 用於有人幫忙後表謝意。|她發現同事回應變得更親切。|opens doors 是比喻，指增加合作或建立關係的機會。|文本沒有交代她從入職哪一週開始使用。',
    27:'thousand、million、billion 每組相差一千。|十個萬為 10 × 10,000，讀 a hundred thousand。|小數點後 25 要逐位讀 two five。|百分點用兩個百分率相減：5% 減 4% 是 1 個百分點。|100 bps 等於一個百分點，所以 1 bp 等於 0.01 個百分點。|數字分組、小數及基點都用來提高金融溝通的準確度。|文中 a hundred million 是一億；ten million 是一千萬。',
    28:'reports 對應的是 English；其他場合的語言不等同文件語言。|她沒有假裝聽懂，而是請來電者放慢。|by Friday 表到星期五時，more confident 說心態轉變。|文件、電話和同事互動都在描述入職第一週。|Wednesday 是文中首次以英文接電話的日子。',
    29:'文首直接引述的是 Could you tell me a little about yourself?。|全文生平不等於能支持職位的背景，文中把前者列作錯誤。|about one minute 是建議長度。|順序是現在、過去、未來。|first impression 解釋了為何開頭一分鐘重要。|段落以如何回答同一開場題組織。|文中沒有提供香港面試使用英文的比例。',
    30:'official languages 一句並列 Chinese and English。|商務場景列出 emails、contracts、reports。|Octopus 是文中說的公共交通常用付款方式。|地理、語言、交通和貨幣合起來是香港概覽。|文本把港元掛鈎的貨幣說成美元，與 renminbi 不符。',
    31:'完成式把以前開始的經驗連到現在談論的資格。|for six years 表從過去延續至現在的期間，依文中語境仍在該行業。|in 2019 是已完結的時間點；joined 用一般過去時。|可查核的數字和結果說明做了甚麼及影響。|面試官要判斷舊經驗會怎樣用在應徵的工作。|時態、成果和職位相關性都用來說清工作經歷。|文中主張給數字及成果，勝過籠統說經驗豐富。',
    32:'收件者每天收到很多郵件，快速讀到重點有助處理。|開首先說來意，令讀者知道為何收到這封郵件。|附檔須在正文提到，讓收件者知道要找甚麼。|寄前核對收件人、附件和拼字；三項都要選中。|revert 在部分香港電郵用作 reply；對外直接用 reply 較清楚。|Q3 report 交代主題，by Friday 交代期限。|文章沒有比較有附件和沒附件的回覆速度。',
    33:'even if 常用來表示即使某條件成立，主要行動仍照常。|開場順序是歡迎，然後說目的。|預先說限時可控制每一項議程所佔的時間。|note-taker 負責把紀錄和待辦寫下來。|最後的次序是重述決定並核對後續工作。|從開會、議程到總結，文本是給主持人的程序。|文中指示開會前先指派 note-taker。',
    34:'文章說同事可能把沉默解讀為沒有意見。|第一個 P 是 Point，用來先說主張；末尾 P 用來重申。|例子把一月份安排連到客戶通常檢視投資組合的時段。|in my view 標示個人判斷，語氣仍然有主見。|數字與回饋為意見提供可檢查的依據。|從會議參與和表達意見的建議可推知主動分享想法受重視。|PREP 的順序先 Reason 再 Example，題目倒轉了次序。',
    35:'會議摘要把客戶數增長和網上開戶服務相連。|now 指目前獲准聘用的人數，不能把將來可能增加的人手計入。|合規培訓的限期是 30 November。|一封電郵回顧討論、決定及下一步，功能是會後摘要。|知道招聘人數，仍不知道新人開始上班的月份。',
    36:'不同觀點讓團隊檢查更多選項，有助決策。|首先承認自己聽懂對方理由，然後才轉到異議。|第三步給另一個選項，或問問題推進討論。|sales fell 能指向可核實資料，避免對人作負面評價。|目標是共同找到可行方案，雙方都可以參與。|整篇由承認、提出異議和合作找解法構成。|文章沒有比較電郵與開會表達異議的禮貌程度。',
    37:'入職第一天的文件是 code of conduct，指行為守則。|mustn’t 描述禁止外傳的對象，這裏是客戶資料。|個人買賣有時要先取得 approval，即批准。|mandatory 是強制，文中列出反洗錢及資料私隱。|拿不準規定時，指向主管或合規團隊查證。|prohibited 表禁止，強度高於不建議。|文中把部分課程標示為 optional，故說有些課程選修成立。',
    38:'首段提醒金融人員不能聲稱可完美預測市場。|might 將內容標記為可能，保留未發生的空間。|文中把適當措辭和避免暗示保證回報連起來。|best case 限定情況，could 和 about 都保留不確定性。|文章把誠實交代不確定性與建立長期信任相連。|例子集中於解釋可能性和回報風險，讓客戶形成合理預期。|might 指可能，文中的語氣梯度不等於 almost sure。',
    39:'1 月的起點為 100 元。|peaked 指達到最高位，日期和數字是五月、150 元。|假設情境已把新規則列為原因。|sharply 表變動突然或幅度大；rose、fell 等動詞才表明方向。|文章說原因是聽眾較容易記住的資訊，前提是有足夠證據。|between 給出上下界，fluctuated 表在區間內來回波動。|年底 135 元高於年初 100 元，即使年中曾下跌。',
    40:'mortgage 的用途與期限在定義句：長期借款以購買物業。|down payment 是買家先付的部分；其餘由貸款等方式支付。|按文章描述，銀行審查能力與監管要求有關。|對會因利率調整的按揭，利率上升可提高供款；留意題目問通常情形。|比較三項：利率、費用及提前還款成本。|文中稱按揭常是家庭金額重大的決定，因此需要清楚解釋。|文中提及兩種定價方式，但沒有給同期數字證明哪種較低。',
    41:'文中以 HKEX 指經營香港證券交易所的集團。|上午持續交易為 9:30 至 12:00，與開市前及收市競價時段有別。|夜間消息未反映於本地上日價格，可能影響次日開市。|成交活躍可從高成交額看出；成交額本身無法指明情緒。|題目所指是普通定息債券；其他債券的票息設計可以不同。|長時間顯著下跌對應 bear market。|文中下午持續交易到四點，並非五點。',
    42:'utility bill 是文中所舉的住址證明。|current account 和日常付款配對，儲蓄戶口的用途不同。|低於規定結餘可能觸發費用，may 表示要看實際條款。|文章同時談準備文件、選擇戶口與留意收費。|文中提供網上開戶選項，一個例外已足以否定 always。',
    43:'開首把準時列為服務的第一步。|抵達時用姓名問候並有適當的握手招呼，是本文例子。|收入是私人事項，文中把它列為不適合的話題。|介紹同事時提供名字和負責角色，讓客戶知道應問誰。|文末說信任最有價值，並以細節建立。|準時、問候及介紹等都用來建立信任。|文中以三點會議為例，建議提前幾分鐘準備好。',
    44:'文章先指出介紹文件太長、詞彙又難。|四步依次為定義、特點、好處和風險。|例子的定期存款在約定期限內鎖定；提早取出須留意條款。|文中強調客戶最想知道產品如何影響自己的需要。|波動較大的基金不一定提供客戶仰賴的穩定收入。|early 表提早；redeem 在此指按產品規則贖回。|文章給了兩年期限，未給最低存款額。',
    45:'文章開首說妥善處理可以恢復甚至提高客戶忠誠度。|do not 明確反對爭辯及把責任推給別的部門。|finally 引入第四步：給時間並遵守承諾。|需要較久時，編號方便追蹤，定時更新讓客戶知道進度。|文中在銀行未能解決的情況下提及金融糾紛調解中心。|四步都服務同一目的：妥善回應投訴、修復信任。|do not ... blame 與將錯歸給另一部門的做法相反。',
    46:'first 指先準備，包括了解能讓到哪一步。|客戶說的價格問題有時只是表面，聆聽有助找出真正關注。|if 連接雙方交換的條件，使每項讓步有相應承諾。|專責顧問及研究報告是價格以外的服務。|文中以雙方有所得與維持關係作成功標準。|concession 是向對方讓出的一項條件，以促成協議。|事先知道可提供的最低費用，是掌握談判底線的一例。',
    47:'文中將完成、未完成和期限風險並列為主管最想知道的三點。|have completed、haven’t finished yet 都是現在完成式，指出目前狀態。|提早曝光問題，並給處理方案。|週二預警比週五突發消息多給主管處理時間。|amber 像交通燈中間一級，指有風險。|slip to Monday 在進度語境指延到週一。|文章沒有比較主管喜歡書面還是口頭彙報。',
    48:'只回答 yes 無法區別候選人，例子才表明實際做法。|預見延誤時提早告知，以便團隊調整。|反饋需保持禮貌並提出可採取的建議。|share the credit 表把共同成果歸給團隊；可另外說明個人行動。|具體經歷可證明合作能力，比抽象自評更具說服力。|文中列合作行為，並說如何用例子在面試展示。|cover for 指同事休假時代為處理工作。',
    49:'charged twice 表同一次交易被扣了兩次。|Amy 先道歉，然後查帳；留意 first。|問題處理後，何先生向銀行轉入更多錢。|迅速排解並翌日覆核支持信任增加，不能只選其中一步。|查帳後找到重複收費，故題目陳述成立。',
    50:'fixed pattern 表可依可預先練習的開場結構。|問候完先簡短介紹自己；其後才提供簡報結構。|divided into three parts 在提示接下來的分段。|hook 是吸引注意的問題或意外數字。|放慢並與觀眾互動，可令開場清楚自然。|不依賴筆記能讓講者直視觀眾，維持信心。|文章把開場所需結構說成較容易準備，與 hardest 相反。',
    51:'第一步說明圖表描述哪個指標，必要時交代軸或顏色。|第二步抓最重要的走向，其他數據只選能支持主旨的。|逐項朗讀投影片不等於解讀。|隨時間變動對應 line graph；類別比較通常用 bar chart。|簡單設計配單一明確訊息，有助讀者抓重點。|respectively 按前項順序對應：保險 30%，貸款 25%。|例子只給 2026 年的產品佔比，沒有 2025 年總收入可比較。',
    52:'問答讓主管或客戶檢查講者對數字和理由的理解。|致謝後短暫停頓，為組織回答爭取時間。|資料不足時應承認和查證，不能猜數字。|rather not speculate 拒絕猜測；based on current data 指出可說的根據。|沉著處理追問顯示信心與專業。|覆述問題有助確定自己理解的是對方真正想問的內容。|超出範圍時，文章給了稍後再談的做法。',
    53:'文中把行業人脈與經推薦而招聘的機會連起來。|What brings you here tonight? 邀請對方簡單說來場原因。|about ten minutes 是建議長度，留意不是停留整晚的時間。|按照文中情境，雙手交接名片。|within two days 指在兩天以內跟進。|collecting cards 是表面數量；文章以有持續互動的關係為重點。|本文建議把名牌戴在右邊，與左邊相反。',
    54:'within minutes 強調回覆常很快；這是本文情境的描述。|formal documents 對應 English；口頭場合可能不同。|已婚同事及主管是本文所列會派利是的人。|a quarter past three 等於 3:15。|私下談、保持禮貌可減少尷尬。|face 在此指別人面前的尊嚴及聲譽。|本文提及春茗習慣，沒有交代誰付費。',
    55:'Know Your Customer 是第一次展開 KYC 縮寫時所用的全名。|owns or controls 說明查的是能實際擁有或控制的自然人。|enhanced 表加強；文本把它用於較高風險客戶。|向外呈報的機構是 Joint Financial Intelligence Unit。|at least five years 是本文所列最低期間。|首段同時指出確認身分和了解資金來源兩項目的。|such as 後把高級政府官員列作 politically exposed persons 的例子。',
    56:'本文把同一句話混用兩種語言列作 code-switching 的例子。|英語是文中正式文件或正式溝通的主要用語。|簡短的 Noted, thanks 用來及時確認收到。|廣東話、英文和混用情況構成辦公室語言概覽。|文中沒有提供新員工一年內學會廣東話的比率。',
    57:'面試官經常聽到這句，因此不足以交代真實短處。|短 STAR 故事用情境、任務、行動和結果支持優點。|例子中的下降是 60%；時間區間另計。|所選弱項應可改善，亦不妨礙工作核心能力。|先識別自己的不足，再主動改善，展示兩項特質。|百分比和三個月共同讓結果可量度。|文章把 perfectionist 當常見弱答，並建議以真實弱點及改善計劃代替。',
    58:'Tell me about a time when… 要求舉一件往事。|had 加過去分詞可把早於主要故事時間的事說清楚。|文章給出的常見目標約一分半鐘。|I 能讓面試官分辨候選人的個人行動和團隊結果。|同一例子可從分工、困難、溝通等角度回答不同題目。|文本重點是用清楚的故事回答行為題。|文本講了項目，未交代候選人其後獲升職。',
    59:'有準備的反問可展示你研究過職位並有興趣。|準備四或五條，現場只選時間容許的數量。|本文建議薪酬及花紅留待較後輪次。|了解下一步表現專業，也方便候選人安排。|約三個月是本文給的常見例子；around 表近似。|probation 是剛入職的試用期。|文章明確建議按時間選兩三條問。',
    60:'文章給出面試官的用意：以先前行為作為未來表現的參考。|I 指出個人責任；團隊結果仍可用 we。|文中建議約一至兩分鐘以涵蓋四部分。|predictor 是可拿來預測將來的資料或線索。|STAR 先有 Action，再說 Result，題目把兩者倒置。',
    61:'文章開首先了解客戶的儲蓄目的和期限。|文中以 about six months of living expenses 作示例；要讀清基數是生活開支。|文章列出承受風險意願、投資經驗及財務狀況。|asset allocation 描述整個組合的配置，文中將它置於個別選股之前。|市場走勢改變各資產所佔比例，重新平衡用來調整比例。|文章跟著客戶目標、期限、風險和配置走完規劃步驟。|在本文的例子中，八年被歸為中期；二十五年的退休目標屬長期。',
    62:'policyholder 是持有並付保費的人，可與受保人不同。|sum assured 是某項保障約定的金額，實際付款仍須符合條款。|rider 是加在基本保單上的額外保障，如危疾。|提早退保時，退保價值可能低於歷來所交保費。|冷靜期讓新保單持有人按條款覆核及取消，退款亦須看合約。|開首說很多人在未完全理解時簽約，故需要清楚解釋。|文章把危疾和意外列為附加保障的例子，沒有比較成本。',
    63:'資金來源一段特別提及香港以外投資者與中國內地。|先釐定目標，再建構分散組合，是文本描述的兩個工作部分。|文中列出解釋風險和查核適合性兩項要求。|首段說財富管理中心的地位，後面解釋顧問工作。|文中沒有提出見客的固定頻率。',
    64:'市價指示講求執行，快市的執行價可偏離看到的價，稱 slippage。|限價給買入上限或賣出下限；可接受價格並不保證成交。|1,000 是 500 的兩手，符合文中正常整手例子。|spread 是 bid 和 ask 的價差。|在本文 T+2 的例子，T 是交易日，後兩個交易日完成交收。|整篇跟隨落盤、執行、成本及交收的順序。|文中普通股票交易例子列出佣金亦有印花稅。',
    65:'outperform 的比較對象是 benchmark，即預設指標。|主動管理投入研究和選擇持倉，文中以此說明較高收費。|留意 after fees：比較的是扣費後表現。|策略、主要持倉、費用率及往績四項都在基金概覽段落。|單一行業的分散程度較低，行業波動時容易受影響。|作者讓兩類基金在組合中分工，並未把整個組合限於一類。|文章把較低收費列為被動基金常見特點；題句反轉了比較。',
    66:'sponsor 協助上市準備及與交易所聯絡。|prospectus 對外描述招股企業、業務和風險。|lock-up 是一定期間內限制出售，本文例子為六個月。|book building 先收集需求，並用需求等資訊訂價。|文末把上市後公司表現視為較長期的考驗。|從準備、招股到上市後，文章說明上市主要流程。|約六個月的出售限制正是本文 lock-up 所描述。',
    67:'本文說的是香港上市股權發行人的年度及中期報告。|文中比較同一口徑的成本、收入與利潤率；成本佔比上升時利潤率會降。|較高債務風險在借款利率上升時更值得留意。|利潤按會計規則入帳，現金流記錄現金變動，兩者可交叉核對。|warning 是預先提醒本期業績可能有重大差異；本文例子是大幅轉差。|兩個走勢不一，提示要檢查營運資金及其他原因，單憑落差不能定因。|文章用 start with 介紹損益表，finally 才讀管理層討論。',
    68:'credit 在此指貸出資金或交易對手履約相關的風險。|系統失靈涉及營運流程和系統，屬 operational risk。|集中於一個行業時，同一衝擊可影響很多持倉。|stress test 是在嚴峻假設下測試影響。|業務、風險／合規、內部審計分屬三道防線。|文章列舉多種風險及控制，每種例子服務於辨識與管理主旨。|文中解釋風險分類，沒有比較兩類損失的總額。',
    69:'文中把利率間的關係連到港元對美元的聯繫匯率。|often 保留其他因素；貸款成本轉高時物業活動可能減弱。|文中說內地放緩可經由貿易和訪港人數傳導。|關稅增加的情況下，例子是經港口及機場的貨量減少。|重點在用語言指出經濟因素如何連成因果鏈。|due to 引出原因，which led to 接上下一層結果。|旅遊在列出的香港經濟範疇之中。',
    70:'since 後的 1983 是制度開始年份。|上下界為每美元 7.75 至 7.85 港元；留意報價方向。|tend to 表示方向上的傾向，幅度和速度要看本地資金市場。|若香港利率變動傳到浮息按揭，業主供款便可能改變。|聯繫匯率描述匯率機制，文中沒有提供市民儲蓄幣別分布。',
    71:'本文以即時轉帳為核心功能，舉手機號碼和二維碼為例。|operate without branches 描述這些服務商的模式。|文中把簡單問答、驗文件及偵測欺詐列作自動化用途。|安全一段特別提及雙重認證。|末段把人工建議同快速簡單的數碼體驗合在一起。|前句提出要有數碼技能，後句交代客戶為何仍同時重視人及速度。|2018 是轉數快例子的年份；首批虛擬銀行牌照是本文的 2019。',
    72:'四項依次是發生甚麼、原因、前景和觀點。|例子把情緒改善連到低於預期的美國通脹。|definitely 和 guaranteed 語氣絕對，本文建議用有保留的措辭。|例如業績期或央行會議，均可能引發市場調整。|文章區分一般評論與個人建議，並提醒有投資風險。|headwind 阻礙進展，tailwind 讓進展更順利。|例子中的立場明確用 cautious 描述地產。',
    73:'safe 對不同人可有不同含義；需要問清楚客戶在意甚麼風險。|paraphrase 保留原意，換成自己的說法以確認理解。|文章在會議結束前安排口頭總結，方便即時修正。|客戶希望和太太討論時，文中提議邀她參加下一次會議。|書面記下要點，減少雙方日後記憶不一致。|以非母語溝通時，確認措辭和理解可減少誤會。|文中有多個誤會例子，沒有統計最多是否收費問題。',
    74:'文章從銀行角度說明多項服務可增加收入。|needs-based 先找客戶真實問題，再判斷產品能否解決。|新生兒及置業等變化可能帶來新目標與風險。|文末的封閉問句提供清楚的接受或拒絕選項。|現有客戶主動轉介代表已有信任，文中視為最佳。|按揭造成持續還款責任，因而可問家人是否需要保障。|文章起手建議開放式問題，結尾才用封閉式問題。',
    75:'看不見肢體訊號且可能聽不清，兩者增加理解負荷。|會前準備兩件事：閱讀議程和測試連線。|mute 可防止背景聲進入通話。|本文明言要求重複屬正常，包括母語者。|先口頭核對自己的待辦，會後再用電郵留下記錄。|會前、通話中和會後的做法都讓電話會議更易處理。|文中建議提前兩分鐘加入。',
    76:'主管可用時間有限，說太久背景容易失去注意。|BLUF 逐字是 Bottom Line Up Front，將最重要一句移到開首。|例句給的需要是為客戶的折扣取得批准。|文章要求一開始就交代問題並說明已採取的行動。|escalate 表把超出權限的事項交給有權處理的人。|十秒的說法用來顯示請求早已說出。|知悉有競爭對手，仍不代表客戶已經搬走資金。',
    77:'首段解開 BLUF 的四個字。|建議用結論或請求開場；理由和細節排後。|對需要迅速決策的聽眾，背景太長會使他們不耐煩。|本文討論一種先交代背景的表達方式，主要差異是資訊排序。|文末直接指出 BLUF 有助縮短電郵。',
    78:'文章把所討論的三種說服方式追溯到 Aristotle。|題目問沒有列為建立可信度的一項；保證高回報不在所列做法內。|第二句用資料作證據，可比單獨說 very good 更具體。|文中以子女未來、退休及安心為例，說明真實關切。|結果以雙贏、誠實和信任為目標。|把可能結果連到客戶重視的事情，可以增強實例說服力。|古希臘的時間距今遠多於二百年，與例文不符。',
    79:'文章指出客戶可能更在意知情和信任是否受損。|early 的意思是主動聯絡，在客戶從外部先得知之前。|文本不允許承諾某個日期前基金會回升。|例子列出 hold、rebalance 或 add 等可能方案。|若屬己方問題，文本要求承認並負責處理。|提早說、同理心、事實及下一步是同一個溝通流程。|有提基金類型，沒有說管理機構與顧問屬同一銀行。',
    80:'ESG 每個字母代表一個範疇；G 對應 governance。|工作條件牽涉對員工及社會的影響，屬 S。|依文章所述，ESG 報告是上市公司披露的一部分。|exclusion 表從可投資範圍剔除某些行業。|宣傳比實際表現更環保是 greenwashing。|支持者用 ESG 找可能在長期顯現的風險。|文中把清潔交通列作政府綠債的例子。',
    81:'文章把銀行監督交給 HKMA，證券市場等另有職責分工。|文中把誠信、能力和財務穩健用作 fit and proper 的要點。|Type 4 在本文對應 advising on securities。|HKEX 是營運交易所的上市公司；與監管機構職能有別。|Connect 帶來香港及內地之間的跨境投資渠道。|文章按機構分述工作，重點是各自監督及營運的範圍。|文章明確區分 HKEX 作為市場營運方與 SFC 作為法定監管機構。',
    82:'文章以三十秒形容社交場合做出第一印象的機會。|hook 的功能是讓聽眾願意繼續聽。|例子把雙語能力和兩個市場的了解連為可提供的價值。|自然流暢比像背稿更適合真正對話。|within two days 包括兩天內的時間。|call to action 是講完後提出下一步，如交換聯絡資料。|文中建議因聽眾不同，為潛在客戶和僱主準備不同版本。',
    83:'題目同時檢查求職動機、資料準備和匹配度。|名氣和薪酬能用在很多公司，沒有展示你研究過此職位。|建議結構先公司、再職位、最後你的貢獻。|承認學習曲線，再用可驗證的行動說明如何改善。|末段給出五年後想做甚麼的追問。|舉練習方法與持續行動，顯示候選人願意改善。|文本說這題常見，但沒有鎖定為第一題。',
    84:'G 代表 governance，即企業管治。|將真實環保程度誇大是本文對 greenwashing 的定義。|以獨立資料及評級與公司報告交叉核對。|環境、社會及管治的例子用來解釋金融求職者為何要懂 ESG。|文中舉政府發行的例子，但沒有給出政府佔大多數的資料。',
    85:'開首重述目標，可以讓客戶確認你聽到的需要。|期望回報旁要交代不利情境及假設，讓客戶看到可能損失。|隱藏成本可破壞信任；清楚列出收費類別。|先問客戶用甚麼作比較，再說各項費用對應的價值。|文中將核實資金來源和簽署文件列入開戶程序。|末句把沒有被施壓的感受與較持久的合作關係相連。|例子中債券 60%、股票 40%，所以債券比例較高。',
    86:'主持人要守住議題和確保有決定紀錄。|park it 表暫擱議題；有時間才 circle back。|take it offline 是稍後由相關人士另外談。|不能形成共識時，舉手表決是文中提出的一種方法。|每項待辦用 owner 指人，用 deadline 指限期。|主持人主動邀請較安靜的同事發言，可免少數人壟斷。|文中安排他人做 note-taker，未要求主持人親自寫會議紀錄。',
    87:'商務聚餐先建立信任和了解彼此，工作可以稍後再談。|主賓安排前宜問飲食要求。|初次用餐時，politics 是文本建議避免的話題。|after the main dishes 標出工作話題通常出現的時點。|next time is my treat 是回應他人請客並表示下次由自己付。|涵蓋安排、餐桌對話及收尾，重點是商務用餐和閒談。|文章即使有菜式名，也沒有提供相對價錢。',
    88:'慣用語的意思往往不能從組成的字直接猜到。|up in the air 指結果尚未落實。|文章建議廣泛理解，實際使用時只挑合適的。|Keep me posted 用來請對方有新進展時通知。|國際團隊及客戶可能有不同語言背景，普通表達能減少誤會。|rule of thumb 是方便使用的經驗準則，可有例外。|back to square one 用桌遊起點比喻要從頭再來。',
    89:'文章列出可清楚溝通、處理客戶和願意學習的能力。|R 是 Result，也就是說明行動帶來的結果。|rephrase 表用另一種說法，遇到不明白可禮貌請對方重述。|文章建議放慢、清楚說，讓人聽出重點。|面試後建議於當日致謝。|故事展示如何從情況與行動講到可說明的結果。|文中說面試看溝通與潛力，並未要求英文完美。',
    90:'文中用參加活動、讀新聞和與同事交談示範實際用英文。|fluency comes from use 把流利連到持續實際使用。|once a week 指錄音的頻率。|整段由課程結束帶到未來的真實應用和自我檢查。|本文寫 every morning，題目的 every evening 把時間改了。',
  };

  const documents = {
    doc01:'收款行要求補充資料，而要求未轉交，兩個環節共同造成延誤。|要同時保留條件（因延誤收費）、幣別（AUD）及上限（500）。|on hold 描述暫停處理，仍可能在補齊資料後繼續。|應承諾的範圍由主管批准，其他事項要先核實。|時間線把指示與款項離開 ABC Bank 放在同一天，入帳是另一件事。',
    doc02:'看 minimum payment due 與到期日。HK$219.60 是最低還款，跟全額結餘不同。|該段逐項說明收費、利息及還款規則，功能是解釋月結單。|現金透支從提取日起計息；上期結餘全數還清也不改變這項條款。|whichever is higher 要比較兩個數字並用較大的作準。|restaurant bill 屬購物款項；依本例條款到期前全額還款可保留免息。',
    doc03:'management fee 是基金管理費欄，1.10% 以每年計，勿與其他收費混淆。|投資目標包含提供收益、長期增長及投資亞洲債券三項。|2022 年的負回報證明即使是債券基金也可明顯下跌。|out of capital 表示股息可來自投入資本，單看派息不能等同投資盈利。|文本給了經理姓名，沒有提供管理債券基金的總年資。',
    doc04:'buyback 是公司回購自己的股票；對應 Harbourfront Bank。|市場摘要加開市前留意的股票，顯示文件是給投資者的晨報。|文中提出息差可能縮窄，這是一項機制和推測。|profit warning 在這份晨報指公司預期利潤大幅下跌。|net buyers 表示買入金額多於賣出，句中相符的是上一交易日的內地投資者。',
    doc05:'資格欄要求已具牌照，並列 IIQE 1、3、5 三卷。|wealthy clients 及銷售經驗界定招聘對象。|一年的候選人未達這職位通常要求，但文件另提可考慮較初級職位。|portfolio 在這裏指所管理的客戶組合。|文件區分優先考慮的普通話與必須具備的條件。',
    doc06:'文件以條款表明產品結構並列風險，目的在售前解釋。|觸發線是初始價的 102%，40 × 1.02 = 40.80；at or above 包括等於。|即使股價升很多，本文票據回報仍受票息所限。|physical delivery 指按條款收到相關股份，與現金交收不同。|風險部分明文說明這類票據不受存款保障計劃保障。',
    doc07:'議程、決定及帶負責人的待辦項目是會議紀錄的特徵。|預期資金集中於四位客戶，因此任何一位改變都可影響預測。|紀錄需要補強適合性依據，才可達到本例銀行的紀錄標準。|carried forward 代表未完成並轉到下一次追蹤。|文件記下缺席，沒有給他是去見客的原因。',
    doc08:'主旨是給前線員工辨認警號和按照合規渠道呈報的方法。|source of wealth 問整體財富如何累積；單一交易這筆錢來自哪裏是 source of funds。|本文以 tipping off 解釋為甚麼不能向客戶透露呈報。|pass-through 是款項快進快出，未見資金有合理停留。|案例列出的內部路徑把直屬主管放在呈交 MLRO 之前。',
    doc09:'截至 2026 年上半年的數據為主，再交代往後業務計劃。|找 profit attributable to shareholders 行，再讀 year-on-year 分欄：15.7%。|文中把利潤升幅較高連到毛利率改善及成本控制，而非單靠收入增加。|從除息日買入，這次股息屬於之前具資格的持有人。|公告給了業績與派息資料，沒有說公布當日股價走勢。',
    doc10:'文件先記客戶背景、風險資料，再解釋合適的配置。|風險評級標明 Level 3（Balanced）。|學費可能到期在先，七年鎖定期在後，因而有流動性不匹配。|capacity for loss 指客觀能負擔的虧損，和願意承受波動的程度有別。|投資經驗一節明寫沒有買過結構性產品。',
  };

  const revisions = {
    27:[['one basis point is 0.01 percent','one basis point is 0.01 percentage points']],
    39:[
      ['Adverbs such as slightly, steadily and sharply show the speed.','Adverbs such as slightly, steadily and sharply add detail about the size, pace or pattern of a change.'],
      ['Finally, always explain why the change happened.','Finally, explain the cause when you have evidence for it. Otherwise, describe what changed and say what still needs checking.']
    ],
    41:[
      ['the morning session runs','the morning continuous trading session runs'],
      ['High turnover usually means investors are active and confident.','High turnover indicates active trading. It can occur in a sell-off as well as in a rally.'],
      ['A bond pays a fixed coupon, and the investor gets the money back at maturity.','A fixed-rate bond pays a set coupon under its terms. Repayment at maturity depends on the issuer meeting its obligations.']
    ],
    62:[
      ['the amount the insurer will pay in the event of a claim','the amount specified for a benefit, subject to the policy terms'],
      ['Fortunately, there is a cooling-off period, usually 21 days, during which a new policyholder can cancel and get a refund.','For policies covered by Hong Kong’s cooling-off rules, policyholders generally have 21 calendar days to review and cancel. The count starts the day after the earlier delivery of the policy or the cooling-off notice. A market value adjustment may apply to the refund.']
    ],
    64:[
      ['the trade is executed straight away at the best available price, but in a fast market the final price may be different from the price on the screen','the order seeks immediate execution at available prices, but in a fast market the prices of actual fills may differ from the price on the screen'],
      ['The trade settles on T plus two, which means the shares and cash change hands two trading days later.','Under the T+2 cash-market settlement cycle used in this example, shares and cash are due to settle between the clearing house and the broker two settlement days after the trade. Customers should check their broker’s arrangements and the applicable cycle.']
    ],
    67:[
      ['Listed companies in Hong Kong publish an annual report and an interim report every year.','Hong Kong listed equity issuers publish annual and interim reports.'],
      ['Many experienced analysts say this is the most honest part of the report, because profits can be affected by accounting choices, but cash is harder to hide.','Profit reflects accounting recognition and estimates, while the cash flow statement tracks movements of cash. Comparing the two can raise questions about timing, working capital or one-off movements.']
    ],
    69:[['When the Fed raises rates, HIBOR tends to rise, mortgages become more expensive and the property market often cools.','When the Fed raises rates, there may be upward pressure on Hong Kong funding rates. If this feeds through to mortgage pricing, borrowing can become more expensive and the property market may cool.']],
    70:[['This affects mortgage payments, property prices and the stock market.','The timing and scale of any move depend on local funding conditions. Changes that feed through to mortgage rates can affect payments, and may influence property and stock prices.']],
    77:[['Many Chinese speakers prefer to explain the background first, which can make English-speaking listeners impatient.','Some teams are used to explaining the background first. In a time-limited update, this can make listeners impatient or leave too little time for the decision.']],
    81:[['Anyone who carries out a regulated activity, such as dealing in securities (Type 1) or advising on securities (Type 4), must be licensed. To get a licence, people normally pass a licensing exam, and they must remain fit and proper, which means honest, competent and financially sound. They also need to complete continuous professional development, or CPD, every year.','Dealing in securities (Type 1) and advising on securities (Type 4) are examples of regulated activities. Which licence, registration or exemption applies depends on who performs the activity and what they do. Fitness and properness include honesty, competence and financial soundness.']],
    83:[['I\'ve been studying English eight hours a day for three months.','I\'ve been recording client updates and asking a colleague to flag unclear numbers.']],
    85:[['Show the expected return, but also the worst case: \'In a bad year, the portfolio could fall about 10 percent.\'','Alongside any expected return, illustrate a downside scenario: \'If the assets in this example move as assumed, the portfolio could fall by around 10 percent. The actual loss could be larger.\'']],
    90:[['You have learned more than a thousand words, practised hundreds of sentences and spoken English every single day.','You can keep using the words, situations and strategies you have studied over the past 180 days.']]
  };

  const revisedQuestions = {
    27:[[4,'What does one basis point represent when comparing two rates?','0.01 percentage points']],
    39:[[3,'What can adverbs such as “sharply” add to a description of a trend?','The size or suddenness of the change']],
    41:[
      [1,'When does the morning continuous trading session run?','From half past nine to twelve'],
      [3,'What does high turnover on its own tell us?','Trading is active.'],
      [4,'What does a fixed-rate bond pay under its terms?','A fixed coupon']
    ],
    62:[[1,'What is the sum assured?','The amount specified for a benefit, subject to the policy terms']],
    64:[[4,'What does “T+2” mean in this settlement example?','Shares and cash are due to settle two settlement days after the trade.']],
    67:[[3,'Why compare the cash flow statement with the income statement?','They show cash movements and recognised profit, which can shed light on different issues.',['They measure identical amounts using the same rules.','The cash flow statement replaces the income statement.']]],
    77:[[3,'What can we infer about a background-first update in a short meeting?','The meeting may run out of time before the decision.',['Giving the background first always speeds up the decision.','A decision needs less time if the request is unclear.']]],
    83:[[5,'Why does the writer give an example of recording client updates?','To show honest, concrete action to improve a skill.']],
    85:[[1,'What should you show alongside an expected return?','A downside scenario and its assumptions.',['The best possible gain without any assumptions.','A promise that losses will stay below 10 per cent.']]],
    90:[
      [3,'What is the main message of the passage?','Keep using English in real situations after the course.'],
      [4,'True, false or not given? The writer recommends reading financial news in English in the evening instead of in the morning.','False']
    ]
  };

  const sources = {
    41:['港交所 · 證券交易時段','https://www.hkex.com.hk/en/Services/Trading-hours-and-Severe-Weather-Arrangements/Trading-Hours/Securities-Market?sc_lang=en'],
    62:['香港保險業監管局 · 保單條款與冷靜期','https://www.ia.org.hk/en/participating_policy/sales_process.html'],
    64:['港交所 · 香港現貨市場交收週期','https://www.hkex.com.hk/Services/Settlement-and-Depository/T1-Settlement-for-the-Hong-Kong-Cash-Market?sc_lang=en'],
    67:['港交所 · 上市股權發行人責任','https://www.hkex.com.hk/Listing/Explore-By-Role/Listed-Issuers/Equity-Securities?sc_lang=en'],
    69:['香港金融管理局 · 聯繫匯率運作','https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/how-does-the-lers-work'],
    70:['香港金融管理局 · 聯繫匯率制度','https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/'],
    81:['香港證監會 · 牌照與註冊','https://www.sfc.hk/en/Regulatory-functions/Intermediaries/Licensing/Do-you-need-a-licence-or-registration']
  };

  function apply(lessons, review, docs) {
    function add(reading, reasons) {
      if (!reasons) return;
      const notes = reasons.split('|');
      const originals = reading.q.filter(question => !question[5]);
      if (originals.length !== notes.length) {
        console.warn('[course] Reading feedback count mismatch', reading.t);
        return;
      }
      originals.forEach((question, index) => { question[5] = notes[index]; });
    }
    Object.entries(readings).forEach(([day, reasons]) => {
      const reading = lessons[day]?.read || review[day];
      for (const [original, change] of revisions[day] || []) {
        if (!reading.p.includes(original)) console.warn('[course] Original sentence missing', day, original);
        reading.p = reading.p.replace(original, change);
      }
      for (const [index, prompt, answer, distractors] of revisedQuestions[day] || []) {
        const question = reading.q[index];
        const correctOption = question[4] + 1;
        question[0] = prompt;
        question[correctOption] = answer;
        if (distractors) [1, 2, 3].filter(option => option !== correctOption)
          .forEach((option, i) => { question[option] = distractors[i]; });
      }
      reading.source = sources[day];
      add(reading, reasons);
    });
    docs.forEach(doc => add(doc, documents[doc.id]));
  }

  return { apply };
})();
