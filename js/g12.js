/* CHY4U World History since the Fifteenth Century · CHI4U Canada: History, Identity and Culture */
(function (H) {
'use strict';
const Y = ['CHY4U 15세기 이후 세계사', 'CHY4U World History since 1450'];
const I = ['CHI4U 캐나다: 역사·정체성·문화', 'CHI4U Canada: History, Identity and Culture'];

H.add({ id: 'g12w1', grade: 12, course: Y, icon: '⛵', when: '1450–1650',
title: ['대항해와 새로운 연결', 'Exploration and a Connected World'],
intro: ['바다를 건넌 만남은 음식, 병, 은, 그리고 폭력까지 함께 옮겼어요.', 'Ocean crossings moved food, disease, silver and violence.'],
stories: [
['감자 없는 유럽, 고추 없는 김치', 'Before potatoes and chilies',
'1492년 전에는 이탈리아에 토마토가, 아일랜드에 감자가, 한국에 고추가 없었어요! 모두 아메리카에서 왔거든요. 반대로 말, 밀, 설탕수수는 아메리카로 갔어요. 이것을 "콜럼버스 교환"이라고 해요.\n\n하지만 천연두 같은 병도 건너가 원주민 인구가 끔찍하게 줄었어요. 네 식탁 위에 세계사가 있지만, 그 값은 컸어요.',
'Before 1492 Italy had no tomatoes, Ireland no potatoes and Korea no chilies: all came from the Americas. Horses, wheat and sugarcane went the other way. This is the Columbian Exchange.\n\nDiseases such as smallpox crossed too, devastating Indigenous populations. World history is on your plate, and it came at great cost.'],
['지구 한 바퀴, 그리고 사라진 하루', 'A lost day',
'1519년 마젤란 함대는 배 5척, 약 270명으로 출발했어요. 3년 뒤 돌아온 것은 배 1척과 18명. 마젤란도 필리핀에서 죽었어요. 생쥐와 가죽까지 먹으며 버텼대요.\n\n꼼꼼히 날짜를 적던 피가페타는 돌아와 깜짝 놀랐어요. 달력이 하루 늦었거든요! 서쪽으로 지구를 한 바퀴 돌았기 때문이에요.',
'Magellan’s fleet left in 1519 with five ships and about 270 men. Three years later one ship and 18 men returned; Magellan died in the Philippines. Starving sailors ate rats and leather.\n\nPigafetta, who kept a careful diary, was shocked to find his calendar a day behind: sailing west around the world does that.'],
['이순신의 12척', 'Twelve ships',
'1597년, 조선 수군은 거의 무너졌어요. 이순신은 "신에게는 아직 12척의 배가 있습니다"라고 보고했어요. 명량의 좁고 물살이 빠른 바다를 골라, 약 130척이 넘는 일본 함대를 물리쳤어요(실제 참전 조선 배는 13척으로 전해져요).\n\n용기만이 아니라 지형과 물때를 읽은 과학적 판단이었어요.',
'In 1597 the Joseon navy was nearly destroyed. Admiral Yi Sun-sin reported, “I still have twelve ships.” Choosing the narrow, fast waters of Myeongnyang, he defeated a Japanese fleet of over 130 ships, with 13 Korean ships reported in the battle.\n\nIt was not only courage but a sharp reading of terrain and tides.']
],
timeline: [['1453', '콘스탄티노플 함락', 'Fall of Constantinople'], ['1492', '콜럼버스의 첫 항해', 'Columbus’s first voyage'], ['1517', '루터의 95개 조', 'Luther’s 95 Theses'], ['1521', '아스테카 수도 함락', 'Fall of Tenochtitlan'], ['1592', '임진왜란', 'Imjin War begins']],
key: [['대서양 노예 무역으로 약 1,250만 명이 아프리카에서 강제로 실려 갔어요.', 'About 12.5 million Africans were forced onto slave ships across the Atlantic.'], ['르네상스와 종교 개혁은 생각의 권위를 흔들었어요.', 'The Renaissance and Reformation challenged authority.'], ['“발견”이라는 말은 이미 살던 사람들의 관점을 지울 수 있어요.', '“Discovery” can erase the people already there.']],
think: ['“콜럼버스의 발견”과 “콜럼버스의 도착” 중 어떤 표현이 더 정확할까요? 이유는?', '“Columbus discovered” or “Columbus arrived”: which is more accurate, and why?'],
quiz: [
['콜럼버스 교환으로 아메리카에서 퍼진 작물은?', 'Which crop came from the Americas?', '감자|밀|쌀|사탕수수', 'Potato|Wheat|Rice|Sugarcane', '토마토, 고추, 옥수수도요.', 'Also tomatoes, chilies and maize.'],
['마젤란 원정에 대한 옳은 설명은?', 'Of Magellan’s voyage, which is true?', '마젤란은 도중에 사망했다|모두 무사히 돌아왔다|1년 만에 끝났다|동쪽으로만 걸었다', 'Magellan died on the way|All returned safely|It took one year|They walked east', '18명만 첫 배로 돌아왔어요.', 'Only 18 came back on the first ship.'],
['명량 해전의 장군은?', 'Who commanded at Myeongnyang?', '이순신|세종|강감찬|을지문덕', 'Yi Sun-sin|Sejong|Gang Gam-chan|Eulji Mundeok', '1597년이에요.', 'In 1597.'],
['원주민 인구 감소의 가장 큰 원인 중 하나는?', 'A major cause of Indigenous population loss?', '유럽에서 온 질병|더운 날씨|책 부족|지진', 'Diseases from Europe|Hot weather|Lack of books|Earthquakes', '폭력과 강제 노동도 컸어요.', 'Violence and forced labour also mattered.'],
['1517년 종교 개혁을 촉발한 사람은?', 'Who sparked the Reformation in 1517?', '마르틴 루터|갈릴레이|마젤란|뉴턴', 'Martin Luther|Galileo|Magellan|Newton', '95개 조를 발표했어요.', 'He published 95 theses.']
]});

H.add({ id: 'g12w2', grade: 12, course: Y, icon: '💡', when: '1650–1789',
title: ['과학, 계몽, 그리고 혁명 전야', 'Science, Enlightenment and the Eve of Revolution'],
intro: ['"왜?"라고 묻는 사람들이 왕과 전통의 권위를 흔들었어요.', 'People asking “why?” shook the authority of kings and custom.'],
stories: [
['튤립 한 알에 집 한 채', 'A house for a tulip bulb',
'1630년대 네덜란드에서는 희귀한 튤립 구근 값이 치솟아, 일부는 운하 옆 집 한 채 값에 거래됐다고 해요. 그러다 1637년 2월 갑자기 아무도 사지 않았어요.\n\n다만 "나라 전체가 망했다"는 이야기는 후대에 과장된 면이 커요. 그래도 "다들 사니까 나도"의 위험을 보여 주는 단골 사례예요.',
'In the 1630s Dutch rare tulip bulbs soared in price, some reportedly rivalling a canal house, until in February 1637 buyers vanished.\n\nTales of national ruin were greatly exaggerated later, but it remains the classic warning about buying just because everyone else is.'],
['커피하우스 대학', 'Penny universities',
'런던의 커피하우스는 1페니를 내면 신문을 읽고 학자, 상인, 선원과 토론할 수 있어 "1페니 대학"이라 불렸어요. 보험 회사 로이즈도 커피하우스에서 시작했어요.\n\n프랑스에서는 살롱에서 여성이 토론을 이끌었어요. 생각은 교실 밖 수다에서도 자라요.',
'London coffeehouses, where a penny bought newspapers and debate with scholars, merchants and sailors, were called penny universities. The insurer Lloyd’s began in one.\n\nIn France women led discussions in salons. Ideas grow in conversation outside classrooms too.'],
['바스티유의 7명', 'Seven prisoners',
'1789년 7월 14일, 파리 시민은 압제의 상징 바스티유를 습격했어요. 막상 안에 있던 죄수는 겨우 7명이었죠! 사람들이 진짜 원한 것은 화약과 무기였어요.\n\n그날 루이 16세의 일기에는 "Rien(아무것도 없음)"이라고 적혀 있었대요. 사냥에서 잡은 게 없다는 뜻이었지만, 역사상 가장 눈치 없는 일기로 유명해요.',
'On July 14, 1789, Parisians stormed the Bastille, symbol of tyranny, which held only seven prisoners. What the crowd wanted was gunpowder.\n\nLouis XVI’s diary that day says “Rien,” nothing. He meant no catch from hunting, but it is remembered as the most clueless diary entry ever.']
],
timeline: [['1687', '뉴턴의 「프린키피아」', 'Newton’s Principia'], ['1688', '영국 명예혁명', 'Glorious Revolution'], ['1751', '「백과전서」 출간 시작', 'Encyclopédie begins'], ['1776', '미국 독립 선언', 'American Declaration'], ['1789', '프랑스 혁명', 'French Revolution']],
key: [['로크는 자연권, 몽테스키외는 권력 분립, 볼테르는 표현의 자유를 강조했어요.', 'Locke: natural rights; Montesquieu: separation of powers; Voltaire: free expression.'], ['메리 울스턴크래프트는 여성의 교육과 권리를 주장했어요.', 'Mary Wollstonecraft argued for women’s education and rights.'], ['계몽 사상의 시대에도 노예 무역은 계속됐어요.', 'The slave trade continued even in the Age of Reason.']],
think: ['오늘날의 “커피하우스”는 어디일까? 좋은 점과 위험한 점을 하나씩 쓰세요.', 'What is today’s coffeehouse? Give one benefit and one risk.'],
quiz: [
['“1페니 대학”은?', 'A “penny university” was a…', '커피하우스|은행|감옥|왕궁', 'Coffeehouse|Bank|Prison|Palace', '토론의 장이었어요.', 'A place of debate.'],
['권력 분립을 강조한 사상가는?', 'Who stressed separation of powers?', '몽테스키외|마르크스|다윈|마키아벨리', 'Montesquieu|Marx|Darwin|Machiavelli', '「법의 정신」을 썼어요.', 'He wrote The Spirit of the Laws.'],
['바스티유 습격 당시 죄수 수는?', 'How many prisoners were in the Bastille?', '7명|7천 명|700명|0명', '7|7,000|700|0', '상징성이 더 컸어요.', 'Its meaning was greater than its numbers.'],
['튤립 투기가 주는 교훈은?', 'Tulip mania warns against…', '남 따라 하는 투기|꽃 가꾸기|저축|여행', 'Herd speculation|Gardening|Saving|Travel', '거품은 꺼질 수 있어요.', 'Bubbles burst.'],
['뉴턴의 대표 저서는?', 'Newton’s major work?', '프린키피아|공산당 선언|종의 기원|유토피아', 'Principia|Communist Manifesto|Origin of Species|Utopia', '1687년이에요.', 'In 1687.']
]});

H.add({ id: 'g12w3', grade: 12, course: Y, icon: '🏭', when: '1789–1900',
title: ['혁명, 산업, 제국', 'Revolutions, Industry and Empire'],
intro: ['증기 기관이 세상을 빠르게 했고, 힘의 차이는 식민 지배로 이어졌어요.', 'Steam sped up the world, and unequal power fed colonial rule.'],
stories: [
['나폴레옹은 작지 않았다', 'Napoleon was not that short',
'"꼬마 나폴레옹"은 유명하지만, 실제 키는 약 168~170cm로 당시 프랑스 남성 평균 정도였어요. 프랑스와 영국의 "인치" 길이가 달라 생긴 혼동, 그리고 그를 작게 그린 영국 풍자 만화가 소문을 키웠어요.\n\n만화 한 장이 200년 넘게 기억을 바꿀 수 있어요. 오늘의 밈도 그럴 수 있겠죠?',
'“Little Napoleon” is famous, but he stood about 168 to 170 cm, roughly average for a Frenchman then. Confusion between French and English inches, plus British cartoons drawing him tiny, fed the myth.\n\nA cartoon can bend memory for 200 years. Could a meme do the same?'],
['아이티, 스스로 쇠사슬을 끊다', 'Haiti breaks its chains',
'1791년 프랑스 식민지 생도맹그의 노예들이 일어섰어요. 투생 루베르튀르 같은 지도자 아래 프랑스·영국·스페인의 군대와 싸워, 1804년 아이티로 독립했어요. 노예였던 사람들이 세운 첫 흑인 공화국이에요.\n\n그러나 프랑스는 "잃은 재산"의 배상금을 요구했고, 아이티는 오랫동안 빚에 눌렸어요.',
'In 1791 enslaved people in French Saint-Domingue rose. Under leaders such as Toussaint Louverture they fought French, British and Spanish forces, and in 1804 declared Haiti independent, a Black republic founded by the formerly enslaved.\n\nFrance later demanded payment for lost “property,” burdening Haiti for generations.'],
['빨간 깃발 아저씨', 'The man with the red flag',
'1865년 영국 법은 자동차(증기 차량)가 다닐 때 사람이 앞에서 걸으며 경고하라고 했어요. 붉은 깃발을 든 사람 뒤를 따라가니 시내에서는 시속 약 3km!\n\n새 기술이 나오면 두려움과 기존 업계의 이해가 규칙을 만들곤 해요. 지금의 자율주행차 논쟁과 닮지 않았나요?',
'An 1865 British law required someone to walk ahead of road engines as a warning. Behind a red flag, town speed was about 3 km/h!\n\nNew technology meets fear and vested interests, which shape the rules. Does it remind you of self-driving car debates?']
],
timeline: [['1791', '아이티 혁명 시작', 'Haitian Revolution begins'], ['1815', '워털루 전투', 'Waterloo'], ['1839–42', '1차 아편 전쟁', 'First Opium War'], ['1848', '유럽 혁명, 「공산당 선언」', 'Revolutions; Communist Manifesto'], ['1868', '메이지 유신', 'Meiji Restoration'], ['1884–85', '베를린 회의(아프리카 분할)', 'Berlin Conference']],
key: [['산업 혁명은 생산을 늘렸지만 긴 노동과 아동 노동도 낳았어요.', 'Industrialization raised output and brought long hours and child labour.'], ['민족주의는 통일(이탈리아·독일)과 갈등을 함께 만들었어요.', 'Nationalism unified states and fuelled conflict.'], ['제국주의는 인종 차별적 생각으로 지배를 정당화했어요.', 'Imperialism used racist ideas to justify rule.']],
think: ['산업 혁명 공장 노동자의 하루를 일기로 써 보세요. 무엇을 바꾸고 싶나요?', 'Write a factory worker’s diary entry. What would you change?'],
quiz: [
['나폴레옹 키에 대한 옳은 설명은?', 'About Napoleon’s height?', '당시 평균 정도였다|150cm 미만이었다|2m였다|기록이 전혀 없다', 'About average for his time|Under 150 cm|Two metres|No record', '풍자 만화의 영향이 컸어요.', 'Cartoons shaped the myth.'],
['1804년 노예였던 사람들이 세운 나라는?', 'Which state was founded by the formerly enslaved in 1804?', '아이티|쿠바|브라질|자메이카', 'Haiti|Cuba|Brazil|Jamaica', '투생 루베르튀르가 이끌었지만 독립 전에 옥사했어요.', 'Louverture led but died imprisoned before independence.'],
['1884~85년 아프리카 분할을 논의한 회의는?', 'Which conference carved up Africa?', '베를린 회의|빈 회의|얄타 회담|파리 평화 회의', 'Berlin Conference|Congress of Vienna|Yalta|Paris Peace Conference', '아프리카인 대표는 없었어요.', 'No Africans were invited.'],
['메이지 유신을 한 나라는?', 'The Meiji Restoration happened in…', '일본|중국|조선|태국', 'Japan|China|Korea|Thailand', '빠른 근대화가 시작됐어요.', 'Rapid modernization followed.'],
['「공산당 선언」을 쓴 사람은?', 'Who wrote the Communist Manifesto?', '마르크스와 엥겔스|로크와 루소|뉴턴과 다윈|링컨과 그랜트', 'Marx and Engels|Locke and Rousseau|Newton and Darwin|Lincoln and Grant', '1848년이에요.', 'In 1848.']
]});

H.add({ id: 'g12w4', grade: 12, course: Y, icon: '🕊️', when: '1900–현재/present',
title: ['20세기와 오늘의 세계', 'The World since 1900'],
intro: ['두 번의 세계 대전, 독립의 물결, 냉전, 그리고 연결된 세계.', 'World wars, decolonization, the Cold War and globalization.'],
stories: [
['참호의 크리스마스', 'Christmas in no man’s land',
'1914년 12월, 서부 전선 곳곳에서 적군끼리 참호를 나와 악수하고, 노래하고, 담배와 초콜릿을 나눴어요. 공을 찼다는 기록도 있어요.\n\n며칠 뒤 다시 총을 들어야 했고, 지휘부는 이런 일을 금지했어요. 적도 똑같은 사람이라는 걸 알게 되면 싸우기 어려우니까요.',
'In December 1914, at places along the Western Front, enemies climbed out of trenches, shook hands, sang and swapped tobacco and chocolate. Some accounts mention a kickabout.\n\nSoon they were shooting again, and commanders forbade it. It is hard to fight people once you see they are like you.'],
['물레와 소금', 'Salt and the spinning wheel',
'1930년 간디는 영국의 소금세에 맞서 약 390km를 24일 동안 걸었어요. 바닷가에서 진흙 속 소금 한 줌을 집어 든 것이 "불법"이었죠. 수만 명이 따라 했고 감옥이 가득 찼어요.\n\n총 없이, 누구나 쓰는 소금으로 제국의 불공평함을 보여 준 거예요. 1947년 인도는 독립했지만 분단의 큰 비극도 겪었어요.',
'In 1930 Gandhi walked about 390 km in 24 days against the British salt tax. Picking up a handful of salt by the sea was illegal. Tens of thousands followed and the jails filled.\n\nWithout weapons, with something everyone uses, he exposed an unfair empire. India won independence in 1947, along with the terrible violence of Partition.'],
['실수로 열린 장벽', 'A wall opened by mistake',
'1989년 11월 9일, 동독 대변인이 새 여행 규칙을 발표했어요. 기자가 "언제부터요?"라고 묻자, 서류를 뒤적이다 "제가 아는 한… 즉시"라고 말했어요. 사실은 다음 날부터, 절차를 거쳐야 했는데요!\n\n그 밤 수많은 사람이 검문소로 몰렸고, 결국 문이 열렸어요. 사람들은 장벽 위에서 춤췄어요. 오랜 저항이 쌓인 덕에 말실수가 역사가 된 거예요.',
'On November 9, 1989, an East German spokesman announced new travel rules. Asked when, he shuffled his papers and said, as far as he knew, immediately. It was meant for the next day, with permits!\n\nCrowds flooded the checkpoints until the gates opened, and people danced on the wall. Years of protest turned a slip into history.']
],
timeline: [['1914–18', '1차 세계 대전', 'First World War'], ['1917', '러시아 혁명', 'Russian Revolution'], ['1939–45', '2차 세계 대전과 홀로코스트', 'Second World War and the Holocaust'], ['1945', '유엔 창설, 한국 광복', 'United Nations; Korea liberated'], ['1950–53', '6·25 전쟁', 'Korean War'], ['1989–91', '베를린 장벽 붕괴, 소련 해체', 'Berlin Wall falls; USSR dissolves'], ['1994', '남아공 첫 민주 선거', 'South Africa’s first democratic election']],
key: [['홀로코스트에서 나치는 약 600만 명의 유대인을 학살했고, 다른 많은 사람도 희생됐어요.', 'In the Holocaust the Nazis murdered about six million Jews, and many others.'], ['1948년 세계 인권 선언이 채택됐어요.', 'The Universal Declaration of Human Rights was adopted in 1948.'], ['2차 대전 뒤 아시아·아프리카의 많은 나라가 독립했어요.', 'Many Asian and African nations gained independence after 1945.']],
think: ['20세기에서 인류가 가장 꼭 기억해야 할 교훈 하나를 사건과 함께 설명하세요.', 'Name one lesson of the 20th century we must remember, with an event.'],
quiz: [
['간디의 1930년 행진은 무엇에 항의했나요?', 'Gandhi’s 1930 march protested the…', '소금세|차 가격|철도 요금|인두세', 'Salt tax|Tea price|Rail fares|Head tax', '비폭력 저항이에요.', 'Nonviolent resistance.'],
['베를린 장벽이 열린 해는?', 'The Berlin Wall opened in…', '1989|1945|1961|2001', '1989|1945|1961|2001', '1961년에 세워졌어요.', 'Built in 1961.'],
['6·25 전쟁이 시작된 해는?', 'The Korean War began in…', '1950|1945|1919|1961', '1950|1945|1919|1961', '1953년 정전 협정을 맺었어요.', 'Armistice in 1953.'],
['1948년 유엔이 채택한 것은?', 'What did the UN adopt in 1948?', '세계 인권 선언|베르사유 조약|권리장전|마그나 카르타', 'Universal Declaration of Human Rights|Treaty of Versailles|Bill of Rights|Magna Carta', '캐나다인 존 험프리가 초안 작성에 참여했어요.', 'Canadian John Humphrey helped draft it.'],
['남아공 아파르트헤이트 이후 첫 흑인 대통령은?', 'First Black president of South Africa?', '넬슨 만델라|데즈먼드 투투|콰메 은크루마|마틴 루서 킹', 'Nelson Mandela|Desmond Tutu|Kwame Nkrumah|Martin Luther King', '27년간 수감됐었어요.', 'He had been imprisoned 27 years.']
]});

H.add({ id: 'g12c1', grade: 12, course: I, icon: '🛶', when: '~1774',
title: ['첫 사람들과 첫 만남', 'First Peoples and First Encounters'],
intro: ['캐나다의 이야기는 1867년보다 수천 년 전에 시작돼요.', 'Canada’s story begins thousands of years before 1867.'],
stories: [
['거북섬 이야기', 'Turtle Island',
'여러 원주민 전승에서 하늘에서 떨어진 여인을 동물들이 도와요. 작은 사향쥐가 깊은 물속에서 흙 한 줌을 가져와 거북의 등에 놓자, 땅이 자라났어요. 그래서 북미를 "거북섬"이라 부르기도 해요. 나라마다 이야기는 조금씩 달라요.\n\n이런 구전은 "옛날이야기"만이 아니라 땅과 책임을 가르치는 지식 체계예요.',
'In several Indigenous traditions, animals help a woman who fell from the sky. Little muskrat brings a pawful of earth from deep water, places it on turtle’s back, and land grows. Hence North America is called Turtle Island; versions differ between nations.\n\nSuch oral traditions are not just old tales but systems of knowledge about land and responsibility.'],
['1000년 전의 바이킹', 'Vikings, 1,000 years ago',
'콜럼버스보다 약 500년 앞서, 바이킹이 뉴펀들랜드의 랑스 오 메도즈에 살았던 흔적이 발견됐어요. 2021년 연구는 나무의 나이테에 남은 우주 방사선 흔적을 이용해, 1021년에 그들이 도끼로 나무를 벤 것을 밝혀냈어요!\n\n과학이 역사책의 날짜를 정확히 찍어 준 멋진 사례예요.',
'About 500 years before Columbus, Norse people stayed at L’Anse aux Meadows in Newfoundland. In 2021 scientists used a trace of a cosmic ray burst in tree rings to show that wood there was cut with metal blades in 1021.\n\nA lovely case of science pinning a date in history.'],
['괴혈병을 고친 나무', 'The tree that cured scurvy',
'1535~36년 겨울, 자크 카르티에의 선원들은 괴혈병으로 쓰러졌어요. 이로쿼이어계 사람들이 "아네다"라는 상록수 잎을 달여 마시는 법을 알려 주자 며칠 만에 회복됐어요. 비타민 C가 알려지기 수백 년 전이었죠.\n\n그런데 카르티에는 이후 추장 도나코나를 프랑스로 끌고 갔고, 그는 돌아오지 못했어요.',
'In the winter of 1535-36 Jacques Cartier’s men were dying of scurvy until Iroquoian people showed them a tea from an evergreen called annedda. They recovered within days, centuries before vitamin C was understood.\n\nYet Cartier later took Chief Donnacona to France, and he never returned.']
],
timeline: [['c. 1021', '노르스인의 랑스 오 메도즈', 'Norse at L’Anse aux Meadows'], ['1534', '카르티에의 첫 항해', 'Cartier’s first voyage'], ['1608', '샹플랭, 퀘벡 건설', 'Champlain founds Quebec'], ['1701', '몬트리올 대평화 조약', 'Great Peace of Montreal'], ['1764', '나이아가라 조약', 'Treaty of Niagara']],
key: [['퍼스트 네이션, 이누이트, 메티스는 서로 다른 민족이에요.', 'First Nations, Inuit and Métis are distinct peoples.'], ['두 줄 왐펌은 서로 간섭하지 않고 나란히 가는 관계를 상징해요.', 'The Two Row Wampum symbolizes travelling side by side without interference.'], ['오타와는 알곤킨 아니시나베의 전통적인, 양도되지 않은 영토에 있어요.', 'Ottawa is on the traditional unceded territory of the Algonquin Anishinaabe.']],
think: ['구전, 고고학, 문서 기록의 장점과 한계를 각각 하나씩 쓰세요.', 'Give one strength and one limit each of oral tradition, archaeology and written records.'],
quiz: [
['랑스 오 메도즈와 관련된 사람들은?', 'L’Anse aux Meadows is linked to the…', '노르스(바이킹)|로마인|마야|몽골', 'Norse|Romans|Maya|Mongols', '1021년의 흔적이 있어요.', 'Evidence dates to 1021.'],
['카르티에 선원을 괴혈병에서 구한 것은?', 'What cured Cartier’s crew?', '상록수 잎을 달인 차|커피|설탕|소금', 'Tea from an evergreen|Coffee|Sugar|Salt', '원주민의 의학 지식이에요.', 'Indigenous medical knowledge.'],
['“거북섬”은 무엇을 가리키나요?', '“Turtle Island” refers to…', '북아메리카|아이슬란드|하와이|일본', 'North America|Iceland|Hawaii|Japan', '여러 원주민 전승에서 온 이름이에요.', 'From several Indigenous traditions.'],
['1608년 퀘벡을 세운 사람은?', 'Who founded Quebec in 1608?', '샹플랭|카르티에|울프|맥도널드', 'Champlain|Cartier|Wolfe|Macdonald', '원주민 동맹이 필요했어요.', 'He relied on Indigenous alliances.'],
['메티스에 대한 옳은 설명은?', 'Which is true of the Métis?', '고유한 역사와 문화를 가진 원주민 민족|이누이트의 다른 이름|프랑스 왕족|미국의 주', 'A distinct Indigenous people|Another name for Inuit|French royalty|A US state', '헌법에서도 인정해요.', 'Recognized in the constitution.']
]});

H.add({ id: 'g12c2', grade: 12, course: I, icon: '📜', when: '1774–1867',
title: ['여러 정체성이 만나다', 'Many Identities Meet'],
intro: ['프랑스계, 영국계, 원주민, 왕당파, 이민자. "캐나다인"은 누구였을까?', 'French, British, Indigenous, Loyalist, immigrant: who was “Canadian”?'],
stories: [
['돼지 한 마리 때문에', 'The Pig War',
'1859년, 밴쿠버섬 근처 산후안섬에서 미국 농부가 자기 감자밭을 파헤치던 영국 회사의 돼지를 쏘았어요. 작은 다툼이 군함과 수백 명의 병사가 모이는 대치로 커졌죠.\n\n다행히 사람은 아무도 죽지 않았어요. 유일한 희생자는 돼지! 국경선이 애매하면 얼마나 일이 커지는지 보여 줘요. 섬은 1872년 중재로 미국 땅이 됐어요.',
'In 1859, on San Juan Island near Vancouver Island, an American farmer shot a British company’s pig that was rooting in his potatoes. The quarrel swelled into a standoff with warships and hundreds of soldiers.\n\nNo person died; the only casualty was the pig. Vague borders can escalate. Arbitration gave the island to the US in 1872.'],
['신문을 낸 흑인 여성', 'A Black woman publisher',
'메리 앤 섀드 케리는 1853년 캐나다 웨스트에서 「프로빈셜 프리먼」 신문을 냈어요. 북미에서 신문을 낸 최초의 흑인 여성으로 알려져 있어요. 처음에는 여성이라는 것을 숨기려고 남성 이름을 앞세우기도 했죠.\n\n구호는 "스스로를 믿는 것이 독립으로 가는 참된 길"이었어요.',
'Mary Ann Shadd Cary published the Provincial Freeman in Canada West from 1853, known as the first Black woman newspaper publisher in North America. At first she fronted it with men’s names.\n\nIts motto: self-reliance is the true road to independence.'],
['불타 버린 의회', 'Parliament in flames',
'1849년, 반란 때 재산 피해를 본 사람들에게 보상하는 법이 통과되자, 분노한 군중이 몬트리올의 의회 건물에 불을 질렀어요. 총독 엘긴은 계란 세례를 받으면서도 법 서명을 거두지 않았어요.\n\n자기 생각과 달라도 의회의 결정을 따른 것, 책임 정부가 진짜인지 시험한 순간이었어요.',
'When a bill compensating property losses from the rebellions passed in 1849, a furious mob burned Parliament in Montreal. Governor Elgin, pelted with eggs, did not take back his assent.\n\nHonouring the elected assembly despite the uproar was the real test of responsible government.']
],
timeline: [['1774', '퀘벡법', 'Quebec Act'], ['1793', '어퍼 캐나다 노예제 제한법', 'Upper Canada limits slavery'], ['1846', '오리건 조약(국경 49도)', 'Oregon Treaty: 49th parallel'], ['1849', '의회 방화', 'Parliament burned'], ['1857', '오타와를 수도로 선택', 'Ottawa chosen as capital']],
key: [['영국계와 프랑스계의 이중성은 캐나다 정치의 중심 주제예요.', 'English–French duality is central to Canadian politics.'], ['원주민은 동맹에서 “관리 대상”으로 취급이 바뀌었어요.', 'Policy shifted from treating First Nations as allies to wards.'], ['흑인 공동체는 노바스코샤와 온타리오에 깊은 뿌리가 있어요.', 'Black communities have deep roots in Nova Scotia and Ontario.']],
think: ['“캐나다인다움”을 1850년의 누군가와 오늘의 네가 각각 어떻게 정의할까?', 'How would someone in 1850 and you today define being Canadian?'],
quiz: [
['“돼지 전쟁”의 인명 피해는?', 'Human deaths in the Pig War?', '0명|약 100명|약 1만 명|약 10명', '0|About 100|About 10,000|About 10', '희생자는 돼지뿐이었어요.', 'Only the pig died.'],
['메리 앤 섀드 케리가 한 일은?', 'Mary Ann Shadd Cary was a…', '신문 발행인|장군|총리|탐험가', 'Newspaper publisher|General|Prime minister|Explorer', '「프로빈셜 프리먼」이에요.', 'The Provincial Freeman.'],
['캐나다의 수도로 오타와를 고른 군주는?', 'Which monarch chose Ottawa?', '빅토리아 여왕|루이 14세|조지 3세|엘리자베스 2세', 'Queen Victoria|Louis XIV|George III|Elizabeth II', '1857년이에요.', 'In 1857.'],
['1846년 정해진 서부 국경선은?', 'The 1846 western boundary was the…', '북위 49도선|적도|북위 38도선|본초 자오선', '49th parallel|Equator|38th parallel|Prime meridian', '오리건 조약이에요.', 'The Oregon Treaty.'],
['1849년 의회 방화의 원인이 된 법은?', 'The 1849 riot was over the…', '반란 손실 보상법|국기법|헌장|철도법', 'Rebellion Losses Bill|Flag Act|Charter|Railway Act', '책임 정부의 시험대였어요.', 'A test of responsible government.']
]});

H.add({ id: 'g12c3', grade: 12, course: I, icon: '🎨', when: '1867–1945',
title: ['나라의 얼굴 만들기', 'Shaping a National Identity'],
intro: ['그림, 스포츠, 전쟁, 방송이 "우리"라는 느낌을 만들었어요. 누가 빠졌는지도 봐야 해요.', 'Art, sport, war and broadcasting built a sense of “us”, and left some out.'],
stories: [
['바람과 바위를 그리다', 'Painting wind and rock',
'1920년 토론토에서 "7인의 화가(Group of Seven)"가 첫 전시를 열었어요. 유럽풍 정원 대신 거친 바위, 휘어진 소나무, 눈을 과감한 색으로 그렸죠. 처음엔 "덜 마른 페인트 덩어리" 같은 혹평도 있었어요.\n\n그런데 그 "텅 빈 자연" 그림에는 그곳에 살아온 원주민이 잘 보이지 않아요. 무엇을 안 그렸는지도 중요해요. 서부의 에밀리 카는 원주민 마을과 숲을 자주 그렸어요.',
'In 1920 the Group of Seven held their first show in Toronto, painting rough rock, bent pines and snow in bold colour instead of European gardens. Some critics sneered.\n\nYet their “empty” wilderness rarely shows the Indigenous peoples who lived there. What is left out matters. In the west, Emily Carr often painted Indigenous villages and forests.'],
['승리했지만 이름을 빼앗긴 팀', 'Champions of the court',
'에드먼턴 그래즈는 고등학교 출신 여성들이 만든 농구팀이에요. 1915년부터 1940년까지 500경기 넘게 치러 승률이 약 95%였어요! 농구를 만든 네이스미스가 "가장 훌륭한 팀"이라고 칭찬했대요.\n\n이렇게 대단한 팀인데 왜 많은 사람이 처음 들어 볼까요? 누가 기억되는가도 역사의 질문이에요.',
'The Edmonton Grads, a women’s basketball team that grew out of a high school, played over 500 games from 1915 to 1940 and won about 95%. Naismith, who invented the game, is said to have praised them as the finest team.\n\nSo why have many never heard of them? Who gets remembered is a historical question.'],
['적국 말 같다며 바꾼 도시 이름', 'A city changes its name',
'온타리오의 키치너는 원래 이름이 "베를린"이었어요. 독일계 주민이 많았거든요. 1차 대전 중 반독일 감정이 커지자 1916년 투표를 거쳐 영국 전쟁 장관 키치너 경의 이름으로 바꿨어요. 후보 중에는 "Brock"도 있었고요.\n\n전쟁은 이웃을 의심하게 만들기도 해요.',
'Kitchener, Ontario was once Berlin, home to many of German heritage. Amid wartime anti-German feeling it was renamed in 1916 after a vote, honouring British war secretary Lord Kitchener; “Brock” was among the other names proposed.\n\nWar can turn neighbours into suspects.']
],
timeline: [['1880', '「오 캐나다」 첫 공연', '“O Canada” first performed'], ['1920', '7인의 화가 첫 전시', 'Group of Seven’s first show'], ['1931', '웨스트민스터 법', 'Statute of Westminster'], ['1936', 'CBC 설립', 'CBC founded'], ['1939', 'NFB(국립영화위원회) 설립', 'National Film Board founded']],
key: [['웨스트민스터 법으로 캐나다는 사실상 입법 독립을 얻었어요.', 'The Statute of Westminster gave Canada legislative independence in practice.'], ['공영 방송과 영화는 미국 문화에 맞서 캐나다 이야기를 전하려 했어요.', 'Public broadcasting and film aimed to tell Canadian stories amid US culture.'], ['1880년 「오 캐나다」가 국가로 법제화된 것은 1980년이에요.', '“O Canada” became the official anthem only in 1980.']],
think: ['캐나다를 상징하는 그림 한 장을 고른다면 무엇을 그리고 누구를 포함할까?', 'If you painted one image of Canada, what and who would be in it?'],
quiz: [
['7인의 화가가 주로 그린 것은?', 'The Group of Seven mainly painted…', '캐나다의 자연 풍경|왕족 초상화|공장 기계|우주', 'Canadian landscapes|Royal portraits|Factory machines|Space', '대담한 색을 썼어요.', 'In bold colour.'],
['키치너의 옛 이름은?', 'Kitchener was formerly…', '베를린|런던|파리|빈', 'Berlin|London|Paris|Vienna', '1916년에 바꿨어요.', 'Renamed in 1916.'],
['에드먼턴 그래즈의 종목은?', 'The Edmonton Grads played…', '농구|하키|축구|컬링', 'Basketball|Hockey|Soccer|Curling', '놀라운 승률의 여성팀이에요.', 'A women’s team with a stunning record.'],
['캐나다의 입법 독립과 관련된 1931년 법은?', 'Which 1931 law advanced independence?', '웨스트민스터 법|퀘벡법|인디언법|권리 헌장', 'Statute of Westminster|Quebec Act|Indian Act|Charter', '영국 의회가 통과시켰어요.', 'Passed by the British Parliament.'],
['「오 캐나다」가 공식 국가가 된 해는?', '“O Canada” became official in…', '1980|1867|1880|1965', '1980|1867|1880|1965', '100년이 걸렸어요.', 'It took a century.']
]});

H.add({ id: 'g12c4', grade: 12, course: I, icon: '🏒', when: '1945–현재/present',
title: ['다문화 캐나다, 우리는 누구인가', 'Multicultural Canada: Who Are We?'],
intro: ['하키, 의료 보험, 다문화, 화해. 정체성은 계속 토론 중이에요.', 'Hockey, medicare, multiculturalism, reconciliation: identity is still debated.'],
stories: [
['나라가 멈춘 한 골', 'The goal that stopped a country',
'1972년, 캐나다와 소련의 아이스하키 "서밋 시리즈". 냉전의 자존심 대결이었죠. 마지막 8차전 종료 34초 전, 폴 헨더슨이 결승골을 넣었어요. 학교에서는 수업을 멈추고 TV를 봤대요.\n\n당시를 산 사람들은 아직도 "그때 어디 있었는지" 기억해요. 스포츠가 "우리"를 만드는 순간이에요.',
'In the 1972 Summit Series Canada played the Soviet Union in hockey, a Cold War contest of pride. With 34 seconds left in game eight, Paul Henderson scored the winner. Schools stopped class to watch.\n\nPeople still remember where they were. Sport can make a “we.”'],
['한 마을이 한 가족을', 'A community sponsors a family',
'1979~80년 캐나다는 베트남·캄보디아·라오스 난민 약 6만 명 이상을 받아들였어요. 교회, 이웃 모임 등이 직접 가족을 후원하는 "민간 후원" 제도가 큰 역할을 했어요. 오타와에서는 시장 매리언 듀어가 "프로젝트 4000"을 시작했죠.\n\n1986년 유엔은 캐나다 "국민"에게 난센 난민상을 주었어요. 한 나라의 국민 전체가 받은 드문 사례예요.',
'In 1979-80 Canada accepted more than 60,000 refugees from Vietnam, Cambodia and Laos, with private sponsorship by churches and neighbours playing a major part. In Ottawa, Mayor Marion Dewar launched Project 4000.\n\nIn 1986 the UN gave the Nansen Medal to the people of Canada, a rare honour for a whole population.'],
['한 다리로 뛴 마라톤', 'The Marathon of Hope',
'1980년, 암으로 한쪽 다리를 잃은 22살 테리 폭스는 암 연구 기금을 위해 캐나다 횡단을 시작했어요. 거의 매일 마라톤 거리를 뛰었죠. 143일, 5,373km를 달린 뒤 암이 폐로 번져 멈췄고, 이듬해 세상을 떠났어요.\n\n지금도 매년 학교마다 "테리 폭스 런"이 열려요. 그의 꿈은 계속 달리고 있어요.',
'In 1980 Terry Fox, 22, who had lost a leg to cancer, set out to run across Canada for cancer research, covering close to a marathon a day. After 143 days and 5,373 km the cancer reached his lungs; he died the next year.\n\nSchools still hold the Terry Fox Run. His dream keeps running.']
],
timeline: [['1947', '캐나다 시민권법 발효', 'Canadian Citizenship Act takes effect'], ['1967', '이민 점수제', 'Points system for immigration'], ['1972', '서밋 시리즈', 'Summit Series'], ['1982', '권리 헌장', 'Charter of Rights'], ['1988', '다문화주의법', 'Multiculturalism Act'], ['2015', '진실과 화해 위원회 보고', 'TRC report']],
key: [['점수제는 출신국 대신 학력·언어·직업 능력을 보게 했어요.', 'The points system looked at skills rather than national origin.'], ['다문화주의에는 지지와 함께 비판과 토론도 있어요.', 'Multiculturalism has supporters and critics.'], ['미국과의 관계는 캐나다 정체성의 중요한 배경이에요.', 'The relationship with the US shapes Canadian identity.']],
think: ['너(또는 가족)의 이야기는 캐나다 이야기의 어디에 들어갈까요? 다섯 문장으로 써 보세요.', 'Where does your or your family’s story fit in Canada’s? Write five sentences.'],
quiz: [
['1972년 결승골을 넣은 선수는?', 'Who scored the 1972 winner?', '폴 헨더슨|웨인 그레츠키|테리 폭스|모리스 리샤르', 'Paul Henderson|Wayne Gretzky|Terry Fox|Maurice Richard', '종료 34초 전이었어요.', 'With 34 seconds left.'],
['1986년 난센상을 받은 것은?', 'The 1986 Nansen Medal went to…', '캐나다 국민|하키팀|총리 개인|CBC', 'The people of Canada|A hockey team|A prime minister|CBC', '난민 수용에 대한 상이에요.', 'For welcoming refugees.'],
['테리 폭스 달리기의 목적은?', 'Terry Fox ran to raise money for…', '암 연구|올림픽|새 국기|우주 탐사', 'Cancer research|The Olympics|A new flag|Space', '희망의 마라톤이에요.', 'The Marathon of Hope.'],
['1967년 이민 제도의 변화는?', 'The 1967 immigration change introduced…', '점수제|인두세|직항 규칙|이민 금지', 'A points system|A head tax|Continuous journey rule|A ban', '더 다양한 나라에서 오게 됐어요.', 'It opened doors to more countries.'],
['다문화주의법이 만들어진 해는?', 'The Multiculturalism Act passed in…', '1988|1867|1945|2001', '1988|1867|1945|2001', '정책 발표는 1971년이었어요.', 'The policy dates to 1971.']
]});
})(globalThis.HS);
