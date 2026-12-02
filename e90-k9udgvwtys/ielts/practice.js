function ieltsChoice(prompt, options, correct, evidence) {
  return { prompt, options, answers: [options[correct]], evidence };
}
function ieltsFill(prompt, answers, evidence) {
  return { prompt, answers, evidence };
}
function ieltsFact(prompt, correct, evidence) {
  return ieltsChoice(prompt, ['True', 'False', 'Not given'], correct, evidence);
}

const IELTS_LISTENING = [
  {
    id: 'appointments', title: 'L1 · 改期與確認', level: '初階', minutes: 8,
    instruction: '先看問題，再聽完整對話。填空按題目寫出所需資料。',
    script: [
      'Receptionist: Good morning. Riverside Language Centre. How can I help?',
      'Student: Hello. This is Mei Lau. I booked an English assessment on Tuesday at eleven thirty, but I have a meeting then.',
      'Receptionist: We have a place on Thursday at three forty-five. Would that work?',
      'Student: Yes, Thursday is fine. Is it still at the Kowloon centre?',
      'Receptionist: No, this one is at Harbour House, on the second floor. Use the west entrance.',
      'Student: Do I bring my passport?',
      'Receptionist: A photo ID is enough. Please bring a pen as well. The fee is one hundred and twenty Hong Kong dollars. You can pay by card when you arrive.',
      'Student: How long does the assessment take?',
      'Receptionist: About twenty-five minutes. Arrive ten minutes early. I’ll send the details by email this afternoon.'
    ],
    questions: [
      ieltsFill('Surname: ____ (one word)', ['Lau'], 'The caller introduces herself as Mei Lau.'),
      ieltsChoice('When was the original appointment?', ['Thursday', 'Tuesday', 'Friday'], 1, 'Tuesday at 11:30 is the booking she needs to change.'),
      ieltsChoice('When is the new appointment?', ['11:30', '3:30', '3:45'], 2, 'The receptionist offers Thursday at 3:45.'),
      ieltsFill('New location: ____ House (one word)', ['Harbour'], 'The new building is Harbour House.'),
      ieltsChoice('Which entrance should Mei use?', ['West', 'South', 'East'], 0, 'The receptionist specifies the west entrance.'),
      ieltsChoice('What document is required?', ['A passport only', 'Proof of address', 'A photo ID'], 2, 'Any photo ID is enough.'),
      ieltsFill('Bring a ____ to write with (one word).', ['pen'], 'The receptionist asks her to bring a pen.'),
      ieltsFill('Fee: HK$____ (a number).', ['120'], 'The receptionist says one hundred and twenty Hong Kong dollars.'),
      ieltsFill('Assessment duration: ____ minutes (a number).', ['25'], 'Twenty-five minutes is the assessment time; ten minutes is how early to arrive.'),
      ieltsChoice('How will the details be sent?', ['By text', 'By email', 'By post'], 1, 'The receptionist will email the details that afternoon.')
    ]
  },
  {
    id: 'library', title: 'L2 · 社區圖書館導覽', level: '職場銜接', minutes: 9,
    instruction: '留意改正的數字、路線、開放時間和例外情況。',
    script: [
      'Guide: Welcome to our temporary library. The original building is being repaired, so we will be here until the end of October.',
      'Guide: Most visitors enter through the station side. If you use the main doors, go past the information desk and turn right for the study room. The children’s area is on the left, opposite the café.',
      'Guide: The quiet room has fourteen desks. I know yesterday’s notice said forty, but that was the count for the old building. Here you can reserve a desk for up to two hours, and the first bookings are at nine fifteen.',
      'Guide: The printing service is beside the study room. Each visitor gets five free pages per day; after that it costs one dollar per page. Please ask for help at the desk if your card fails.',
      'Guide: On Saturday we normally close at six, but this week we will close at five for staff training. On Sunday the modern history group meets in the garden unless it rains. If it rains, go to the café, not the study room.',
      'Guide: Before you leave, please return any borrowed chargers. Books can be returned to the box outside the main doors at any hour.'
    ],
    questions: [
      ieltsFill('Temporary site is used until the end of ____ (one word).', ['October'], 'The tour opens by giving the end of October as the date.'),
      ieltsChoice('Where is the study room from the main doors?', ['Turn right after the desk', 'Turn left at the café', 'Next to the main doors'], 0, 'Walk past the desk, then turn right.'),
      ieltsChoice('What faces the children’s area?', ['The garden', 'The printing service', 'The café'], 2, 'The guide says the children’s area is opposite the café.'),
      ieltsFill('Number of quiet-room desks here: ____ (a number).', ['14'], 'Forty refers to the old building. Fourteen is the corrected number.'),
      ieltsFill('Maximum desk booking: ____ hours (a number).', ['2'], 'The desks can be reserved for up to two hours.'),
      ieltsChoice('When do desk bookings begin?', ['9:15', '9:00', '9:50'], 0, 'The first bookings are at nine fifteen.'),
      ieltsFill('Free printing allowance: ____ pages per day (a number).', ['5'], 'The first five pages are free.'),
      ieltsChoice('Why does the library close early this Saturday?', ['Building repairs', 'Staff training', 'A history event'], 1, 'This week it closes at five for staff training.'),
      ieltsChoice('Where does the history group meet if it rains?', ['The garden', 'The quiet room', 'The café'], 2, 'In the rain, the group meets in the café.'),
      ieltsChoice('What may be returned at any hour?', ['Books', 'Chargers', 'Desk cards'], 0, 'Only books are mentioned in the outside return-box instruction.')
    ]
  },
  {
    id: 'seminar', title: 'L3 · 學術討論與研究設計', level: 'Academic', minutes: 10,
    instruction: '聽出每位說話者的建議，留意「起初想法」與「最終選擇」的分別。',
    script: [
      'Tutor: Let’s plan your project on reusable cup stations. What is the main question?',
      'Rina: I wanted to ask if reusable cups are cheaper. But we won’t have access to reliable cleaning costs. I’d rather ask what stops students from returning them.',
      'Hugo: We could observe two cafés, one beside the sports centre and one near the law school. The sports café already has volunteers recording returns. The law café is easy to reach but does not record them.',
      'Tutor: Use the sports café for the pilot, then see whether you can compare with the second site. How will you contact students?',
      'Rina: A survey link printed on receipts. We can ask about where they live, how often they visit and whether the station is convenient.',
      'Hugo: Receipts won’t reach everyone. Can we also put a sign by the exit? And ask about walking distance instead of exact addresses.',
      'Tutor: Yes. Do not collect addresses. Keep the questionnaire anonymous. Offer no reward during the pilot, or you may attract a different group of respondents.',
      'Rina: I’ll test the questions on Friday. Hugo, can you make a diagram of the return point?',
      'Hugo: I can send a draft on Thursday afternoon. Can we request permission on Monday, then run the pilot for ten days?',
      'Tutor: Monday for permission is fine. For the pilot, make it seven days to include one weekend. Your final slide should explain which users your survey might have missed.'
    ],
    questions: [
      ieltsChoice('What is the final main research question?', ['How much cleaning costs', 'Why cups are not returned', 'Whether cups taste different'], 1, 'Rina rules out the cost question because cleaning data are unavailable.'),
      ieltsChoice('Which site is chosen for the pilot?', ['Both sites', 'The law café', 'The sports café'], 2, 'The tutor explicitly picks the sports café.'),
      ieltsChoice('What is already recorded at the sports café?', ['Cup returns', 'Sales revenue', 'Student addresses'], 0, 'Volunteers already record cup returns.'),
      ieltsChoice('How will the project reach people who may not read receipts?', ['A free cup', 'A sign near the exit', 'A class announcement'], 1, 'Hugo suggests using a sign by the exit too.'),
      ieltsFill('Ask about walking ____ instead of exact addresses (one word).', ['distance'], 'Walking distance is Hugo’s substitute for addresses.'),
      ieltsChoice('Why is there no reward in the pilot?', ['It might change the sample', 'The cafés have closed', 'The tutor cannot approve the questions'], 0, 'Rewards may attract a different group of respondents.'),
      ieltsChoice('What will Hugo draft?', ['An address list', 'The final presentation', 'A diagram'], 2, 'Rina asks Hugo to make a diagram of the return point.'),
      ieltsFill('Day to request permission: ____ (one word).', ['Monday'], 'The tutor confirms Monday.'),
      ieltsFill('Final pilot length: ____ days (a number).', ['7'], 'Ten was proposed, but seven was agreed.'),
      ieltsChoice('What belongs on the final slide?', ['The exact cleaning bill', 'People the survey may have missed', 'A map of participants’ homes'], 1, 'The tutor asks the team to identify users possibly omitted by its approach.')
    ]
  },
  {
    id: 'heat', title: 'L4 · 城市夜間降溫講座', level: '進階', minutes: 10,
    instruction: '按講座順序做筆記。留意正在測量的量、對照方法、限制和政策含義。',
    script: [
      'Lecturer: Today we will examine why some streets stay warmer at night than others. During the day, buildings and roads store energy. After sunset they slowly release it. This delay matters because residents may get little relief from high daytime temperatures.',
      'Lecturer: Our team compared six streets, three with a dense canopy of trees and three with very few trees. To make the comparison fair, we selected streets of similar width. We measured the temperature of the air at one and a half metres above the pavement, rather than the temperature of the pavement itself.',
      'Lecturer: The headline number may surprise you. In the early evening, the streets with more trees were about one point two degrees cooler. Just before dawn, the difference shrank to zero point three. We did not collect data during heavy rain, when our portable equipment was moved indoors.',
      'Lecturer: Should the city simply plant more trees everywhere? A narrow street with very tall buildings may already receive considerable shade. It is also important that the canopy does not entirely block the movement of air. In broad streets close to schools, however, shade can benefit people who wait outdoors at predictable times.',
      'Lecturer: Next year we will add information on humidity and wind. We also want to use interviews to discover when residents feel most uncomfortable. Thermometers can tell us about the street, but they cannot tell us which people are worst affected.',
      'Lecturer: The practical lesson is to measure conditions in the locations and at the times that matter to users. If a city only records the warmest part of the day, it may miss the problems faced by night workers and by people whose homes retain heat.'
    ],
    questions: [
      ieltsChoice('Why can a street remain hot after sunset?', ['Roads release stored energy slowly', 'Trees stop growing after sunset', 'Traffic always doubles at night'], 0, 'The opening explains the delayed energy release from roads and buildings.'),
      ieltsFill('Total number of streets studied: ____ (a number).', ['6'], 'Three streets in each of the two groups makes six.'),
      ieltsFill('The streets were chosen to have similar ____ (one word).', ['width'], 'Street width was kept similar to improve comparability.'),
      ieltsChoice('What temperature did the team measure?', ['Building walls', 'Pavement surfaces', 'Air above the pavement'], 2, 'The lecturer contrasts air measurements with pavement measurements.'),
      ieltsFill('Early-evening difference: ____ degrees (a number).', ['1.2'], 'The early-evening difference was 1.2, compared with 0.3 before dawn.'),
      ieltsChoice('When were measurements omitted?', ['Before dawn', 'During heavy rain', 'In the evenings'], 1, 'In heavy rain the equipment was moved indoors.'),
      ieltsChoice('Where does the speaker identify a clear use for more shade?', ['Broad roads near schools', 'All narrow streets', 'Indoor car parks'], 0, 'The lecturer singles out broad streets near schools where people wait outside.'),
      ieltsFill('One planned variable alongside wind: ____ (one word).', ['humidity'], 'Humidity and wind will both be added next year.'),
      ieltsChoice('Why include interviews?', ['To calibrate thermometers', 'To measure pavement width', 'To learn when people feel uncomfortable'], 2, 'The interviews will capture residents’ experience.'),
      ieltsChoice('What problem can a midday-only measurement miss?', ['Sidewalk repairs', 'Night-time exposure', 'Planting costs'], 1, 'The conclusion names night workers and homes that retain heat.')
    ]
  }
];

const IELTS_READING = [
  {
    id: 'notice', title: 'R1 · 閱讀通知', level: '初階', minutes: 8, heading: 'A Saturday language class',
    passage: [
      'The beginners’ class starts on Saturday, 9 January. It takes place from 10:00 to 11:15 in Room 204. The centre opens at 9:30. Use the side entrance if the front door is still closed.',
      'You do not need to buy a textbook. The teacher will hand out a first-week worksheet. Please bring a notebook and arrive five minutes early. Water bottles are allowed, but food must stay in the café downstairs.',
      'If you cannot come, email the office by 5:00 p.m. on Friday. The office does not answer calls on Saturdays. Students who miss the first class may collect the worksheet on Monday, but the centre does not record its beginner classes.'
    ],
    questions: [
      ieltsFill('The class starts in the month of ____ (one word).', ['January'], 'The starting date is 9 January.'),
      ieltsFill('Room number: ____ (a number).', ['204'], 'The notice identifies Room 204.'),
      ieltsChoice('When does the centre open?', ['9:55', '9:30', '10:00'], 1, 'Opening time differs from the class start time.'),
      ieltsChoice('Which entrance is an alternative?', ['Car park', 'Café entrance', 'Side entrance'], 2, 'Use the side entrance if the front door is closed.'),
      ieltsFact('Learners must buy a textbook.', 1, 'No textbook purchase is needed.'),
      ieltsFill('Students should bring a ____ (one word).', ['notebook'], 'The teacher supplies the worksheet; students bring a notebook.'),
      ieltsFact('Water bottles are allowed in class.', 0, 'The notice allows water bottles and restricts food.'),
      ieltsChoice('How should an absent student contact the office?', ['By email', 'By telephone on Saturday', 'By leaving a note'], 0, 'Email the office before the Friday deadline.'),
      ieltsFill('Students can collect the missed worksheet on ____ (one word).', ['Monday'], 'The final paragraph gives Monday.'),
      ieltsFact('The teacher lived overseas before teaching at the centre.', 2, 'The teacher’s biography is absent.')
    ]
  },
  {
    id: 'handover', title: 'R2 · 郵件與行動項', level: '職場銜接', minutes: 10, heading: 'Handover: supplier briefing on Thursday',
    passage: [
      'Thursday’s supplier briefing will remain at 14:00, but it will now be online. Our visitor passes were still being processed on Tuesday, and waiting for them would put the briefing at risk. I will send the meeting link after our 11:30 operations call. The supplier has already accepted the change.',
      'Before 12:00 on Thursday, Lian should compare the new schedule with the signed order. Raj will check whether the supplier’s delivery quote includes installation. Avoid requesting a revised price until both checks are complete. The original price is valid until Friday. We may move delivery by up to one week without a fee if we notify the supplier at least two working days before delivery.',
      'During the first ten minutes, we will confirm the delivery address and access hours, then review the training plan. Do not share the spreadsheet marked “Internal draft”; read out only the approved dates. After the meeting, Raj will send a summary and mark unanswered questions as pending. I will ask our legal team separately about a clause on delayed deliveries.',
      'The supplier offered a second training session for the night shift. It remains optional and no one has approved the extra cost. Ask for the separate price during the call so that we can decide next week.'
    ],
    questions: [
      ieltsFact('The briefing has moved to a different time.', 1, 'It remains at 14:00; only the format changes.'),
      ieltsChoice('Why will the briefing be online?', ['The supplier rejects visits', 'The passes are still pending', 'The quoted price changed'], 1, 'The visitor passes had not been processed.'),
      ieltsFill('Lian checks the schedule against the signed ____ (one word).', ['order'], 'Lian compares it with the signed order.'),
      ieltsChoice('What must Raj check in the quote?', ['Night-shift training', 'Visitor passes', 'Installation'], 2, 'He checks whether installation is included.'),
      ieltsFill('Original price valid until ____ (one word).', ['Friday'], 'The original price is valid until Friday.'),
      ieltsFill('Minimum notice for free delay: ____ working days (a number).', ['2'], 'The instruction is at least two working days.'),
      ieltsChoice('How should participants handle the internal spreadsheet?', ['Read all its figures', 'Keep it off screen', 'Send it to the supplier'], 1, 'Only approved dates may be read out.'),
      ieltsFact('Raj will circulate the meeting summary.', 0, 'Raj is assigned the summary.'),
      ieltsFact('The night-shift training costs more than HK$1,000.', 2, 'A separate price is still needed.'),
      ieltsChoice('What will the writer check separately?', ['A delayed-delivery clause', 'The visitor list', 'The address'], 0, 'The writer will ask legal about delayed deliveries.')
    ]
  },
  {
    id: 'repairs', title: 'R3 · 維修、社區與證據', level: 'Academic', minutes: 16, heading: 'Can repair cafés change what a city throws away?',
    passage: [
      'A. A repair café is a regular meeting where volunteers help people fix objects, from lamps to bicycles. The practical benefit looks obvious: a working object stays out of the waste stream. Yet some owners would have repaired the items anyway, and others might never have disposed of them. Researchers who count every successful repair as waste prevented risk overstating the effect.',
      'B. Three cafés asked people what they would do if the service had not been available. Nearly half said they would buy another item. The team also telephoned guests six weeks later. A majority of repaired items were still in use, although small kitchen appliances failed more often than bicycles. The volunteers worked on different weekends, so their results cannot tell us whether one team was better at repairs.',
      'C. Some visitors arrived expecting a free repair and left knowing how to adjust a brake. A volunteer might perform a difficult step, then let a guest repeat a safer part. Visitors could not test equipment that might expose them to live electricity. The cafés gave teaching more attention during quiet sessions; crowded sessions prioritised reducing the queue.',
      'D. The city first considered paying organisers to meet attendance targets. It later chose to track returning visitors and how many items remained in use. A large crowd does not necessarily indicate lasting capability. A drawback was the work of following up. Organisers suggested sampling fewer guests in each round to keep evaluation affordable.',
      'E. A repair café alone cannot guarantee less waste. Some products are expensive to fix and some manufacturers do not supply parts. Even so, the trial suggests a modest, measurable benefit when assessed over time. The broader value may be the habit it encourages: asking whether an object can be repaired before seeking a replacement.'
    ],
    questions: [
      ieltsChoice('Which paragraph warns against counting every repair as waste prevented?', ['B', 'D', 'A'], 2, 'A explains what owners might have done without the café.'),
      ieltsChoice('Which paragraph describes supervised, hands-on learning?', ['C', 'B', 'E'], 0, 'C describes repeating a safer step.'),
      ieltsChoice('Which paragraph describes a change in evaluation?', ['E', 'D', 'A'], 1, 'D replaces attendance targets with follow-up measures.'),
      ieltsFact('Researchers contacted guests six weeks after the repair.', 0, 'B states the six-week phone follow-up.'),
      ieltsFact('Small kitchen appliances proved more reliable than bicycles.', 1, 'B says the appliances failed more often.'),
      ieltsFact('Most volunteers had formal electrical qualifications.', 2, 'The safety rules say nothing about qualifications.'),
      ieltsChoice('When was teaching given more attention?', ['Quieter sessions', 'Every morning', 'Crowded sessions'], 0, 'C contrasts quiet periods with queue management.'),
      ieltsFill('Organisers proposed following up with fewer ____ (one word from the text).', ['guests'], 'D proposes sampling fewer guests.'),
      ieltsChoice('What is the “broader value” in E?', ['Manufacturer support', 'A habit of considering repair', 'A large crowd'], 1, 'E identifies a longer-term decision-making habit.'),
      ieltsChoice('Which view best reflects the author?', ['Measurement is unnecessary', 'One project solves urban waste', 'The cafés may help; measure their effect carefully'], 2, 'Potential value, limitations and evaluation are developed throughout.')
    ]
  },
  {
    id: 'commute', title: 'R4 · 研究推論與作者立場', level: '進階', minutes: 18, heading: 'The office near the station',
    passage: [
      'A. When a company considers moving, average commute often dominates the discussion. The expectation is simple: an office near rail means shorter journeys. Yet an average can improve while some employees face longer trips. For someone collecting a child at a fixed hour, reliability may matter more than the mean.',
      'B. A team compared two offices using a model of morning travel. The nearest station was a major terminus, and the model treated departures as evenly spaced. In practice, trains arrived in clusters. A delay could leave platforms crowded until the next cluster. The team added time ranges instead of reporting one expected duration and found the station office less clearly advantageous.',
      'C. A trial asked 180 employees to try a route on a weekday. Some travelled directly; others combined the journey with school drop-off. Simpler trips had less variation even when longer. People changing from bus to rail often arrived earlier than needed because a missed connection carried a high cost. Weekend and overnight workers were outside the trial.',
      'D. A property consultant suggested flexible starts. This could reduce the pressure to arrive at one exact moment and spread demand across departures. The report agreed for flexible roles, but a service desk still needs trained staff when it opens. The policy’s effectiveness depends on the work as well as the transport network.',
      'E. The report recommended three measures: typical travel time, the time nine in ten can match or beat, and the share of employees likely to meet their required arrival time. A well-connected office might still be preferable. A company should know which staff gain, which lose and how it plans to address the difference.'
    ],
    questions: [
      ieltsChoice('Which paragraph challenges use of a single average?', ['B', 'A', 'D'], 1, 'A describes how averages hide longer journeys for some.'),
      ieltsFill('The first model assumed departures were spaced ____ (one word from the text).', ['evenly'], 'B states the trains were assumed to be evenly spaced.'),
      ieltsChoice('Why add time ranges?', ['To account for variability from clustered departures', 'To discount rail travellers', 'To favour the railway office'], 0, 'The first model understated variation.'),
      ieltsFact('Overnight staff took part in the trial.', 1, 'C specifically excludes overnight workers.'),
      ieltsFact('Some people allowed extra time in case they missed a connection.', 0, 'C explains early arrivals by the cost of a missed transfer.'),
      ieltsFact('The two sites were equally expensive to rent.', 2, 'The text provides no rental comparison.'),
      ieltsChoice('Who proposed flexible starts?', ['The participants', 'The service manager', 'A property consultant'], 2, 'D attributes this idea to a consultant.'),
      ieltsChoice('Why might flexible starts help a service desk less?', ['It needs trained staff at opening', 'Its staff cannot take trains', 'It opens only on weekends'], 0, 'The desk needs trained staff when it opens.'),
      ieltsFill('The report proposed ____ measures (a number).', ['3'], 'E sets out three different measures.'),
      ieltsChoice('What is the author’s main conclusion?', ['The railway office always loses', 'Use several measures and consider who is affected', 'Avoid measuring variable journeys'], 1, 'E asks for multiple measures and attention to who gains and loses.')
    ]
  }
];

const IELTS_WRITING = [
  {
    id: 'book', title: '確認約見', level: '初階短文', minutes: 8, words: 35,
    prompt: 'You can attend an English assessment on Thursday at 3:45 p.m. Write to the centre. Confirm the time, check the room and ask what you should bring.',
    plan: ['開頭說明來意。', '寫出星期和時間，再問地點和應帶物品。', '用簡短禮貌句子結尾。'],
    sample: ['Dear team, thank you for arranging my assessment. I can attend on Thursday at 3:45 p.m. Could you confirm the room number and tell me what I should bring? I look forward to hearing from you. Kind regards, Mei']
  },
  {
    id: 'handover', title: '會後跟進', level: '職場短文', minutes: 12, words: 80,
    prompt: 'Write a follow-up email. The team agreed to send a revised quote by Friday. Raj will check installation costs; Lian will confirm the delivery date. The optional training session is still undecided. Ask both colleagues to reply by Thursday noon.',
    plan: ['結論先行，說明這封郵件是為了甚麼。', '逐項寫清負責人、輸出和期限。', '區分已達成共識和仍待決定的事項。'],
    sample: ['Hi Raj and Lian, we agreed to send the revised quote by Friday. To keep that deadline, please reply by noon on Thursday. Raj, could you confirm whether installation costs are included? Lian, please check the delivery date against the signed order and flag any conflict. The optional training session is still under review, so please leave it out of the quote for now. I’ll combine your updates on Thursday afternoon and circulate a draft for a final check. Thank you.']
  },
  {
    id: 'payments', title: '支付方式變化', level: 'Academic Task 1 · 表格', minutes: 20, words: 150,
    prompt: 'The table shows how customers in one city paid for in-store purchases in 2015, 2020 and 2025. Summarise the information by selecting and reporting the main features and make comparisons where relevant.',
    table: [['Payment method (% of purchases)', '2015', '2020', '2025'], ['Cash', '68', '49', '31'], ['Debit or credit card', '29', '39', '42'], ['Mobile wallet', '3', '12', '27']],
    plan: ['先寫總覽：現金下降，另兩種上升；到 2025 年刷卡領先。', '選轉折、差距與變化幅度，清楚區分百分比和百分點。', '不要補寫表格沒有提供的原因。'],
    sample: [
      'The table compares the percentages of in-store purchases made by cash, card and mobile wallet in one city in 2015, 2020 and 2025.',
      'Overall, cash became much less common, while both non-cash methods gained ground. Card payments overtook cash to become the most frequent method by the end of the period. Mobile wallets remained the smallest category, though their share nearly caught up with cash.',
      'In 2015, cash accounted for 68% of purchases, more than twice the figure for cards, at 29%. The share paid in cash then fell by 19 percentage points over the next five years, before declining by a further 18 points to 31% in 2025. Cards rose more gradually, from 29% to 39% and finally 42%.',
      'Mobile wallets started from a very low base, representing just 3% of purchases in 2015. Their share grew to 12% in 2020 and more than doubled in the next five years, reaching 27% in 2025. At that point, mobile wallets trailed cash by only four percentage points.'
    ]
  },
  {
    id: 'process', title: '果汁罐回收流程', level: 'Academic Task 1 · 流程', minutes: 20, words: 150,
    prompt: 'The process below shows how used drink cans are collected and made into new cans. Summarise the main stages and make comparisons where relevant.',
    diagram: ['Households put used cans in bins', 'Trucks take cans to a sorting centre', 'Staff remove non-aluminium items', 'Aluminium is cleaned and crushed', 'Furnaces melt the crushed metal', 'Metal is rolled into sheets', 'New cans are made and supplied to drink producers'],
    plan: ['說明開始、結束及回收循環。', '可將收集／分類、加工／製造分成兩段。', '用被動式和表示順序的詞，避免加入不存在的步驟。'],
    sample: ['The process shows how aluminium drink cans are recovered and made into new containers for drink producers. Overall, it begins with household collection and ends with new cans returning to the supply chain. The used cans pass through sorting and preparation before the aluminium is melted and reshaped.', 'First, households place empty cans in collection bins. Trucks collect the contents and deliver them to a sorting centre, where non-aluminium items are removed. The aluminium cans are then cleaned and crushed. Up to this point the main aim is to separate and prepare the material for processing.', 'The crushed aluminium is subsequently heated in furnaces until it melts. After this, the metal is rolled into sheets, which are used to manufacture new cans. Finally, the finished cans are supplied to drink producers, bringing the material back into use. The early stages therefore deal with collecting and separating the used items, while the later stages transform the recovered metal into a new product.']
  },
  {
    id: 'travel', title: '四個地區的通勤時間', level: 'Academic Task 1 · 長條圖', minutes: 20, words: 150,
    prompt: 'The chart compares average one-way commute times in four districts in 2015 and 2025. Summarise the main features and make comparisons where relevant.',
    chart: { unit: 'Average one-way commute, minutes', series: ['2015', '2025'], rows: [
      ['North', 34, 46], ['East', 38, 40], ['South', 55, 43], ['West', 43, 43]
    ] },
    plan: ['總覽可寫：南區下降、北區上升，而且在兩個年份中最長的地區改變。', '比較東區小幅變化與西區持平。', '用分鐘寫變化，不推論原因。'],
    sample: ['Overall, the longest average commute shifted from the South to the North. The North and South saw opposing movements of equal size, while the figures for the East and West changed very little or not at all.', 'In 2015, commuters in the South spent an average of 55 minutes travelling one way, compared with only 34 minutes in the North. Over the decade, the southern figure dropped by 12 minutes, whereas the northern one rose by the same amount.']
  },
  {
    id: 'parks', title: '社區公園前後對照', level: 'Academic Task 1 · 地圖資料', minutes: 20, words: 150,
    prompt: 'The maps show a neighbourhood park in 2010 and now. Compare the layouts and summarise the principal changes.',
    maps: [
      ['2010', 'Car park', 'Small playground', 'Open lawn', 'Pond', 'Main entrance'],
      ['Now', 'Larger playground', 'Café and covered seating', 'Open lawn with paths', 'Pond and viewing deck', 'Entrance and bike racks']
    ],
    plan: ['概述保留項目與新增設施。', '按區域成組比較，地點要清楚。', '只推論圖中可以看出的變化。'],
    sample: ['Overall, the centre and eastern side kept their main features, while facilities at the north, west and south changed. The park gained more space for play, seating and cycling.', 'The car park in the north was replaced by a larger playground, while the site of the former playground on the western side now contains a café with covered seating. The pond remains in the east, but a viewing platform has been added.']
  },
  {
    id: 'remote', title: '居家與辦公室工作', level: 'Task 2 · 討論雙方與立場', minutes: 40, words: 250,
    prompt: 'Some people believe employees should be allowed to work from home whenever possible. Others prefer most work to take place in the office. Discuss both views and give your own opinion.',
    plan: ['公平解釋雙方，再明確表示你的立場。', '以具體例子解釋何時遠距較有效、何時面對面較有效。', '用結論回到立場及適用條件。'],
    sample: [
      'Whether employees should normally work at home depends mainly on the work they do. Working remotely can give people greater control over their time, while an office can make it easier to learn and coordinate. I favour allowing remote work where it is practical, while keeping some shared office time for tasks that benefit from it.',
      'The strongest case for working from home is that it removes the need to travel on days when a job requires long periods of concentration. For example, an analyst preparing a report can use an hour that would otherwise be spent commuting to check figures or read background material. Flexibility may also make it easier for employees with caring responsibilities to remain in work. These gains depend on having suitable equipment and a quiet place to work, however, which some employees lack.',
      'Supporters of office work emphasise opportunities to ask quick questions and observe colleagues. New staff, for instance, may learn more from watching a difficult customer enquiry being handled than from reading a checklist. Shared office time can also help when a team needs to resolve disagreements quickly. On the other hand, requiring attendance every day offers little benefit if colleagues spend most of that time in individual online meetings.',
      'In my view, employers should decide which activities genuinely require people to be together and organise shared days around those activities. This would preserve training and collaboration while allowing employees to work remotely when doing so is practical. A clear, role-based policy is more useful than requiring everyone to follow the same schedule.'
    ]
  },
  {
    id: 'transport', title: '公共交通投資', level: 'Task 2 · 同意或不同意', minutes: 40, words: 250,
    prompt: 'Governments should spend more on improving public transport than on building new roads. To what extent do you agree or disagree?',
    plan: ['清楚說明同意程度和適用條件。', '解釋交通需求、容量和較難服務的地方。', '以一個具體例子驗證主張，處理合理例外。'],
    sample: ['I largely agree that improving public transport deserves priority, especially where a growing city has little space for additional roads. The case is weaker in sparsely populated districts, where a reliable road network may be essential for access.', 'A more frequent train or bus can move more people along a congested route without requiring every traveller to use a car. Frequency matters because an infrequent service imposes a large penalty for missing a departure. In less dense areas, the same investment might be better spent on safe road connections and a modest feeder service.']
  },
  {
    id: 'shopping', title: '網購與社區商店', level: 'Task 2 · 優缺點與取捨', minutes: 40, words: 250,
    prompt: 'More people now buy everyday goods online rather than from neighbourhood shops. Do the advantages of this development outweigh the disadvantages?',
    plan: ['說清楚對誰的優缺點，設立比較標準。', '用可觀察的例子說明便利性或損失，如行動不便或步行可達。', '用理由解釋取捨，不只列出兩邊。'],
    sample: ['Online shopping offers convenience and a wider range of goods, especially to people who cannot easily travel. It can also weaken neighbourhood services that residents rely on. For that reason, I think the benefits outweigh the costs only where physical alternatives remain reasonably accessible.', 'A person recovering from surgery may be able to order essentials without arranging transport. By contrast, an older resident without reliable internet might depend on a nearby shop. These effects differ both in who experiences them and in whether a simple alternative exists.']
  },
  {
    id: 'waste', title: '食物浪費的成因與對策', level: 'Task 2 · 雙問', minutes: 40, words: 250,
    prompt: 'A great deal of food is thrown away by households and businesses. What are the main reasons for this, and what measures could reduce the problem?',
    plan: ['分別作答成因及措施，措施應回應你寫過的原因。', '比較家庭和商家面對的不同誘因。', '描述如何執行及可能限制。'],
    sample: ['Much food waste results from uncertainty. Households may shop before checking what they already have, while cafés may prepare extra items to avoid selling out. Measures should address these separate decisions.', 'Shops could offer smaller package sizes for short-lived products, while cafés could discount surplus near closing time. These steps reduce the cost of buying or preparing a more appropriate amount, though they work best when customers are informed early enough to act.']
  }
];

const IELTS_SPEAKING = [
  {id:'intro', title:'自我介紹與日常生活', level:'初階',
    part1:['Where do you live?', 'What do you usually do in the morning?', 'How do you practise English?'],
    cue:'Describe one place you often visit.',
    points:['where it is', 'when you go there', 'what you do there', 'why you like or dislike it'],
    part3:['Why do people choose to live near their workplaces?', 'How might cities help newcomers get to know their area?'],
    tip:'Part 1 先直接回應，再補一個原因。Part 2 可以按「地點 → 事情 → 感受」組織。'},
  {id:'learning', title:'學會一項有用技能', level:'Academic · 三部分',
    part1:['Do you prefer to study alone or with others?', 'What subject did you enjoy at school?', 'How do you organise study time?'],
    cue:'Describe a useful skill you learned outside school.',
    points:['what the skill was', 'how and why you learned it', 'what was difficult', 'how you use it now'],
    part3:['Which skills should schools prioritise?', 'How does access to technology affect who can learn?', 'How can employers tell whether a training programme works?'],
    tip:'Part 2 用一個具體轉折或錯誤發展故事；Part 3 說明機制和限制。'},
  {id:'public', title:'公共設施與城市決策', level:'進階 · 三部分',
    part1:['Do you often use public facilities?', 'What would you change about your neighbourhood?', 'How do you normally get around?'],
    cue:'Describe a public facility that could be improved.',
    points:['what it is and where it is', 'who uses it', 'what should change', 'why the improvement would matter'],
    part3:['How should cities choose which facilities to fund first?', 'Should users pay for some public services?', 'What evidence would show that a new facility has worked?'],
    tip:'評估公共設施時先給標準，再用例子支持；遇到追問時限定範圍。'},
  {id:'technology', title:'科技與日常選擇', level:'Academic · 三部分',
    part1:['What technology do you use every day?', 'Do you enjoy learning to use new devices?', 'When do you stop checking notifications?'],
    cue:'Describe a piece of technology that changed one of your habits.',
    points:['what it is', 'when you started using it', 'what changed', 'whether you would recommend it'],
    part3:['Who may be excluded when services move online?', 'How should businesses deal with that?', 'When might convenience reduce the quality of a service?'],
    tip:'講一個前後對照，然後由個人經驗過渡到更一般的人群與政策。'},
  {id:'team', title:'團隊合作與不同意見', level:'進階 · 三部分',
    part1:['Do you enjoy group work?', 'What makes a good colleague?', 'How often do you give feedback?'],
    cue:'Describe a time you solved a problem with someone else.',
    points:['what the problem was', 'who helped', 'what you did', 'what you learned from it'],
    part3:['Why do some organisations struggle to resolve disagreements?', 'Should team leaders make every final decision?', 'How might a diverse team improve its decisions?'],
    tip:'講清你做了甚麼。回答抽象問題時比較兩個情境，再指出你的結論。'},
  {id:'environment', title:'環境行為與政策', level:'進階 · 三部分',
    part1:['Do you often repair old items?', 'How do people recycle where you live?', 'Have your shopping habits changed?'],
    cue:'Describe a change that helped people waste less.',
    points:['what changed', 'who was involved', 'how it worked', 'why it was effective or ineffective'],
    part3:['Who should pay to make products easier to repair?', 'Why do people continue habits they know are wasteful?', 'How should cities evaluate a recycling campaign?'],
    tip:'避免只說 good 或 bad；具體指出降低了哪一種成本、誰受益及可能的反作用。'}
];

const IELTS_FINANCE = [
  {
    id:'intake', title:'開戶缺件與 KYC 交接', level:'營運／合規', minutes:12, words:80,
    prompt:'At 10:10, a business customer asks to activate an account before 3 p.m. A director’s ID and a current address document are missing. The file lists a shareholder at 26%; a draft document shows 24%. The reviewer can assess a complete file today but has not approved it.',
    writing:'Email the relationship manager. List the missing items, explain the ownership discrepancy and give a time for your next update.',
    speaking:'Give a 60-second handover to the reviewer. Answer: “Can I tell the client it will be ready by three?”',
    checks:['說清 26% 和 24% 的來源，兩個數都保留。','列出缺件和下一步負責人。','承諾更新時間，避免承諾啟用。'],
    sample:['Activation by 3 p.m. is unconfirmed. We still need the director’s ID and current proof of address. Please also send the latest verified ownership record: the file shows 26%, while the draft shows 24%. I will check the complete pack with the reviewer when it arrives and update you by 2 p.m. Please tell the client that the timing is subject to review.']
  },
  {
    id:'suitability', title:'財富客戶要求保證回報', level:'客戶／財富管理', minutes:12, words:80,
    prompt:'A client with HK$600,000 may need HK$200,000 in six months. She asks for a product that “pays 5% without any chance of loss”. A fund factsheet shows a 5% annual distribution target, variable capital value, and a possible redemption fee.',
    writing:'Draft a follow-up email confirming her goal, the limits of the quoted 5% and two items you will clarify before the next meeting.',
    speaking:'Respond to “But last year my friend got five percent.” Explain the difference between a distribution target and a guarantee.',
    checks:['澄清目標派息與總回報。','保留六個月的流動性要求。','說明本金／費用，先確認需求與資料。'],
    sample:['Our discussion identified a possible HK$200,000 cash need in six months. The 5% figure is a distribution target. It can change, and a distribution does not prevent a fall in the unit price. A redemption fee may also apply. Before our next meeting, I will check the current fee schedule and clarify how much of your balance needs to remain available.']
  },
  {
    id:'earnings', title:'把業績公告變成英文簡報', level:'投研／企業金融', minutes:15, words:100,
    prompt:'A fictional company reports half-year revenue of HK$2.4bn, up 12%, operating profit of HK$288m, down 4%, and operating cash flow of HK$91m versus HK$158m. Management mentions higher logistics costs and a build-up of inventories, with no segment breakdown yet.',
    writing:'Send an analyst briefing with a headline conclusion, two supporting comparisons, one risk and one follow-up question.',
    speaking:'Give a 90-second update. Answer: “If sales rose twelve percent, why are you cautious?”',
    checks:['收入和利潤方向都正確。','說明現金流比較，區分觀察與推論。','提出可核實的下一個問題。'],
    sample:['Revenue grew 12% to HK$2.4bn, but operating profit fell 4% to HK$288m. Cash conversion also warrants attention: operating cash flow was HK$91m versus HK$158m. Management cited logistics costs and higher inventories. The release does not show how much each factor contributed, so I would ask for a working-capital bridge and the split between temporary and recurring costs before changing the forecast.']
  },
  {
    id:'settlement', title:'交收差異與風險升級', level:'交易營運／風控', minutes:12, words:90,
    prompt:'At 13:20, the booking shows 12,500 shares at HK$18.42. The counterparty confirms 12,050 shares at HK$18.42. The internal escalation cut-off is 14:00. The desk has not authorised a correction. Both parties use the same ticker and trade reference.',
    writing:'Write an incident note with the mismatch, the likely impact if unresolved, the owner and the next checkpoint.',
    speaking:'Read back both figures on a call and answer: “Can we just match the counterparty for now?”',
    checks:['準確讀出 12,500、12,050、相差 450 股。','價格和參考號吻合，差異在數量。','把核實、授權與時間分開。'],
    sample:['The trade reference and price agree, but the booked quantity exceeds the confirmed quantity by 450 shares. Please ask the desk to verify the order record and authorise any correction before our 14:00 cut-off. I will recheck at 13:40 and escalate if we still lack a confirmed quantity. A mismatch could delay settlement if left unresolved.']
  },
  {
    id:'complaint', title:'匯款延誤與客戶投訴', level:'銀行服務／客戶溝通', minutes:12, words:90,
    prompt:'A customer says a HK$48,500 transfer was urgent and asks for an immediate refund. Your system shows it left the bank on Tuesday; the receiving institution has not confirmed credit. You can request a trace today but cannot promise either the outcome or a refund.',
    writing:'Reply to the customer with empathy. Confirm the known status, what you will do and exactly when you will update them.',
    speaking:'Answer “Can you guarantee it will arrive by tomorrow?” Then read back the transfer amount and next update time.',
    checks:['確認客戶影響與金額。','清楚區分已發送、已入賬和待查。','交代可承諾的行動與時間。'],
    sample:['I understand that this delay is causing concern, particularly given the timing of the payment. Our records show the HK$48,500 transfer left us on Tuesday. We are still waiting for confirmation of credit. I will request a trace today and update you by 4 p.m. tomorrow, even if the investigation is still open.']
  },
  {
    id:'briefing', title:'英文面試與第一週彙報', level:'求職／跨團隊', minutes:15, words:100,
    prompt:'You are interviewing for a role that values accuracy and communication. Use a real example from work, study, volunteering or a personal project in which you identified an error, verified the facts and told the right person.',
    writing:'Write a short STAR answer. Add a two-sentence update you would send to a supervisor if the same issue happened today.',
    speaking:'Deliver it in 90 seconds. Be ready for “What did you personally do?” and “How do you know your action helped?”',
    checks:['具體的情境或數字是你能核實的。','說清你個人的行動和結果。','交代要主管做的決定或下一步。'],
    sample:['Start with one fact that establishes the problem. Say how you verified it, what you personally changed and what improved. If you do not have a measured result, describe a verifiable outcome, such as a corrected report delivered before the deadline.']
  }
];
