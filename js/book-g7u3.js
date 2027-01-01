/* 참고서형 본문: 7학년 3단원 1812년 전쟁 */
(function (H) {
'use strict';
H.book('g7u3', {
cover: 'queenston',
coverCap: ['퀸스턴 하이츠 전투(1812)를 그린 19세기 그림. 나이아가라강을 건너는 미국군과 언덕의 전투가 보여요.', 'The Battle of Queenston Heights (1812): American troops crossing the Niagara and fighting on the heights.'],
question: ['작은 식민지 캐나다는 어떻게 미국의 침공을 막아 냈고, 누가 그 대가를 치렀을까?', 'How did the Canadian colonies withstand invasion, and who paid the price?'],
goals: [
['1812년 전쟁의 원인을 세 가지 이상 말할 수 있다.', 'Name at least three causes.'],
['주요 전투와 인물을 지도와 연표에 연결할 수 있다.', 'Link key battles and people to place and time.'],
['원주민, 프랑스계, 흑인, 여성의 역할을 설명할 수 있다.', 'Explain the roles of different groups.'],
['전쟁의 결과와 리도 운하 건설의 관계를 설명할 수 있다.', 'Explain the results, including the Rideau Canal.']
],
lessons: [
{ title: ['전쟁은 왜 일어났나', 'Why did war break out?'],
blocks: [
['p', '19세기 초 영국은 프랑스의 나폴레옹과 큰 전쟁을 하고 있었어요. 그 사이에 낀 미국은 영국에 불만이 쌓였고, 1812년 6월 영국에 선전 포고를 했어요. 영국령인 캐나다가 공격 목표가 됐어요.', 'Britain was locked in war with Napoleon. Caught between, the United States grew angry and declared war in June 1812, making the British colonies of Canada the target.'],
['table', [['원인', 'Cause'], ['무슨 일이었나', 'What happened']], [
[['해상 문제', 'At sea'], ['영국 해군이 미국 배의 선원을 강제로 데려감(impressment), 프랑스와의 무역을 막음', 'The Royal Navy impressed sailors and blocked trade with France']],
[['서부 팽창', 'Expansion'], ['미국 정착민이 서쪽 원주민 땅으로 밀고 들어감. 영국이 원주민 저항을 돕는다고 의심', 'Settlers pushed west; Britain was blamed for aiding resistance']],
[['캐나다 욕심', 'Ambition for Canada'], ['"전쟁파" 의원들은 캐나다 점령이 쉬울 것이라 주장', 'War Hawks said taking Canada would be easy']],
[['명예', 'National honour'], ['신생국의 자존심을 지키자는 여론', 'A young nation defending its honour']]]],
['img', 'impress', '영국 해군의 강제 징집을 보여 주는 그림. 선원을 억지로 끌고 가는 모습이에요.', 'A picture of impressment: sailors seized for naval service.'],
['h', '누가 더 강했나', 'Who seemed stronger?'],
['table', [['', ''], ['미국', 'United States'], ['영국령 캐나다', 'British North America']], [
[['인구', 'Population'], ['약 750만 명', 'about 7.5 million'], ['약 50만 명', 'about 500,000']],
[['군대', 'Forces'], ['수는 많지만 훈련 부족', 'Numerous but poorly trained'], ['적지만 훈련된 영국군 + 민병대 + 원주민 전사', 'Few regulars, plus militia and Indigenous warriors']]]],
['note', '시험 포인트: 원인을 "바다(징집·무역) + 땅(팽창·원주민) + 정치(전쟁파)"로 묶어 외우세요.', 'Memory tip: sea (impressment, trade), land (expansion) and politics (War Hawks).']
],
check: [
['impressment(강제 징집)란?', 'What is impressment?', '영국 해군이 배의 선원을 억지로 데려가 복무시키는 것.', 'Forcing sailors into the navy.'],
['미국이 캐나다를 쉽게 점령할 거라 본 이유는?', 'Why did Americans expect an easy win?', '인구가 훨씬 많고 영국은 유럽 전쟁에 바빴으며, 미국 출신 정착민이 도울 거라 기대했어요.', 'Far more people, Britain busy in Europe, and hopes that American-born settlers would help.']
] },
{ title: ['1812년: 첫해의 방어', '1812: holding the line'],
blocks: [
['p', '어퍼 캐나다를 지휘한 아이작 브록(Isaac Brock) 장군은 먼저 움직였어요. 쇼니 지도자 테쿰세(Tecumseh)와 힘을 합쳐 1812년 8월 디트로이트 요새의 항복을 받아냈어요. 이 승리로 많은 사람이 "막을 수 있다"는 자신감을 얻었어요.', 'General Isaac Brock acted first. With the Shawnee leader Tecumseh he took Detroit in August 1812, and the victory gave people confidence that the colony could be held.'],
['pair', ['brock', '아이작 브록 장군의 초상. 퀸스턴 하이츠에서 전사했어요.', 'General Brock, killed at Queenston Heights.'], ['tecumseh', '테쿰세의 초상으로 전해지는 후대 그림. 그의 확실한 실물 초상은 남아 있지 않아요.', 'A later portrait said to show Tecumseh; no certain likeness survives.']],
['h', '테쿰세가 영국과 손잡은 이유', 'Why Tecumseh allied with Britain'],
['flow', [['미국의 땅 밀어내기', 'American land pressure'], ['원주민 연합 결성', 'Building a confederacy'], ['영국과 동맹', 'Alliance with Britain'], ['원주민 영토를 지키려는 목표', 'Goal: protect a homeland']]],
['h', '퀸스턴 하이츠(1812년 10월)', 'Queenston Heights'],
['img', 'brockdeath', '브록 장군의 죽음을 그린 19세기 판화. 언덕을 되찾으려 돌격하다 쓰러졌어요.', 'A 19th-century print of Brock’s death as he charged to retake the heights.'],
['p', '브록은 전사했지만, 하우데노사우니 전사들(존 노턴이 이끈)이 미국군을 붙잡아 두는 사이 지원군이 도착해 승리했어요. 흑인 병사 부대(Coloured Corps)도 함께 싸웠어요.', 'Brock fell, but Haudenosaunee warriors under John Norton pinned the Americans until reinforcements won the day. The Coloured Corps of Black soldiers also fought.']
],
check: [
['디트로이트 승리에 힘을 합친 두 사람은?', 'Who combined to take Detroit?', '브록 장군과 테쿰세.', 'Brock and Tecumseh.'],
['퀸스턴에서 원주민 전사의 역할은?', 'Role of Indigenous warriors at Queenston?', '미국군을 붙잡아 지원군이 올 시간을 벌었어요.', 'They held the Americans until reinforcements arrived.']
] },
{ title: ['1813~1814년: 전투와 사람들', '1813–1814: battles and people'],
blocks: [
['table', [['해', 'Year'], ['사건', 'Event'], ['의미', 'Meaning']], [
[['1813', '1813'], ['요크(토론토) 점령당함', 'York occupied'], ['수도의 공공건물이 불탐', 'Public buildings burned']],
[['1813', '1813'], ['비버 댐 전투', 'Beaver Dams'], ['로라 세코드의 경고 뒤 원주민 전사들이 승리', 'Indigenous victory after Secord’s warning']],
[['1813', '1813'], ['템스강 전투', 'The Thames'], ['테쿰세 전사, 연합이 무너짐', 'Tecumseh killed; confederacy collapsed']],
[['1813', '1813'], ['샤토게·크라이슬러 농장', 'Châteauguay and Crysler’s Farm'], ['몬트리올을 지킴(프랑스계 민병 활약)', 'Montreal saved']],
[['1814', '1814'], ['런디스 레인', 'Lundy’s Lane'], ['가장 치열한 전투 중 하나', 'One of the bloodiest']],
[['1814', '1814'], ['영국군의 워싱턴 방화', 'Washington burned'], ['백악관과 의사당이 불탐', 'White House and Capitol burned']]]],
['h', '로라 세코드의 32km', 'Laura Secord’s walk'],
['img', 'secord', '노년의 로라 세코드(19세기 사진). 길의 마지막 구간에서는 원주민 전사들이 안내했어요.', 'Laura Secord in old age; Indigenous warriors guided her on the last stretch.'],
['p', '1813년 6월, 세코드는 집에 머물던 미국 장교들의 말을 듣고 약 30km를 걸어 영국군에 알렸어요. 이틀 뒤 비버 댐에서 원주민 전사들이 미국군을 항복시켰어요.', 'In June 1813 Secord overheard American officers and walked about 30 km to warn the British; two days later Indigenous warriors forced an American surrender at Beaver Dams.'],
['pair', ['salaberry', '샤를 드 살라베리. 샤토게에서 적은 병력으로 미국군을 막았어요.', 'Charles de Salaberry, who stopped a larger army at Châteauguay.'], ['washington', '1814년 워싱턴이 불타는 장면을 그린 당시 판화.', 'A period print of Washington burning in 1814.']],
['note', '역사적 관점: 같은 전쟁도 미국은 "제2의 독립 전쟁", 캐나다는 "나라를 지킨 전쟁", 원주민에게는 "땅을 지키려다 동맹에게 잊힌 전쟁"으로 기억되기도 해요.', 'Perspectives: a second war of independence for Americans, a defence of home for Canadians, and for many nations a war after which their allies let them down.']
],
check: [
['테쿰세가 전사한 전투는?', 'Where was Tecumseh killed?', '1813년 템스강 전투.', 'The Battle of the Thames, 1813.'],
['프랑스계 민병이 몬트리올을 지킨 전투는?', 'Where did French Canadian militia defend Montreal?', '샤토게 전투(1813).', 'Châteauguay, 1813.']
] },
{ title: ['평화와 결과, 그리고 리도 운하', 'Peace, results and the Rideau Canal'],
blocks: [
['img', 'ghent', '겐트 조약 서명(1814년 12월 24일)을 그린 그림. 전쟁 전의 국경으로 돌아가기로 했어요.', 'The signing of the Treaty of Ghent, 24 December 1814: borders returned to the prewar line.'],
['table', [['누구', 'Who'], ['결과', 'Outcome']], [
[['영국·미국', 'Britain and the US'], ['영토 변화 없음, 이후 국경이 대체로 평화롭게 유지', 'No land changed; the border mostly stayed peaceful']],
[['캐나다 식민지', 'The Canadas'], ['"미국과 다르다"는 의식이 자람, 미국 출신 이주에 경계', 'A sense of being distinct; wariness of American settlers']],
[['원주민 나라들', 'Indigenous nations'], ['약속받은 영토를 얻지 못하고 영향력이 크게 줄어듦', 'No promised homeland; influence declined']]]],
['h', '리도 운하: 전쟁이 남긴 대비', 'The Rideau Canal'],
['p', '세인트로렌스강은 미국 국경이라 전쟁이 나면 보급선이 끊길 수 있었어요. 영국은 오타와에서 킹스턴까지 잇는 리도 운하를 1826~1832년에 지었어요. 존 바이(John By) 중령이 공사를 이끌었고, 많은 아일랜드·프랑스계 노동자가 사고와 말라리아로 목숨을 잃었어요. 공사 마을 바이타운이 훗날 오타와가 됐어요.', 'Because the St. Lawrence ran along the US border, Britain built the Rideau Canal from Ottawa to Kingston (1826–32) under Colonel John By. Many Irish and French Canadian workers died of accidents and malaria. The camp, Bytown, became Ottawa.'],
['img', 'rideau', '리도 운하 공사와 갑문을 그린 토머스 버로스의 수채화(1830년 무렵). 공사에 참여한 사람이 직접 그린 1차 사료예요.', 'A watercolour of the Rideau works by Thomas Burrowes, who worked on the canal: a primary source.'],
['note', '오늘날 리도 운하는 유네스코 세계 유산이고, 겨울에는 스케이트장이 돼요.', 'Today the canal is a UNESCO World Heritage Site and a winter skateway.']
],
check: [
['겐트 조약의 핵심은?', 'Key term of Ghent?', '전쟁 전 상태(국경)로 돌아감.', 'A return to the prewar border.'],
['리도 운하를 만든 이유는?', 'Why build the Rideau Canal?', '미국 국경을 피한 안전한 군수 보급로를 만들려고.', 'A safe supply route away from the border.']
] }
],
cause: [
[['나폴레옹 전쟁', 'Napoleonic Wars'], ['징집·무역 제한', 'Impressment and trade limits'], ['미국의 선전 포고', 'US declares war'], ['캐나다 침공', 'Invasion of Canada']],
[['전쟁의 경험', 'Experience of invasion'], ['국경 방어 걱정', 'Worry about the border'], ['리도 운하·요새 건설', 'Rideau Canal and forts'], ['바이타운(오타와) 성장', 'Bytown, later Ottawa']]
],
compareTitle: ['비교: 세 나라가 본 결과', 'Compare the outcomes'],
compare: [[['구분', ''], ['미국', 'US'], ['영국·캐나다', 'Britain and Canada'], ['원주민', 'Indigenous nations']], [
[['목표', 'Goal'], ['해상 권리, 팽창', 'Maritime rights, expansion'], ['식민지 방어', 'Defend the colonies'], ['땅을 지키기', 'Keep their lands']],
[['결과', 'Result'], ['영토는 그대로, 자존심 회복', 'No gain in land, pride restored'], ['방어 성공', 'Defence held'], ['가장 큰 손실', 'Greatest loss']]]],
exam: [
['전쟁의 원인 세 가지 이상', 'Three or more causes'],
['브록·테쿰세·세코드·살라베리의 역할', 'Roles of Brock, Tecumseh, Secord, Salaberry'],
['원주민 동맹의 기여와 전후 결과', 'Indigenous contributions and outcomes'],
['겐트 조약의 내용', 'Terms of Ghent'],
['리도 운하를 지은 이유', 'Why the Rideau Canal was built']
]
});
})(globalThis.HS);
