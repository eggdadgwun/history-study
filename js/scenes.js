/* AI 그림 장면: SCENES[단원][과] = [[설명 ko, 설명 en, 생성 프롬프트], ...]
   화면과 scripts/generate-images.mjs 가 함께 씁니다. 실존 인물의 얼굴은 만들지 않습니다. */
globalThis.SCENES = {
g7u1: [
[['강이 좁아지는 곳에 자리 잡은 초기 퀘벡', 'Early Quebec where the river narrows', 'A small wooden French trading settlement below a high cliff on the wide St. Lawrence River in the early 1600s, a sailing ship at anchor, birchbark canoes, autumn forest'],
 ['교역소에서 만난 사람들', 'Meeting at a trading post', 'French traders in 17th century clothing and Indigenous people in traditional dress talking respectfully beside furs and metal kettles at a riverside trading post'],
 ['루이스부르 요새', 'The fortress of Louisbourg', 'A large 18th century French stone fortress town on a rocky Atlantic coast, wooden sailing ships in the harbour, grey sea and blue sky']],
[['강을 따라 길게 늘어선 농지', 'Long lots along the river', 'Aerial view of long narrow farm fields running side by side back from a wide river, small stone farmhouses near the water, New France in summer'],
 ['물레방아 앞의 농부들', 'At the seigneur’s mill', 'French Canadian farmers in 18th century clothing carrying sacks of wheat to a stone water mill beside a stream'],
 ['겨울 저녁의 농가', 'A winter evening at home', 'Warm interior of an 18th century French Canadian farmhouse on a winter evening, family around a stone hearth, a woman spinning, a child and a fiddler']],
[['새벽에 떠나는 모피 카누', 'Fur canoes leaving at dawn', 'A large birchbark freight canoe with voyageurs paddling through misty water at sunrise, bundles of furs, pine covered rocky shore'],
 ['비버와 숲', 'The beaver', 'A beaver on its dam in a calm northern forest pond, detailed fur, golden morning light'],
 ['1701년 대평화 회의', 'The Great Peace gathering', 'A large outdoor peace council in 1701 Montreal, many Indigenous delegates in traditional dress and French officials seated in a circle, a wampum belt being presented, dignified mood']],
[['수녀가 가르치는 교실', 'A convent school', 'A 17th century convent classroom in Quebec, a nun teaching young girls to read with books and candles, sunlight through a window'],
 ['퀘벡에 도착한 여성들', 'Women arriving at Quebec', 'Young French women in 1660s dresses carrying small chests, stepping off a wooden ship onto the Quebec shore, townspeople welcoming them'],
 ['시장 풍경: 여러 신분의 사람들', 'A market day', 'A busy 18th century market square in a French colonial town, officials, farmers, craftsmen, nuns and Indigenous traders']]
],
g7u2: [
[['퀘벡 앞 평원의 전투', 'Battle on the plains', 'Two lines of 18th century soldiers, British in red coats and French in white coats, facing each other on an open plain near a walled city, musket smoke, no injuries shown'],
 ['밤에 절벽을 오르는 군대', 'Climbing the cliffs by night', 'Soldiers in 18th century red coats quietly climbing a steep wooded cliff above a river by moonlight, small boats below'],
 ['파리 조약의 서명', 'Signing the treaty', '18th century diplomats in powdered wigs signing a treaty on a long table in an elegant Paris room']],
[['그랑프레의 둑과 농지', 'Dyked fields of Grand-Pré', 'Acadian farmers in the 1700s working on earthen dykes beside green salt marsh fields and wooden houses near the Bay of Fundy'],
 ['배를 기다리는 가족들', 'Families waiting on the shore', 'Sorrowful Acadian families with bundles waiting on a grey beach beside rowing boats and sailing ships, overcast sky, respectful and quiet'],
 ['새 땅 루이지애나', 'A new home in Louisiana', 'A family building a wooden house on stilts beside a Louisiana bayou with mossy cypress trees, 1760s']],
[['원주민 나라들의 회의', 'A council of nations', 'Indigenous leaders in traditional dress holding a serious council around a fire in a Great Lakes forest in the 1760s'],
 ['왕실 선언을 읽는 관리', 'Reading the Proclamation', 'A British official in the 1760s reading a document aloud in a town square to French Canadian townspeople'],
 ['성당 앞의 프랑스계 주민', 'French Canadians at church', 'French Canadian families in 1770s clothing leaving a stone parish church in a village by the river']],
[['북쪽으로 향하는 왕당파', 'Loyalists heading north', 'Families in 1780s clothing travelling north with an ox cart and a flat boat loaded with belongings, forest and river'],
 ['천막촌과 개간', 'Tents and clearing land', 'A 1784 camp of white tents beside a river, men felling trees and women cooking over fires'],
 ['첫 선출 의회', 'A first assembly', '1790s elected representatives debating in a simple wooden hall, formal coats, a speaker at a table']]
],
g7u3: [
[['바다에서의 강제 징집', 'Impressment at sea', 'British naval officers in 1800s uniforms inspecting a line of sailors on the deck of a wooden sailing ship, tense mood'],
 ['국경의 강', 'The border river', 'The wide Niagara River gorge in 1812 with forested banks, a small military post and flags on both sides'],
 ['전쟁 소식', 'News of war', 'Villagers in Upper Canada in 1812 gathering anxiously around a rider who brings a letter, log buildings']],
[['장군과 원주민 지도자의 작전 회의', 'A war council', 'A British officer in red coat and Indigenous leaders studying a map together in a candlelit tent in 1812'],
 ['퀸스턴 하이츠', 'Queenston Heights', 'Soldiers and Indigenous warriors advancing up a steep wooded escarpment above the Niagara River, autumn leaves, cannon smoke, no injuries shown'],
 ['민병대의 훈련', 'Militia drill', 'Farmers of different backgrounds, including Black soldiers, training as militia with muskets in a field in 1812']],
[['숲길을 걷는 로라 세코드', 'A warning through the woods', 'A woman in an 1813 dress and bonnet walking alone through a dense swampy forest at dusk, determined expression'],
 ['불타는 수도의 건물', 'A capital in flames', 'The early White House building burning at night in 1814, seen from a distance, orange sky'],
 ['샤토게의 방어선', 'The line at Châteauguay', 'French Canadian militia behind log barricades in an autumn forest beside a river in 1813']],
[['평화 조약', 'The peace treaty', 'British and American diplomats in 1814 shaking hands in a winter drawing room lit by candles'],
 ['리도 운하 공사', 'Building the Rideau Canal', 'Workers in 1830 building a large stone canal lock with wooden cranes, horses and carts, forest around'],
 ['바이타운의 갑문', 'The locks at Bytown', 'A staircase of stone canal locks leading down to a wide river, 1830s frontier town, boats, summer day']]
],
g7u4: [
[['고향을 떠나는 이민선', 'Leaving home', 'Irish families in 1840s clothing on the deck of a crowded sailing ship, looking back at a green coastline'],
 ['개척지의 통나무집', 'A log cabin clearing', 'A settler family outside a new log cabin in a forest clearing with tree stumps and a small vegetable garden, Upper Canada 1830s'],
 ['이웃이 함께 짓는 헛간', 'A barn-raising bee', 'Many neighbours raising the wooden frame of a barn together on a sunny day in the 1830s, women preparing food']],
[['밤길의 탈출', 'Night journey to freedom', 'A Black family walking quietly through a forest at night following the North Star, hopeful mood, 1850s clothing'],
 ['안전한 집', 'A safe house', 'A kind woman holding a lantern at the door of a farmhouse at night, welcoming tired travellers, 1850s'],
 ['캐나다의 새 학교', 'A new school in Canada', 'Black and white children learning together in a small 1850s wooden schoolhouse with a Black woman teacher']],
[['신문을 찍는 인쇄소', 'A reform newspaper', 'An 1830s print shop with a hand press, a man reading a fresh newspaper, printers working'],
 ['거리의 집회', 'A public meeting', 'A crowd of 1830s townspeople and farmers listening to a speaker standing on a cart in a village square'],
 ['1837년 겨울의 행진', 'Marching in winter', 'A ragged group of farmers with pikes and hunting guns marching along a snowy dirt road in December 1837']],
[['보고서를 쓰는 총독', 'Writing the report', 'An 1830s British governor writing at a large desk with papers and a quill, tall window, winter outside'],
 ['의회의 토론', 'Debate in the assembly', 'An 1840s legislative chamber with members in dark suits debating energetically'],
 ['1849년 국회 화재', 'Parliament on fire', 'A large 19th century parliament building burning at night in Montreal, crowd silhouettes in the street']]
]
};
