/* CHC2D Canadian History since World War I */
(function (H) {
'use strict';
const C = ['CHC2D 1차 대전 이후 캐나다사', 'CHC2D Canadian History since WWI'];

H.add({ id: 'g10u1', grade: 10, course: C, icon: '🌺', when: '1914–1929',
title: ['1차 대전과 광란의 20년대', 'The Great War and the Twenties'],
intro: ['인구 800만이 안 되는 나라에서 60만 명 넘게 군복을 입었어요.', 'A country of under 8 million put more than 600,000 in uniform.'],
stories: [
['전쟁터의 곰, 위니', 'Winnie the war bear',
'1914년, 수의사 해리 콜번 중위는 기차역에서 어미 잃은 새끼 곰을 20달러에 샀어요. 고향 위니펙의 이름을 따 "위니"라고 불렀죠. 위니는 부대의 마스코트가 되었고, 콜번은 전선으로 떠나기 전 곰을 런던 동물원에 맡겼어요.\n\n거기서 위니를 사랑하게 된 꼬마 크리스토퍼 로빈은 자기 곰 인형에 그 이름을 붙였어요. 그 아빠 A. A. 밀른이 쓴 책이 바로 「위니 더 푸」랍니다!',
'In 1914 army veterinarian Harry Colebourn bought an orphaned bear cub at a train station for $20 and named her Winnie, after Winnipeg. She became the unit’s mascot, and before going to the front he left her at the London Zoo.\n\nThere a little boy, Christopher Robin, adored her and gave his teddy bear the name. His father, A. A. Milne, wrote Winnie-the-Pooh!'],
['비미 능선의 아침', 'Morning at Vimy Ridge',
'1917년 4월 9일, 눈발 속에서 캐나다 4개 사단이 처음으로 함께 공격했어요. 병사들은 미리 만든 실제 크기 연습장에서 훈련했고, 졸병에게도 지도를 나눠 주었어요. 장교가 쓰러져도 다음 사람이 길을 알도록요. 포탄이 앞으로 이동하는 속도에 맞춰 바로 뒤를 따라 걸었어요.\n\n며칠 만에 능선을 차지했지만 약 3,600명이 전사했어요. 많은 캐나다인이 이 전투를 나라의 정체성과 연결해 기억해요.',
'On April 9, 1917, in blowing snow, all four Canadian divisions attacked together for the first time. They had rehearsed on full-scale mock ground, and maps went even to ordinary soldiers so that if an officer fell, others knew the way. They walked close behind a creeping barrage.\n\nThey took the ridge within days, at a cost of about 3,600 dead. Many Canadians link the battle to national identity.'],
['여성은 "사람"인가', 'Are women “persons”?',
'믿기 어렵지만 1920년대에 이런 재판이 있었어요. 법의 "persons(사람)"에 여성이 포함되는가? 앨버타의 다섯 여성, "페이머스 파이브"가 질문을 던졌어요. 1928년 캐나다 대법원의 답은 "아니다"였어요!\n\n포기하지 않고 당시 최종 법원인 런던의 추밀원에 갔고, 1929년 "여성도 사람이며, 상원의원이 될 수 있다"는 판결이 났어요. 판결문은 헌법을 "자라고 넓어지는 살아 있는 나무"에 비유했어요.',
'Hard to believe, but in the 1920s a court was asked whether “persons” in the law included women. Five Alberta women, the Famous Five, raised the question. In 1928 the Supreme Court of Canada said no!\n\nThey appealed to the Privy Council in London, then the highest court, which ruled in 1929 that women are persons and may sit in the Senate. It described the constitution as a living tree capable of growth.']
],
timeline: [['1914', '1차 대전 참전', 'Canada enters the First World War'], ['1917', '비미 능선, 징병 위기, 핼리팩스 대폭발', 'Vimy; conscription crisis; Halifax Explosion'], ['1919', '위니펙 총파업', 'Winnipeg General Strike'], ['1922', '밴팅·베스트 팀의 인슐린 첫 치료', 'First patient treated with insulin'], ['1929', '퍼슨스 케이스, 주가 폭락', 'Persons Case; stock market crash']],
key: [['징병 문제는 영어권과 프랑스어권을 크게 갈라놓았어요.', 'Conscription deeply divided English and French Canada.'], ['원주민 수천 명이 참전했지만 돌아와서도 평등한 대우를 받지 못했어요.', 'Thousands of Indigenous people served but did not return to equal treatment.'], ['전쟁 뒤 캐나다는 외교에서 더 독립적인 목소리를 냈어요.', 'After the war Canada sought a more independent voice.']],
think: ['“비미에서 캐나다가 태어났다”는 말에 동의하나요? 찬성과 반대 근거를 써 보세요.', '“Canada was born at Vimy.” Do you agree? Give evidence for and against.'],
quiz: [
['곰 위니의 이름은 어디에서 왔나요?', 'Winnie the bear was named after…', '위니펙|윈스턴 처칠|윈저|겨울(winter)', 'Winnipeg|Winston Churchill|Windsor|Winter', '주인의 고향이에요.', 'Her owner’s home city.'],
['비미 능선 전투가 일어난 해는?', 'When was Vimy Ridge?', '1917|1914|1939|1945', '1917|1914|1939|1945', '1917년 4월이에요.', 'April 1917.'],
['퍼슨스 케이스의 최종 결과는?', 'The Persons Case decided that…', '여성도 법적으로 “사람”이며 상원의원이 될 수 있다|여성은 투표할 수 없다|상원을 없앤다|징병을 폐지한다', 'Women are persons and may be senators|Women cannot vote|Abolish the Senate|End conscription', '1929년 추밀원 판결이에요.', 'The Privy Council ruling of 1929.'],
['인슐린 발견과 관련 있는 곳은?', 'Insulin is linked to researchers at…', '토론토 대학교|하버드|옥스퍼드|파리 대학', 'University of Toronto|Harvard|Oxford|University of Paris', '밴팅, 베스트, 콜립, 매클라우드 팀이에요.', 'Banting, Best, Collip and Macleod.'],
['1917년 징병 위기로 특히 반발이 컸던 곳은?', 'Opposition to conscription was especially strong in…', '퀘벡|영국|유콘|미국', 'Quebec|Britain|Yukon|The US', '프랑스계 캐나다인의 반대가 컸어요.', 'Many French Canadians opposed it.']
]});

H.add({ id: 'g10u2', grade: 10, course: C, icon: '🌪️', when: '1929–1945',
title: ['대공황과 2차 대전', 'Depression and the Second World War'],
intro: ['빵 한 조각이 귀했던 10년, 그리고 세계를 뒤흔든 전쟁.', 'A decade of hunger, then a war that shook the world.'],
stories: [
['말이 끄는 자동차', 'Cars pulled by horses',
'대공황 때 초원에는 가뭄과 흙먼지 폭풍이 겹쳤어요. 기름 살 돈이 없자 사람들은 자동차에서 엔진을 떼고 말이 끌게 했어요. 이 차를 당시 총리 R. B. 베넷의 이름을 따 "베넷 버기"라고 비꼬아 불렀죠.\n\n빈 담뱃갑, 빈 수프도 "베넷"이 붙었대요. 정치인은 힘든 시절의 농담거리가 되기 쉬워요.',
'In the Depression the Prairies suffered drought and dust storms. Unable to buy gas, people removed engines and hitched horses to their cars, mockingly calling them Bennett buggies after Prime Minister R. B. Bennett.\n\nOther makeshift things got his name too. Leaders easily become the punchline of hard times.'],
['탄생만으로 스타가 된 다섯 쌍둥이', 'The Dionne Quintuplets',
'1934년 온타리오 북부에서 디온 다섯 쌍둥이가 태어나 모두 살아남았어요. 우울한 시대의 기적이었죠. 그런데 정부는 아이들을 부모에게서 데려가 "퀸트랜드"에서 길렀고, 관광객 수백만 명이 유리창 너머로 구경했어요.\n\n광고에도 등장해 큰돈이 오갔지만 아이들의 어린 시절은 사라졌어요. 1998년 생존 자매들에게 주 정부가 사과와 보상을 했어요. "귀여운 구경거리" 뒤의 권리 문제를 생각하게 해요.',
'In 1934 the Dionne quintuplets were born in northern Ontario and all survived, a miracle in a gloomy time. But the government took them from their parents and raised them in Quintland, where millions of tourists watched through screens.\n\nThey sold products and drew fortunes, yet lost their childhood. In 1998 Ontario apologized and compensated the surviving sisters.'],
['튤립이 오타와에 피는 이유', 'Why tulips bloom in Ottawa',
'네덜란드가 점령되자 율리아나 공주는 오타와로 피난 왔어요. 1943년 셋째 아기를 낳게 되자, 캐나다는 병원 방을 "어느 나라에도 속하지 않는 곳"으로 선언해 아기가 네덜란드 국적만 갖게 했어요.\n\n1945년 캐나다군은 네덜란드 해방에 큰 역할을 했고, 왕실은 감사의 뜻으로 튤립 구근 10만 개를 보냈어요. 이것이 오타와 튤립 축제의 시작이에요.',
'When the Netherlands was occupied, Princess Juliana took refuge in Ottawa. When her third child was born in 1943, Canada declared the hospital room extraterritorial so the baby would hold only Dutch nationality.\n\nCanadians played a major part in liberating the Netherlands in 1945, and the royal family sent 100,000 tulip bulbs in thanks: the start of Ottawa’s Tulip Festival.']
],
timeline: [['1935', '일자리를 요구한 “오타와로 가자” 행진', 'On-to-Ottawa Trek'], ['1939', '2차 대전 참전', 'Canada enters the Second World War'], ['1942', '디에프 상륙 작전, 일본계 캐나다인 강제 이주', 'Dieppe Raid; Japanese Canadians uprooted'], ['1944', '노르망디 상륙(주노 해변)', 'D-Day at Juno Beach'], ['1945', '전쟁 종료', 'War ends']],
key: [['대공황은 실업 보험 같은 사회 안전망의 필요성을 일깨웠어요.', 'The Depression showed the need for a safety net such as unemployment insurance.'], ['약 22,000명의 일본계 캐나다인이 재산을 빼앗기고 이주·수용됐어요. 1988년 사과와 보상이 있었어요.', 'About 22,000 Japanese Canadians were uprooted and dispossessed; redress came in 1988.'], ['1939년 유대인 난민선 세인트루이스호의 입국을 거부했고, 2018년 사과했어요.', 'Canada refused the Jewish refugees of the St. Louis in 1939 and apologized in 2018.']],
think: ['전쟁 중 “안보”를 이유로 시민의 권리를 빼앗아도 될까? 일본계 캐나다인 사례로 답해 보세요.', 'May rights be removed in wartime for “security”? Use the Japanese Canadian case.'],
quiz: [
['“베넷 버기”는 무엇이었나요?', 'What was a Bennett buggy?', '말이 끄는 자동차|장난감 수레|탱크|유모차', 'A car pulled by horses|A toy cart|A tank|A baby carriage', '기름 살 돈이 없었어요.', 'People could not afford gas.'],
['D-Day에 캐나다군이 상륙한 해변은?', 'Which D-Day beach did Canadians land on?', '주노|오마하|유타|와이키키', 'Juno|Omaha|Utah|Waikiki', '1944년 6월 6일이에요.', 'June 6, 1944.'],
['오타와 튤립 축제와 관련 있는 나라는?', 'The Tulip Festival is linked to…', '네덜란드|프랑스|일본|노르웨이', 'The Netherlands|France|Japan|Norway', '감사의 선물이었어요.', 'A gift of thanks.'],
['2차 대전 중 일본계 캐나다인에게 일어난 일은?', 'What happened to Japanese Canadians?', '강제 이주와 재산 몰수|특별 훈장|세금 면제|해외여행', 'Forced removal and loss of property|Special medals|Tax exemption|Holidays abroad', '1988년 정부가 사과했어요.', 'The government apologized in 1988.'],
['대공황이 시작된 해는?', 'The Great Depression began in…', '1929|1914|1945|1967', '1929|1914|1945|1967', '주가 폭락과 함께였어요.', 'With the market crash.']
]});

H.add({ id: 'g10u3', grade: 10, course: C, icon: '🍁', when: '1945–1982',
title: ['전후의 캐나다', 'Postwar Canada'],
intro: ['아기 붐, 텔레비전, 새 국기, 조용한 혁명, 그리고 권리 헌장.', 'Baby boom, TV, a new flag, the Quiet Revolution and the Charter.'],
stories: [
['국기 하나로 벌어진 대논쟁', 'The Great Flag Debate',
'1964년, 피어슨 총리가 새 국기를 만들자고 하자 나라가 들썩였어요. "영국 전통을 버리냐!"는 반대가 거셌고, 의회에서 300번이 넘는 연설이 오갔어요. 시민들이 보낸 디자인은 수천 개! 비버, 기러기, 별, 하키 스틱까지 있었대요.\n\n결국 빨간 단풍잎이 뽑혔고 1965년 2월 15일 처음 게양됐어요.',
'In 1964 Prime Minister Pearson proposed a new flag and the country erupted. Critics said it abandoned British heritage, and MPs gave more than 300 speeches. Citizens sent thousands of designs, with beavers, geese, stars and even hockey sticks.\n\nThe red maple leaf won and was first raised on February 15, 1965.'],
['총 대신 파란 헬멧', 'Blue helmets',
'1956년 수에즈 위기에서 영국·프랑스·이스라엘이 이집트를 공격해 큰 전쟁이 날 뻔했어요. 외교장관 레스터 피어슨은 "유엔이 평화 유지군을 보내 사이에 서자"고 제안했어요. 이 아이디어로 1957년 노벨 평화상을 받았죠.\n\n처음엔 헬멧을 파랗게 칠할 시간이 없어서 플라스틱 속모자를 급히 칠해 썼다는 이야기도 있어요.',
'In the 1956 Suez Crisis, Britain, France and Israel attacked Egypt and a wider war loomed. Lester Pearson proposed a UN peacekeeping force to stand between the sides, winning the 1957 Nobel Peace Prize.\n\nThe story goes that with no blue helmets ready, troops hastily painted helmet liners.'],
['영화관의 비올라 데스먼드', 'Viola Desmond takes a seat',
'1946년, 흑인 사업가 비올라 데스먼드는 차가 고장 나 노바스코샤의 한 영화관에 들어갔어요. 앞이 잘 안 보여 1층에 앉았는데, 그곳은 백인 전용처럼 운영되고 있었어요. 끌려 나가 하룻밤 갇혔고, 죄목은 놀랍게도 1센트의 "세금 미납"이었어요(1층 표를 팔지 않았으면서!).\n\n2010년 사후 사면을 받았고, 2018년부터 10달러 지폐의 얼굴이 되었어요. 지갑 속 역사예요.',
'In 1946 Black businesswoman Viola Desmond, stuck after car trouble, went to a Nova Scotia cinema. Needing to see well, she sat downstairs, which was reserved in practice for white patrons. She was dragged out and jailed overnight, charged, astonishingly, over one cent of unpaid tax, though she had been refused a downstairs ticket.\n\nShe received a posthumous pardon in 2010 and has appeared on the $10 note since 2018.']
],
timeline: [['1949', '뉴펀들랜드 합류, NATO 가입', 'Newfoundland joins; NATO founded'], ['1960', '조건 없는 원주민 연방 투표권, 퀘벡 조용한 혁명', 'First Nations federal vote without conditions; Quiet Revolution'], ['1967', '엑스포 67', 'Expo 67'], ['1970', '10월 위기', 'October Crisis'], ['1980', '퀘벡 주권 국민투표(부결)', 'Quebec referendum fails'], ['1982', '권리와 자유 헌장, 헌법 본국화', 'Charter of Rights; patriation']],
key: [['의료 보험 제도가 주에서 시작해 전국으로 퍼졌어요(서스캐처원, 토미 더글러스).', 'Medicare began provincially (Saskatchewan, Tommy Douglas) and spread.'], ['1969년 공용어법으로 영어와 프랑스어가 공식 언어가 됐어요.', 'The 1969 Official Languages Act made English and French official.'], ['1971년 다문화주의 정책이 발표됐어요.', 'Multiculturalism became policy in 1971.']],
think: ['권리 헌장의 자유 중 네 생활과 가장 관련 있는 것은 무엇이고 왜인가요?', 'Which Charter freedom matters most in your life, and why?'],
quiz: [
['평화 유지군 제안으로 노벨상을 받은 사람은?', 'Who won a Nobel for peacekeeping?', '레스터 피어슨|피에르 트뤼도|토미 더글러스|맥켄지 킹', 'Lester Pearson|Pierre Trudeau|Tommy Douglas|Mackenzie King', '1957년이에요.', 'In 1957.'],
['현재 국기가 처음 게양된 해는?', 'The maple leaf flag was first raised in…', '1965|1867|1982|1945', '1965|1867|1982|1945', '2월 15일은 국기의 날이에요.', 'February 15 is Flag Day.'],
['10달러 지폐에 실린 인권 인물은?', 'Who is on the $10 note for civil rights?', '비올라 데스먼드|넬리 매클렁|로라 세코드|에밀리 카', 'Viola Desmond|Nellie McClung|Laura Secord|Emily Carr', '2018년 발행이에요.', 'Issued in 2018.'],
['퀘벡의 “조용한 혁명”은?', 'The Quiet Revolution was…', '퀘벡 사회의 빠른 현대화 개혁|무장 전쟁|도서관 규칙|영국 왕의 방문', 'Rapid modernization in Quebec|An armed war|A library rule|A royal visit', '교육·경제에서 큰 변화가 있었어요.', 'Big changes in education and the economy.'],
['권리와 자유 헌장이 생긴 해는?', 'The Charter of Rights dates from…', '1982|1960|1931|1995', '1982|1960|1931|1995', '헌법의 일부예요.', 'Part of the Constitution.']
]});

H.add({ id: 'g10u4', grade: 10, course: C, icon: '🌐', when: '1982–현재/present',
title: ['오늘의 캐나다', 'Canada since 1982'],
intro: ['헌법 논쟁, 국민투표, 새 준주, 화해. 역사는 지금도 쓰이고 있어요.', 'Constitutional fights, a referendum, a new territory and reconciliation: history still being written.'],
stories: [
['깃털 하나의 "아니오"', 'One feather, one “no”',
'1990년, 퀘벡을 헌법에 끌어안으려는 "미치 레이크 합의"는 마감 시간이 정해져 있었어요. 매니토바 주의원이자 크리족인 일라이저 하퍼는 독수리 깃털을 손에 들고 조용히 "아니오"를 말했어요. 원주민이 협상에서 빠졌기 때문이었죠.\n\n절차가 늦어져 합의는 결국 무산됐어요. 한 사람의 차분한 반대가 나라를 멈춰 세운 순간이에요.',
'In 1990 the Meech Lake Accord, meant to bring Quebec into the constitution, faced a deadline. Elijah Harper, a Cree member of the Manitoba legislature, holding an eagle feather, quietly said no, because Indigenous peoples had been left out.\n\nThe delay helped sink the accord: one calm refusal stopped the country.'],
['0.6%의 밤', 'A night decided by half a percent or so',
'1995년 10월 30일, 퀘벡은 캐나다에서 분리할지 다시 투표했어요. 캐나다 전체가 텔레비전 앞에 붙어 있었죠. 결과는 반대 50.6%, 찬성 49.4%. 투표율은 약 93%였어요!\n\n"내 한 표가 뭐가 중요해?"라는 말이 나올 때 떠올릴 만한 밤이에요.',
'On October 30, 1995, Quebec voted again on separating. The whole country watched. The result: No 50.6%, Yes 49.4%, with turnout of about 93%!\n\nRemember that night when someone says one vote does not matter.'],
['사과, 그리고 그 다음', 'An apology, and what comes after',
'2008년, 총리는 의회에서 기숙학교 생존자들에게 공식 사과했어요. 이후 "진실과 화해 위원회"는 약 7,000건에 가까운 증언을 듣고 2015년에 94개의 실천 요청을 발표했어요.\n\n2021년 옛 학교 터에서 표식 없는 무덤 가능성이 확인되며 많은 사람이 오렌지색 옷을 입고 추모했어요. 사과는 끝이 아니라 시작이라는 것이 핵심이에요.',
'In 2008 the prime minister apologized in Parliament to residential school survivors. The Truth and Reconciliation Commission heard close to 7,000 statements and in 2015 issued 94 Calls to Action.\n\nIn 2021 evidence of unmarked graves at former school sites led many to wear orange in mourning. An apology is a start, not an ending.']
],
timeline: [['1988', '일본계 캐나다인 배상 합의', 'Japanese Canadian redress'], ['1995', '퀘벡 국민투표', 'Quebec referendum'], ['1999', '누나부트 준주 탄생', 'Nunavut created'], ['2005', '동성 결혼 전국 합법화', 'Same-sex marriage legal nationwide'], ['2015', '진실과 화해 위원회 최종 보고', 'TRC final report']],
key: [['누나부트는 이누이트가 다수인 준주예요.', 'Nunavut is a territory with an Inuit majority.'], ['미국과의 자유 무역(1989, 이후 NAFTA·CUSMA)은 경제를 바꿨어요.', 'Free trade with the US (1989, then NAFTA and CUSMA) reshaped the economy.'], ['2001년 이후 아프가니스탄 파병 등 국제 역할이 바뀌었어요.', 'After 2001 Canada’s global role shifted, including Afghanistan.']],
think: ['진실과 화해의 실천 요청 중 학교에서 할 수 있는 행동 하나를 제안해 보세요.', 'Propose one action your school could take toward reconciliation.'],
quiz: [
['1999년에 생긴 준주는?', 'Which territory was created in 1999?', '누나부트|유콘|노스웨스트|라브라도', 'Nunavut|Yukon|Northwest Territories|Labrador', '4월 1일에 탄생했어요.', 'Born April 1.'],
['일라이저 하퍼가 손에 든 것은?', 'What did Elijah Harper hold?', '독수리 깃털|국기|망치|단풍잎', 'An eagle feather|A flag|A hammer|A maple leaf', '원주민의 존중과 힘의 상징이에요.', 'A symbol of respect and strength.'],
['1995년 퀘벡 투표 결과는?', 'The 1995 Quebec result was…', '근소한 차이로 분리 반대|압도적 찬성|투표 취소|정확히 동점', 'A narrow No to separation|A landslide Yes|Cancelled|An exact tie', '50.6% 대 49.4%였어요.', '50.6% to 49.4%.'],
['진실과 화해 위원회가 발표한 것은?', 'The TRC issued…', '94개의 실천 요청|새 국기|징병 명령|철도 계획', '94 Calls to Action|A new flag|A draft order|A rail plan', '2015년이에요.', 'In 2015.'],
['2008년 의회 사과의 대상은?', 'The 2008 apology was to…', '기숙학교 생존자|철도 회사|영국 왕실|하키 팬', 'Residential school survivors|Railway firms|The Crown|Hockey fans', '화해의 중요한 걸음이었어요.', 'An important step.']
]});
})(globalThis.HS);
