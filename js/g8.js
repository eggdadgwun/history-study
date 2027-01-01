/* Grade 8 History: Creating Canada (1850–1890) and Canada, A Changing Society (1890–1914) */
(function (H) {
'use strict';
const C = ['History 8', 'History 8'];

H.add({ id: 'g8u1', grade: 8, course: C, icon: '🤝', when: '1850–1867',
title: ['연방 결성', 'Confederation'],
intro: ['서로 다투던 식민지들이 "함께 나라를 만들자"고 마음먹기까지의 이야기예요.', 'How quarrelling colonies decided to build a country together.'],
stories: [
['샴페인과 함께 시작된 나라', 'A country that began over champagne',
'1864년 9월, 동부 식민지들이 프린스에드워드섬의 샬럿타운에 모여 자기들끼리의 연합을 의논하고 있었어요. 캐나다 대표들이 "우리도 끼워 주세요"라며 증기선을 타고 왔죠. 배에는 샴페인이 잔뜩 실려 있었다고 해요.\n\n며칠 동안 만찬과 무도회가 이어졌고, 분위기가 좋아지자 이야기는 "작은 연합"에서 "큰 나라"로 커졌어요. 마침 섬에 서커스가 와 있어서 마중 나온 사람이 거의 없었다는 이야기도 유명해요.',
'In September 1864 the Maritime colonies met in Charlottetown to discuss their own union. Delegates from Canada asked to join and arrived by steamer, loaded, the story goes, with champagne.\n\nDays of dinners and dances followed, and talk grew from a small union to a large country. Famously, a circus was in town, so hardly anyone came to greet them.'],
['왜 하필 그때였을까', 'Why then?',
'여러 걱정이 한꺼번에 몰려왔어요. 첫째, 캐나다 의회는 편이 갈려 정부가 자꾸 무너졌어요. 둘째, 남북 전쟁을 끝낸 미국에는 거대한 군대가 있었어요. 셋째, 아일랜드 독립을 원하던 "페니언"들이 미국에서 국경을 넘어 공격했어요. 넷째, 영국은 "이제 너희 방어는 너희가 좀 해"라는 분위기였어요. 다섯째, 미국과의 자유 무역이 끊겼어요.\n\n"뭉치지 않으면 위험하다"는 생각이 퍼진 거예요. 친구들이 조별 과제에서 갑자기 단합할 때와 비슷하죠.',
'Several worries arrived at once. The Canadian assembly was deadlocked and governments kept falling. The US, fresh from civil war, had a huge army. Fenians, who wanted Irish independence, raided across the border. Britain hinted the colonies should pay more for their own defence. And free trade with the US ended.\n\n“Unite or be at risk” caught on, a bit like a group project when the deadline appears.'],
['초대받지 못한 사람들', 'Who was not invited',
'1867년 7월 1일, 온타리오·퀘벡·노바스코샤·뉴브런즈윅의 캐나다 자치령이 탄생했어요. 그런데 회의실에는 여성도, 원주민 대표도 없었어요. 원주민과 그 땅에 관한 권한은 연방 정부에 맡겨졌고, 당사자에게 묻지 않았죠.\n\n노바스코샤에서는 반대가 커서, 발표 날 검은 깃발이나 상복 띠를 두른 사람도 있었대요. 누군가에게는 생일이었지만 모두에게 축제는 아니었어요.',
'On July 1, 1867 the Dominion of Canada was born with Ontario, Quebec, Nova Scotia and New Brunswick. No women and no Indigenous representatives sat at the table. Authority over Indigenous peoples and their lands went to the federal government without asking them.\n\nOpposition in Nova Scotia was strong, and some people there marked the day with black mourning cloth. A birthday for some was not a celebration for all.']
],
timeline: [['1864', '샬럿타운·퀘벡 회의', 'Charlottetown and Quebec Conferences'], ['1866', '페니언 습격, 런던 회의', 'Fenian raids; London Conference'], ['1867', '영국령 북아메리카법 발효', 'British North America Act takes effect'], ['1870', '매니토바 합류', 'Manitoba joins'], ['1871', '브리티시컬럼비아 합류', 'British Columbia joins']],
key: [['주요 인물: 존 A. 맥도널드, 조지에티엔 카르티에, 조지 브라운.', 'Key figures: John A. Macdonald, George-Étienne Cartier, George Brown.'], ['연방 정부와 주 정부가 권한을 나눠요.', 'Powers are divided between federal and provincial governments.'], ['원주민과 여성은 결정 과정에서 빠졌어요.', 'Indigenous peoples and women were left out.']],
think: ['네가 노바스코샤 주민이라면 연방에 찬성할까, 반대할까? 근거를 두 가지 쓰세요.', 'As a Nova Scotian in 1867, would you support Confederation? Give two reasons.'],
quiz: [
['처음 연방에 참여하지 않은 곳은?', 'Which was NOT part of Canada in 1867?', '브리티시컬럼비아|온타리오|노바스코샤|뉴브런즈윅', 'British Columbia|Ontario|Nova Scotia|New Brunswick', 'BC는 1871년에 합류했어요.', 'BC joined in 1871.'],
['캐나다의 첫 총리는?', 'Who was the first prime minister?', '존 A. 맥도널드|윌프리드 로리에|조지 브라운|루이 리엘', 'John A. Macdonald|Wilfrid Laurier|George Brown|Louis Riel', '1867년에 취임했어요.', 'Took office in 1867.'],
['연방 결성의 이유가 아닌 것은?', 'Which was NOT a reason for Confederation?', '금메달을 따려고|정치적 교착 상태|미국에 대한 방어|무역 문제', 'To win gold medals|Political deadlock|Defence against the US|Trade concerns', '나머지는 모두 실제 이유예요.', 'The others were real factors.'],
['샬럿타운 회의가 열린 해는?', 'When was the Charlottetown Conference?', '1864|1812|1885|1914', '1864|1812|1885|1914', '연방 3년 전이에요.', 'Three years before Confederation.'],
['1867년 회의에서 빠진 사람들은?', 'Who was excluded from the talks?', '원주민과 여성|변호사|신문 발행인|정치인', 'Indigenous peoples and women|Lawyers|Newspaper owners|Politicians', '이 점은 지금도 중요한 질문이에요.', 'This still matters today.']
]});

H.add({ id: 'g8u2', grade: 8, course: C, icon: '🚂', when: '1867–1890',
title: ['서부, 철도, 그리고 저항', 'The West, the Railway and Resistance'],
intro: ['나라를 서쪽 끝까지 잇겠다는 꿈은 누군가에게는 삶터를 잃는 일이었어요.', 'A dream of a coast-to-coast country meant loss of home for others.'],
stories: [
['측량줄을 밟고 선 루이 리엘', 'Louis Riel steps on the chain',
'1869년, 캐나다는 허드슨베이 회사의 넓은 땅을 사기로 했어요. 그런데 그곳에 살던 메티스에게는 한마디도 묻지 않았죠. 측량사들이 메티스의 농장에 줄을 긋기 시작하자, 루이 리엘과 동료들이 나타나 측량줄을 발로 밟으며 "여기서 멈추시오"라고 했어요.\n\n이 저항 끝에 1870년 매니토바 주가 생겼고 프랑스어와 가톨릭 학교의 권리가 약속되었어요. 하지만 한 사람(토머스 스콧)의 처형 때문에 리엘은 도망자 신세가 되었어요.',
'In 1869 Canada arranged to take over the Hudson’s Bay Company’s vast territory without asking the Métis who lived there. When surveyors began marking Métis farms, Louis Riel and companions stepped on the surveying chain and told them to stop.\n\nThe resistance led to Manitoba in 1870, with French-language and Catholic school rights. But the execution of Thomas Scott forced Riel into exile.'],
['마지막 못, 그리고 보이지 않는 사람들', 'The last spike and the unseen workers',
'1885년 11월 7일, 브리티시컬럼비아의 크레이겔라키에서 캐나다 태평양 철도의 마지막 못이 박혔어요. 첫 망치질은 못이 휘어 다시 해야 했다고 해요!\n\n유명한 기념사진에는 빠진 사람들이 있어요. 가장 위험한 산악 구간을 뚫은 약 15,000명의 중국인 노동자들이에요. 수백 명이 폭발, 낙석, 병으로 죽었어요. 철도가 끝나자 정부는 중국인에게 "인두세"를 매겨 가족을 데려오기 어렵게 했어요. 2006년에야 공식 사과가 있었어요.',
'On November 7, 1885, the last spike of the Canadian Pacific Railway was driven at Craigellachie, BC. The first blows reportedly bent the spike and it had to be replaced!\n\nThe famous photo misses the roughly 15,000 Chinese workers who built the most dangerous mountain sections. Hundreds died from blasts, rock falls and disease. Once the line was done, a head tax made it hard to bring families over. A formal apology came only in 2006.'],
['1885년, 그리고 아이들을 데려간 학교', '1885, and the schools that took children',
'버펄로가 거의 사라지고 굶주림이 퍼지자 1885년 서부에서 다시 저항이 일어났어요. 리엘은 패배 후 재판을 받고 처형됐고, 크리족 지도자 파운드메이커와 빅베어는 감옥에 갔어요. 파운드메이커는 2019년에 공식적으로 명예가 회복됐어요.\n\n같은 시대에 정부와 교회는 원주민 아이들을 가족에게서 떼어 "기숙학교"에 보냈어요. 자기 말을 쓰면 벌을 받았고, 학대와 질병으로 많은 아이가 돌아오지 못했어요. 이것은 재미있는 이야기가 아니라 꼭 기억해야 할 이야기예요. 9월 30일 "오렌지 셔츠 데이"가 그 기억의 날이에요.',
'As the buffalo nearly vanished and hunger spread, resistance flared again in 1885. Riel was tried and executed; Cree leaders Poundmaker and Big Bear were imprisoned. Poundmaker was formally exonerated in 2019.\n\nIn the same era government and churches took Indigenous children from their families to residential schools. They were punished for speaking their languages, and many never came home because of abuse and disease. This is not an entertaining story but one to remember, as on Orange Shirt Day, September 30.']
],
timeline: [['1869–70', '레드강 저항', 'Red River Resistance'], ['1871', '번호 조약 시작', 'Numbered Treaties begin'], ['1876', '인디언법', 'Indian Act'], ['1885', '북서부 저항, 철도 완공', 'North-West Resistance; CPR completed']],
key: [['메티스는 원주민과 유럽인 조상을 둔, 고유한 문화를 가진 민족이에요.', 'The Métis are a distinct people with Indigenous and European ancestry.'], ['인디언법은 원주민의 삶을 심하게 통제했어요.', 'The Indian Act tightly controlled First Nations lives.'], ['국가 정책(National Policy)은 관세, 철도, 서부 정착이 핵심이었어요.', 'The National Policy combined tariffs, the railway and western settlement.']],
think: ['루이 리엘은 “반역자”일까 “영웅”일까? 두 관점의 근거를 각각 쓰고 네 생각을 정해 보세요.', 'Was Riel a traitor or a hero? Give evidence for both, then decide.'],
quiz: [
['레드강 저항을 이끈 사람은?', 'Who led the Red River Resistance?', '루이 리엘|빅베어|카르티에|맥도널드', 'Louis Riel|Big Bear|Cartier|Macdonald', '메티스의 지도자였어요.', 'A Métis leader.'],
['CPR 산악 구간을 많이 건설한 사람들은?', 'Who built much of the CPR’s mountain section?', '중국인 노동자|로마 군인|바이킹|프랑스 왕', 'Chinese workers|Roman soldiers|Vikings|The French king', '가장 위험한 일을 맡았어요.', 'They took on the most dangerous work.'],
['“인두세”는 무엇이었나요?', 'What was the head tax?', '중국인 이민자에게 부과한 차별적 세금|모자에 매긴 세금|학교 수업료|철도 요금', 'A discriminatory fee on Chinese immigrants|A tax on hats|School tuition|A train fare', '2006년에 정부가 사과했어요.', 'The government apologized in 2006.'],
['기숙학교의 목적은 무엇이었나요?', 'What was the aim of residential schools?', '원주민 아이들을 강제로 동화시키기|원주민 언어 지키기|스포츠 선수 기르기|철도 기술 교육', 'To forcibly assimilate Indigenous children|To protect Indigenous languages|To train athletes|To teach railway skills', '가족과 문화에 깊은 상처를 남겼어요.', 'They caused deep lasting harm.'],
['메티스 저항의 결과 1870년에 생긴 주는?', 'Which province was created in 1870?', '매니토바|앨버타|서스캐처원|뉴펀들랜드', 'Manitoba|Alberta|Saskatchewan|Newfoundland', '앨버타와 서스캐처원은 1905년이에요.', 'Alberta and Saskatchewan came in 1905.']
]});

H.add({ id: 'g8u3', grade: 8, course: C, icon: '🌾', when: '1890–1914',
title: ['마지막 최고의 서부', 'The Last Best West'],
intro: ['"공짜 땅을 드립니다!" 광고를 보고 세계 곳곳에서 사람들이 초원으로 왔어요.', '“Free land!” posters drew people from around the world to the Prairies.'],
stories: [
['10달러로 농장을', 'A farm for ten dollars',
'정부는 10달러 등록비만 내면 160에이커(축구장 약 90개!)를 주겠다고 했어요. 3년 안에 집을 짓고 땅을 일구면 내 것이 되었죠. 광고에는 황금빛 밀밭만 있고 영하 40도 겨울은 슬쩍 빠져 있었어요.\n\n나무가 귀한 초원에서 첫 집은 흙덩이를 벽돌처럼 쌓은 "떼집(sod house)"이었어요. 지붕에서 비가 새고, 가끔 뱀이나 쥐가 인사를 했대요.',
'For a $10 fee settlers could claim 160 acres, about 90 soccer fields. Build a home and break the land within three years and it was yours. Posters showed golden wheat and quietly left out minus 40 winters.\n\nWith few trees, many first homes were sod houses made of earth blocks. Roofs leaked, and the occasional snake or mouse dropped in.'],
['클론다이크 골드러시', 'The Klondike Gold Rush',
'1896년 유콘에서 금이 발견되자 약 10만 명이 길을 나섰고, 3~4만 명 정도만 도착했어요. 경찰은 굶지 않도록 "약 1년치 식량(약 1톤)"을 가져오라고 했어요. 그 짐을 나눠 지고 눈 덮인 고개를 수십 번 오르내려야 했죠.\n\n도시 도슨에서는 달걀 한 개가 금값이었대요. 정작 큰돈을 번 사람은 금 캐는 사람보다 삽과 음식을 판 상인인 경우가 많았어요.',
'Gold found in the Yukon in 1896 sent about 100,000 people north; only 30,000 to 40,000 arrived. Police required about a year’s food, roughly a ton, so stampeders climbed snowy passes dozens of times to haul it.\n\nIn Dawson City eggs cost a fortune. Often the people who got rich sold shovels and supplies rather than dug.'],
['돌려보낸 배', 'The ship that was turned away',
'모두가 환영받은 것은 아니었어요. 1914년, 주로 시크교도인 인도인 376명을 태운 고마가타 마루호가 밴쿠버에 도착했어요. 그들은 영국 제국의 신민이었지만, "인도에서 쉬지 않고 곧장 온 사람만 입국"이라는 규칙(그런 직항은 없었죠!)에 막혔어요.\n\n배는 두 달 동안 항구에 갇혔다가 돌아갔고, 인도에서 총격으로 여러 명이 숨졌어요. 2016년 캐나다 총리가 하원에서 사과했어요.',
'Not everyone was welcome. In 1914 the Komagata Maru reached Vancouver with 376 passengers from India, mostly Sikhs. Though British subjects, they were blocked by a rule requiring a continuous journey from India, when no such route existed.\n\nAfter two months in the harbour the ship was forced back, and several passengers were shot dead in India. In 2016 the prime minister apologized in the House of Commons.']
],
timeline: [['1896', '로리에 총리 당선, 클론다이크 금 발견', 'Laurier elected; Klondike gold found'], ['1905', '앨버타·서스캐처원 주 탄생', 'Alberta and Saskatchewan created'], ['1908', '아시아 이민 제한 강화', 'Tighter limits on Asian immigration'], ['1914', '고마가타 마루 사건', 'Komagata Maru incident']],
key: [['내무장관 클리퍼드 시프턴은 유럽 농민 유치에 힘썼어요.', 'Clifford Sifton worked to attract European farmers.'], ['이민 정책은 출신에 따라 심한 차별이 있었어요.', 'Immigration policy discriminated by origin.'], ['정착지는 원주민과 메티스의 땅 위에 만들어졌어요.', 'Settlement took place on First Nations and Métis lands.']],
think: ['1900년 이민 모집 광고를 만들어 보세요. 그다음 “광고에 빠진 진실” 두 가지를 적으세요.', 'Design a 1900 immigration poster, then list two truths it leaves out.'],
quiz: [
['초원 정착민이 첫 집으로 많이 지은 것은?', 'What was a common first Prairie home?', '떼집|돌성|아파트|이글루', 'A sod house|A stone castle|An apartment|An igloo', '흙덩이를 쌓아 만들었어요.', 'Built from blocks of sod.'],
['클론다이크는 어디에 있나요?', 'Where is the Klondike?', '유콘|온타리오|노바스코샤|퀘벡', 'Yukon|Ontario|Nova Scotia|Quebec', '1896년에 금이 발견됐어요.', 'Gold was found in 1896.'],
['고마가타 마루 승객들이 막힌 규칙은?', 'What rule blocked the Komagata Maru?', '“쉬지 않고 직접 온 사람만” 규칙|키 제한|시험 점수|배의 색깔', 'The continuous journey rule|A height limit|A test score|The ship’s colour', '사실상 인도인을 막기 위한 규칙이었어요.', 'It was designed to keep people from India out.'],
['1905년에 생긴 두 주는?', 'Which provinces were created in 1905?', '앨버타와 서스캐처원|매니토바와 BC|PEI와 뉴펀들랜드|온타리오와 퀘벡', 'Alberta and Saskatchewan|Manitoba and BC|PEI and Newfoundland|Ontario and Quebec', '초원 정착이 늘었기 때문이에요.', 'Prairie settlement had grown.'],
['“마지막 최고의 서부”는 무엇을 알리는 말이었나요?', '“The Last Best West” was a slogan to…', '캐나다 초원 이민 모집|영화 홍보|철도 폐지|금 수출', 'Attract settlers to the Canadian Prairies|Promote a film|Close the railway|Export gold', '이민 광고 문구였어요.', 'An immigration advertising slogan.']
]});

H.add({ id: 'g8u4', grade: 8, course: C, icon: '🗳️', when: '1890–1914',
title: ['변화하는 사회', 'A Changing Society'],
intro: ['공장, 도시, 발명, 그리고 "우리도 투표하겠다"는 여성들의 목소리.', 'Factories, cities, inventions, and women demanding the vote.'],
stories: [
['연극으로 정치인을 놀리다', 'Mocking politicians on stage',
'1914년, 매니토바 총리는 "착한 여성은 투표를 원하지 않는다"고 말했어요. 작가 넬리 매클렁과 동료들은 다음 날 멋진 복수를 했어요. "여성 의회" 연극을 열어, 여성 의원들 앞에 투표권을 달라고 비는 남자들을 등장시킨 거예요. 매클렁은 총리의 말투를 흉내 내며 "착한 남자는 투표를 원하지 않아요"라고 했죠.\n\n관객은 배를 잡고 웃었고, 매니토바는 1916년 캐나다에서 처음으로 여성에게 주 선거 투표권을 주었어요. 단, 모든 여성(특히 원주민·아시아계)이 포함된 것은 아니었어요.',
'In 1914 Manitoba’s premier said nice women did not want the vote. Nellie McClung and friends replied with a mock “Women’s Parliament,” where men begged women lawmakers for the vote. McClung, imitating the premier, explained that nice men did not want it.\n\nAudiences roared. In 1916 Manitoba became the first province to give women the provincial vote, though many women, including Indigenous and Asian women, were still excluded.'],
['바다 건너 온 "S" 세 개', 'Three dots across the ocean',
'1901년, 마르코니는 뉴펀들랜드의 시그널 힐에서 귀에 수화기를 대고 있었어요. 연에 매단 안테나가 바람에 흔들리는 가운데, 대서양 건너 영국에서 보낸 "점 점 점"(모스 부호 S)이 들렸다고 해요. 선 없이 바다를 건넌 첫 신호였어요.\n\n그 시절 알렉산더 그레이엄 벨은 전화기를, 온타리오 출신 제임스 네이스미스는 (미국에서) 농구를 만들었어요. 첫 골대는 복숭아 바구니였고, 골이 들어갈 때마다 누군가 사다리를 타고 공을 꺼냈답니다.',
'In 1901 Marconi sat on Signal Hill in Newfoundland with an earpiece while a kite held his antenna in the wind, and reported hearing three dots, Morse for S, sent from England: a wireless signal across an ocean.\n\nIn the same era Alexander Graham Bell developed the telephone, and Ontario-born James Naismith invented basketball in the US. The first hoop was a peach basket, and someone had to climb up to fetch the ball.'],
['공장의 아이들', 'Children in the factories',
'도시가 커지면서 12살 아이들이 하루 10시간씩 공장에서 일하기도 했어요. 늦거나 실수하면 벌금, 심하면 매를 맞기도 했다고 1880년대 정부 조사 위원회에 증언이 남아 있어요. 번 돈보다 벌금이 많을 때도 있었대요!\n\n노동자들은 조합을 만들고 더 짧은 노동 시간과 안전을 요구했어요. "노동절" 휴일이 1894년에 법정 공휴일이 된 것도 이런 노력 덕분이에요.',
'As cities grew, children as young as 12 worked ten-hour days. A royal commission in the 1880s heard of fines and even beatings for lateness or mistakes; fines could eat up a child’s pay.\n\nWorkers formed unions and pushed for shorter hours and safety. Labour Day became a legal holiday in 1894 thanks to such efforts.']
],
timeline: [['1891', '네이스미스, 농구 발명', 'Naismith invents basketball'], ['1899', '남아프리카(보어) 전쟁 참전', 'Canada joins the South African War'], ['1901', '마르코니의 대서양 횡단 신호', 'Marconi’s transatlantic signal'], ['1910', '해군 법안 논쟁', 'Naval Service Act debate']],
key: [['산업화와 도시화로 일자리와 함께 빈곤·위생 문제가 생겼어요.', 'Industrialization and urbanization brought jobs, poverty and health problems.'], ['영국계 캐나다와 프랑스계 캐나다는 전쟁 참여를 두고 생각이 달랐어요.', 'English and French Canadians differed on joining Britain’s wars.'], ['여성 참정권 운동은 한 걸음씩 나아갔어요.', 'Women’s suffrage advanced step by step.']],
think: ['1900년의 아이와 오늘의 너의 하루를 비교해 보세요. 가장 큰 차이와 비슷한 점은?', 'Compare a day for a child in 1900 with yours. What differs most, and what is the same?'],
quiz: [
['“여성 의회” 연극의 주인공 중 한 명은?', 'Who starred in the mock Women’s Parliament?', '넬리 매클렁|로라 세코드|해리엇 터브먼|마리 퀴리', 'Nellie McClung|Laura Secord|Harriet Tubman|Marie Curie', '재치로 여론을 움직였어요.', 'Her wit moved public opinion.'],
['여성에게 처음 주 선거권을 준 주는?', 'Which province first gave women the vote?', '매니토바|온타리오|퀘벡|BC', 'Manitoba|Ontario|Quebec|BC', '1916년이에요. 퀘벡은 1940년이었어요.', 'In 1916; Quebec waited until 1940.'],
['첫 농구 골대는?', 'The first basketball hoop was a…', '복숭아 바구니|쇠고리와 그물|모자|나무통 뚜껑', 'Peach basket|Metal rim and net|Hat|Barrel lid', '바닥이 막혀 있었어요.', 'It still had a bottom.'],
['마르코니가 시그널 힐에서 받은 것은?', 'What did Marconi receive on Signal Hill?', '무선 신호|편지|전화 통화|사진', 'A wireless signal|A letter|A phone call|A photo', '모스 부호의 S였어요.', 'The Morse letter S.'],
['노동자들이 조합을 만든 까닭은?', 'Why did workers form unions?', '더 안전하고 공정한 근무 조건을 위해|세금을 올리려고|공장을 없애려고|왕을 뽑으려고', 'For safer and fairer working conditions|To raise taxes|To abolish factories|To elect a king', '함께 말하면 힘이 커져요.', 'Together their voice was stronger.']
]});
})(globalThis.HS);
