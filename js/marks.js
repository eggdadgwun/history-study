/* 서술형 1차 채점 / first marking of written answers.
   외부 AI 없이, 답에 기준마다 필요한 표현이 있는지만 찾는다. 뜻을 이해하는 것이 아니므로 결과는 고칠 수 있는 1차 점수다.
   한 줄이 기준 하나: 한국어 ;; English.  | 또는,  & 모두 있어야 함,  2# 와 / 는 그중 두 가지 이상,  ~ 는 같은 문장 안에서 가까이,
   맨 앞 ? 는 주장·연결·균형처럼 표현만 보고는 알기 어려운 기준.  한국어는 띄어쓰기를 없애고 찾는다. */
(function (G) {
  'use strict';
  const HS = G.HS;
  const WORDS = {
    '@judge': ['생각(한|해|합|함|된|됩)|(라고|다고|으로)(본|봅|봐)|볼수있|할수있|평가(한|할|해|된)|따라서|그러므로|결론|결국|해야(한|합|해|된)|내의견|내입장|나는|저는|옳|잘못', 'i (think|believe|argue|feel|would say)|in my (view|opinion)|overall|in conclusion|therefore|thus|should|must|on balance|ultimately|in the end'],
    '@but': ['하지만|그러나|반면|지만|그래도|동시에|한편|불구하고|는데도|으나', 'but\\b|yet\\b|however|although|though|while|whereas|despite|even so|on the other hand|at the same time|nevertheless|at the cost'],
    '@why': ['때문|해서|어서|아서|워서|므로|그래서|따라서|결과|으로인해|탓|덕분|니까|하여|이어졌|이어져|바탕|계기', 'because|since\\b|so\\b|therefore|thus|led to|leading to|as a result|result(s|ed) in|caus(e|ed|ing)|due to|which (made|meant)|this (made|meant)|trigger|push(ed)? ']
  };
  const RULES = `
g7u1.0
(왕|국왕|프랑스)~땅|땅을~(나눠|나누|빌려|받)|토지~(나눠|나누|빌려|분배|받|하사)|(왕|영주|세뉴르|세뇌르)~(나눠|나누|주었|줬|빌려) ;; (king|crown|france)~(land|grant)|land~(grant|divid|lease|given|rent)|(grant|lease|rent|gave|divid)\\w*~(land|lots?|strips?|plots?)
(농민|아비탕|소작|주민)~(세금|세를|세와|세,|지대|부역|소작료|노동|일을|곡식|돈을)|부역|지대를|소작료|(농민|농부|아비탕)~(바치|바쳐|내야|냈) ;; (habitants?|farmers?|tenants?|peasants?)~(dues|rent|tax|labou?r|work|pay|paid|farm)|corv[eé]e|cens|(had to|must) (pay|work|give)
방앗간|제분소|(영주|세뇌르|세뉴르)~(길|도로|교회|보호|마련|지어|지을|짓)|곡식을빻|밀가루를빻|(영주|세뇌르|세뉴르)~(세워|도와|돌봐|제공) ;; mills?|(seigneurs?|lords?)~(road|church|protect|build|built|provid)|grind|grain
g7u1.1
프랑스~(이익|돈|부유|수익|이득|확장|넓|내륙|나아|벌|성장|탐험)|프랑스~(부자|팔아|상인|요새|강해) ;; (france|french)~(profit|money|rich|wealth|expan|grew|inland|territor|explor|earn|gain)|(france|french)~(sold|fort|power|strong)
(원주민|휴런|웬다트)~(교역|동맹|물건|도구|금속|총|냄비|거래|무역품|얻)|(원주민|휴런|웬다트)~(친구|바꾸|바꿨|받|칼|담요) ;; (indigenous|nations?|first nations|wendat|peoples)~(trad(e|ed|ing) (goods|for)|goods|tools?|all(y|ies|iance)|metal|guns?|kettles?|gain)|alliances?|(indigenous|nations?|wendat)~(got|received|blankets?|knives|partners?|friends?)
전쟁|질병|전염병|천연두|병이|병에|싸움|갈등|비버~(줄|사라)|의존하게 ;; wars?|diseases?|smallpox|epidemics?|sickness|conflicts?|fighting|illness|depend(ent|ence)|overhunt
g7u2.0
(프랑스계|프랑스인|프랑스사람|프랑스어|가톨릭)~(많|다수|대부분|훨씬)|인구~(많|다수|대부분)|영국인~적|(프랑스계|프랑스사람|프랑스인)~(숫자|수가) ;; majority|(most|more|many)~(french|catholic)|(french|catholics?|canadiens)~(outnumber|more|most|many|larger)|outnumber|few (british|english)|small number of (british|english)|(french|catholics?)~(population|numbers)
(남쪽|13개|13|미국|아메리카)~(식민지|불안|반란|혁명|독립|불만|저항|위협)|(식민지|미국인)~(불안|반란|혁명|독립|불만)|(남쪽|미국|식민지)~(들고일어|일어날|화가|싸우)|보스턴 ;; (south|thirteen|13|american)~(unrest|rebel|revol|colon|independen|threat|trouble|angry|restless)|(unrest|rebel|revol|trouble|anger)\\w*~(south|thirteen|13|american)|(thirteen|american?)~(revolt|anger|war|protest)|(revolt|uprising)~(america|colon)
충성|(편으로|편이|편에)|지지를|협조|반란을(막|일으키지)|달래|마음을얻|자기편|배신하지|미국편|합류|말을잘듣 ;; loyal|allegiance|on (their|its|britain's) side|support|keep~(peace|calm|happy)|prevent~(rebel|revolt|uprising)|win~over|(not|n't|from) (want|join)\\w*~(join|americans?|them|revolt|rebel)|stay~(calm|with|british)|friendly|win the trust
g7u2.1
1755|강제|추방당|쫓아|쫓겨|내쫓|흩어|끌려|배에태|떠나게|몰아냈|집에서|보내버|배로|배에실 ;; 1755|forc(ed|ibl)|expel|removed|removal|shipped|scattered|uproot|driven|kicked out|(put|load|sent|threw|thrown)\\w*~(ships?|boats?|away|out of)|thrown out|made to leave|made them leave|lost their homes|deported to|moved by force
안보|(영국|영국군)~(걱정|의심|불안|두려|우려|믿지|위협)|충성(맹세|서약)|프랑스편|프랑스를도|군사|기지|전쟁에서~도울|프랑스와~(친|연결|가까) ;; security|(britain|british|english)~(fear|worr|suspect|distrust|afraid|threat|did not trust|didn't trust)|oath|side with (the )?french|military|spies|might (help|join|support)|strategic
중립|죄없|무고|(전체|모두|모든)~(처벌|벌|쫓|추방|주민|사람|삶)|가족~(흩|헤어|갈라)|억울|잘못이없|민간인|전쟁에끼|편을들지|아무편|평화롭|농사만|모두~(잃|고통)|인종청소|문화~(사라|파괴) ;; neutral|innocent|(whole|entire|all)~(people|population|communit|acadian)|famil(y|ies)~(separat|split|apart|torn)|civilians?|(not|never|n't)~(side|sides|fight|part)|peaceful|did nothing wrong|farmers|ethnic cleansing|lost everything|everyone
g7u3.0
징집|선원|(무역|교역|해상|바다)~(막|제한|방해|봉쇄|문제|통제)|배를(나포|빼앗|세우)|배를~(뒤|세워|잡|막)|프랑스와~무역|끌고|끌려 ;; impress|sailors?|(trade|shipping|sea|maritime|ships?)~(limit|restrict|block|stop|interfer|grievance|ban|seiz)|blockade|kidnap~|seamen|(stop|search|board)\\w*~ships|navy
팽창|확장|(서부|서쪽|땅|영토|캐나다)~(원|넓|차지|욕심|탐|진출|갖|빼앗)|원주민~(저항|돕|도와|지원|무기|편|막)|테쿰세|매파|(땅|영토|서쪽|캐나다)~(더|가지|점령|합치|늘리)|(원주민|인디언)~(총|도움|손잡) ;; expan|war hawks?|(west|land|territor|canada)~(want|take|grab|gain|conquer|annex|settle)|want~(west|land|territor|canada)|(indigenous|nations?|tecumseh|first nations)~(resist|support|arm|help|aid)|(support|arm|help|aid|blam)\\w*~(indigenous|nations?|tecumseh)|more land|(british|britain)~(weapons|guns|arming|help)~(indigenous|nations?|first)|settlers
?@why|분노|화가|불만|선전포고|전쟁을(선포|시작|일으)|참지|그래서전쟁|전쟁이|맞서 ;; @why|ang(er|ry)|declar|outrage|resent|went to war|start(ed)?|provok|furious|upset
g7u3.1
(전사|원주민|동맹|연합)~(싸|도왔|도와|지켰|막|정찰|기습|결정적|승리|이겼|이기|기여했|점령)|정찰|기습|매복|(전사|원주민)~(함께|큰역할|용감|중요|힘|앞장)|길을안내|정보를 ;; (warriors?|nations?|indigenous|all(y|ies)|confederacy)~(fought|fight|help|defend|scout|ambush|decisive|captur|win|won|victor|stopp)|scouts?|ambush|(helped|fought|fighting)~|guides?|crucial|important allies|turned the tide|defeat
테쿰세|디트로이트|퀸스턴|비버댐|비버댐스|샤토게|모라비안|템스|존노턴 ;; tecumseh|detroit|queenston|beaver dams|ch[aâ]teauguay|moraviantown|thames|norton|mackinac
(약속|땅|영토)~지켜주지|약속~(지켜지지|지키지|깨|어겼|어기|못받)|(땅|영토|나라)~(얻지|받지|못|빼앗|잃)|배신|무시(당|되|했)|겐트조약~(원주민|땅)|(땅|영토)~(계속|줄어|밀려|차지|사라)|잊|보상~(없|못)|얻은것이없|버림받 ;; (promis|treat)\\w*~(not kept|broke|ignored|unkept|never|forgotten)|(not|never|no|lost|without)~(territor|land|homeland|state)|betray|abandon|ignored|land~(taken|stolen|shrank|settlers)|(took|taking|stole)~land|got nothing|forgot|settlers~(took|moved|pour)
g7u4.0
(소수|엘리트|부자|특권|패밀리콤팩트|가족협약|샤토파벌|샤토클리크|총독)~(권력|독점|지배|정치|마음대로|쥐|차지|다스)|패밀리콤팩트|샤토클리크|가족협약|독점|(부자|귀족|몇명|일부|집안|친구)~(정치|정부|자리|권력|결정)|불공평한정치|낙하산 ;; elites?|family compact|ch[aâ]teau clique|oligarch|(few|small group|rich|governor)~(power|control|rul|govern)|(rich|wealthy|same|few)~(famil|friends|people|men)|not democratic|corrupt|unfair government|land and jobs
(의회|개혁|요구|92개|결의)~(거절|거부|무시|받아들이지|들어주지|안들|힘이없|권한이없)|러셀(의)?(10|결의)|(의회|의원|뽑힌)~(무시|소용|권한|거절|힘)|개혁을|말을듣지|들어주지않 ;; (assembl|reform|demand|request|resolution|petition)\\w*~(refus|reject|ignor|den(y|ied)|turned down|no power)|(refus|reject|ignor|denied)\\w*~(assembl|reform|demand|request|resolution|petition)|(assembl|elected)\\w*~(little|no|not|weak|power)|would not listen|did not listen|didn't listen|refused to|changes? (was|were) (refus|reject)
경제|흉작|가난|빚|불황|(먹고)?살기(가)?(힘|어려)|농사가|물가|실업|굶|흉년|배고|배가고|돈이없|은행|생활이|세금이|작물|밀값 ;; econom|poor|poverty|crop|harvest|debt|depression|hard times|hardship|hunger|recession|prices|hungry|starv|no money|banks?|unemploy|lost~(farms|jobs)|cost of
g7u4.1
?영향을(주었|줬|끼쳤|미쳤|준)|변화를(가져|이끌|만들|일으)|바꾸|바꿨|@judge|성공|실패했지만|소용|바뀐|바뀌|달라진 ;; yes|no[,.]|did (still )?(bring|change|lead|help)|they (still )?(brought|changed|led|helped)|brought~change|even though|@judge|useless|worth|success|made (a|no) difference|helped|forced britain
더럼|(조사|보고서)~(보냈|썼|나왔) ;; durham|report
1841|1848|책임정부|통합|연합법|합쳐|하나로합|상부캐나다와하부|하나의식민지|민주주의~(발전|시작)|선거로뽑~정부 ;; 1841|1848|responsible government|union|united (the )?(canadas|province)|merged|one (colony|province)|joined together|democra|elected (government|assembly)~(power|control)
g8u1.0
교착|(정치|의회|정부)~(막|멈|마비|안정|다툼|결정하지|바뀌)|정부가(자주|계속)|(정부|선거|의회)~(무너|힘들|싸우|못|반반|비김)|해결되지|의견이~(달라|갈) ;; deadlock|(politic|government|parliament)\\w*~(stuck|stall|gridlock|unstable|collapse|fell|paralys|could not|couldn't|kept)|(elections?|laws?)~(again|nothing|pass|every)|could not agree|couldn't agree|(no|little|nothing) (could )?(get )?(agree|done|decid)|double majority|kept (falling|failing|changing)|stalemate
방어|국방|(미국|페니언)~(위협|침략|공격|두려|무서|쳐들어|침입|합병|걱정)|페니언|지키|군대|안전|침공|공격|미국을막|미국~(쳐들|커|강|무서|전쟁)|남북전쟁 ;; defen[cds]|(us|u\\.s\\.|american?s?|united states|fenians?)~(threat|attack|inva|annex|fear|raid|danger)|(threat|attack|inva|fear|protect)\\w*~(us\\b|u\\.s\\.|america|united states)|fenian|army|protect|safe|military|strong(er)? against|civil war|manifest destiny
무역|철도|교역|상호호혜|시장|호혜|기차|사고팔|물건을|관세|수출|경제 ;; trad(e|ing)|rail|reciprocity|markets?|train|sell|buy|goods|econom|tariff|market
g8u1.1
원주민|메티스|이누이트|퍼스트네이션 ;; indigenous|first nations?|m[eé]tis|inuit|aboriginal|native
여성|여자|흑인|중국인|아시아|노동자|가난한|재산이없|(백인|남자|남성)~(만|끼리|뿐) ;; wom[ae]n|black|chinese|asian|working|poor|minorit|only~men|rich|immigrants
오늘|지금|현재|아직|이후|나중|후손|까지도|계속|인디언법|기숙학교|화해|요즘|권리를~(찾|위해|싸)|후에|여전히|불평등이|(문제|결과)~(남|이어|되) ;; today|still|now|present|later|modern|ongoing|continu|indian act|residential school|reconcil|legacy|(this is why|that is why)|these days|nowadays|fight(ing)? for|led to|lasting|for (years|decades|generations)|until
g8u2.0
함께(쓰|사용|나누|나눠|살|이용)|같이(쓰|사용|살|이용|나누)|공유|나눠쓰|나누어쓰|공존|(원주민)~(나누|빌려)|빌려주|빌려준|평화롭게|우정|땅은~(주인|가질수없|팔수없) ;; shar(e|ed|ing)|together|co-?exist|(both|lend|borrow|use)~land|friend|peace|living side|use the land|could not be (owned|sold)|no one owns?|lend
양도|넘겨|넘긴|넘겼|포기|(정부|캐나다)~(샀|사들|소유|가져|차지|얻|산것)|팔(았|아넘|린)|(정부|캐나다|왕)~(땅|소유|완전히|영원히|산)|사들|구입 ;; surrender|ced(e|ed|ing)|g[ia]v(e|en|ing)? up|(government|canada|ottawa)~(own|bought|purchas|took|gain|belong|transfer)|sold|transfer|(government|canada|crown|ottawa)~(land|extinguish|title|sale|forever|full)|bought|purchase|sale
오늘|지금|현재|아직|계속|소송|재판|분쟁|다툼|법정|요즘|법원|청구|보상~|싸우고|여전히 ;; today|still|nowadays|these days|continu|dispute|court|lawsuit|land claims?|ongoing|conflict|present|to this day|compensation|claims|broken promises|this is why|not (been )?settled|court cases|protest
g8u2.1
(나라|동서|동쪽|캐나다|전국)~(잇|이어|연결|통합|하나|묶)|정착|이민자|연결|통합|무역이|경제~(발전|성장)|이사|서부~(살|갈|이동|도시|마을|농)|도시가|빨리|빠르게|브리티시컬럼비아|물건을|운송|운반|수송|하나의나라 ;; unit(ed|y|e|ing)|connect|link|join|settle|trade|econom|immigra|brought~together|(move|travel|go|ship)\\w*~(west|faster|quick|goods|easily|across)|british columbia|towns|opened the west|country together|economy|grow
(원주민|메티스|평원)~(땅|쫓|밀려|잃|빼앗|굶|희생|버펄로|저항|피해|사라|대가)|버펄로|(원주민|메티스)~(고향|보호구역|살던|괴롭|죽|굶주|반란|잃어)|들소|리엘|보호구역 ;; (indigenous|m[eé]tis|first nations?|plains)~(land|lost|los[es]|starv|displac|push|suffer|bison|buffalo|forc|cost|resist)|(displac|took|cost|stole|starv)\\w*~(indigenous|m[eé]tis|first nations?)|bison|buffalo|reserves?|riel|hunger|(indigenous|first nations|m[eé]tis)~(moved|home|hurt|harm|die|kill|away|reserves)|treat(y|ies)|hunting
중국 ;; chinese|china
g8u3.0
밀|농업|농사|씨앗|마퀴스|건조농법|곡물|작물|곡식|추위에~(강|견디)|기후|흙|비옥|농부|농장 ;; wheat|farm|marquis|crops?|grain|agricultur|fertile|soil|wheat prices|rust|harvest
미국~(땅|농지|토지|서부|개척)~(부족|찼|차서|없|줄|다|꽉|비싸)|미국~(프런티어|변경)|미국~(자리|남은|더이상|마감|끝|비어|가득)|미국에서~(땅|올라|넘어) ;; (us|u\\.s\\.|american?|united states)~(land|frontier|farm|west)~(fill|full|gone|ran out|run out|taken|scarce|clos|expensive|short)|(fill|full|lack|shortage|no more)\\w*~(us\\b|u\\.s\\.|america|united states)|(united states|american?)~(used up|left|no more|little|occupied|crowded|settled)|(land|frontier)~(used up|all taken|gone|closed)
광고|홍보|홈스테드|공짜|무료|싼땅|시프턴|10달러|땅을(나눠|싸게|줬|주었|주|거저)|포스터|알렸|거저|공짜|정부가~(불러|모집|초대|알|약속|땅)|160에이커|이민자를~(불러|모집|모으) ;; advert|poster|homestead|free (land|farm)|cheap (land|farm)|sifton|\\$10|ten dollars|promot|recruit|campaign|160 acres|almost free|invited|agents|encourag|government~(offer|gave|promis|land|bring)|posters?
g8u3.1
?공평하지|불공평|공정하지|불공정|공평했|차별적|공평하다고|공평치|@judge ;; unfair|not (at all )?fair|n[o']t (really )?fair|was fair|unjust|discriminat|no[,.:]|yes[,.:]|@judge
인두세|직항|연속항해|고마가타|중국인|아시아인|인도인|일본인|흑인|시크|(중국|아시아|인도|일본)~(내야|돈|500|못|막|차별)|500달러|유럽~(만|환영|먼저)|영국인~(먼저|우선|환영) ;; head tax|continuous|journey|komagata|chinese|asians?|south asian|indians?|japanese|black|sikh|\\$?500|(white|british|european)s?~(prefer|welcom|only|first|favou?r)|blocked|race|racis|turned away|immigrants of colou?r
?@why|므로|이는|이것은|보면|이런점|처럼|에게만|만골라|나라에따라|인종에따라|같은사람|똑같|증거|다르게대 ;; @why|shows?|only|singled|such as|for example|this (is|was)|while|treated|because of|based on|equal|same
g8u4.0
2#긴(노동|시간)|(오래|12시간|장시간)~(일|노동)|오래일/위험|다치|사고|부상/과밀|빽빽|비좁|좁은|빈민|주택|집이/질병|전염병|위생|더러|하수|오염|병이/저임금|임금|낮은(월급|급여)|가난/아동노동|어린이|아이들 ;; 2#long~(hours?|days?|work)|(12|14|ten|twelve)[- ]hours?/danger|unsafe|hurt|injur|accident/crowd|slum|housing|tenement|cramped/disease|sanit|dirty|sewage|pollut|unclean|sick/low (pay|wage)|wages|poverty|poor|pay/child(ren)?~(work|labou?r|factor)|child labou?r
노동조합|노조|조합|여성단체|wctu|금주|기독교여성|사회복음|ymca|정착관|개혁가|개혁운동|여성운동|켈소|매클렁|노동자들이모여|파업|여성들|교회~(도|운동)|개혁을|사람들이~(모여|단체|요구) ;; unions?|women'?s?~(group|organi|council|movement)|wctu|temperance|social gospel|ymca|ywca|settlement house|reformers|kelso|mcclung|knights of labou?r|strikes?|churches|reform|activists?|campaign|women~(fought|ask|demand|push|work)
공장법|법을|법이|법률|의무교육|보건|상수도|깨끗한물|공원|안전(규칙|검사|기준)|노동시간~(줄|제한)|투표권|참정권|노동절|규칙|공장~(검사|법|안전)|위생이|학교에~(보내|가|다니)|시간이줄|병원|쓰레기~수거 ;; acts?\\b|laws?|inspect|public health|clean water|compulsory|school|labou?r day|shorter|vote|suffrage|regulat|rules|factory act|safer|shorter hours|cleaner|inspectors?|parks?|garbage|sewers?|nine[- ]hour
g8u4.1
(영국계|영어권|영어를)~(제국|의무|충성|영국|도와|돕|자랑|당연)|제국~(의무|충성|일부|자랑)|(영국|영어|영국계)~(조국|어머니|고향|모국|같은나라|충성|편|자기)|조국|모국 ;; (english|british)~(duty|loyal|empire|support|pride|proud|help|imperial|obligation)|duty|mother country|homeland|(english|british)~(wanted to (help|fight)|felt|tied|belong|part of|side)|patriot|loyal
(프랑스계|퀘벡|부라사)~(상관|자주|자기|반대|남의|캐나다|관계없|싫|자치|독립)|부라사|자주|남의전쟁|(프랑스계|퀘벡|프랑스어|프랑스)~(먼|왜|싸울|이유|우리|자신|전쟁|영국을위해|영국전쟁|원하지) ;; (french|qu[eé]bec\\w*|bourassa)~(foreign|autonom|oppos|not their|against|canada first|independen|own|no (reason|interest)|refus|nothing)|bourassa|autonom|(french|qu[eé]bec)~(did not|didn't|britain's war|british war|someone else|canadian|home|far|little|distan|why|resent|conquest|only)
남아프리카|보어|해군|드레드노트|1899|1910|남아공|군함|보어인|남아프리카|1차대전|징병 ;; south africa|boer|nav(y|al)|dreadnought|1899|1910|ships|warships|troops~(1899|africa)|conscription|first world war
g10u1.0
비미|(베르사유|조약|강화)~(서명|참석|참여|따로|대표)|국제연맹|자주|자부심|독립~(커|강|얻|나라)|독자적|독립적|(이름|세계|나라)~(알려|인정|자랑)|자랑스|스스로결정|(자기|캐나다)~(대표|자리|서명|목소리)|독립국|캐나다군단|커리 ;; vimy|versailles|(sign|seat|delegat)\\w*~(treaty|own|peace|league)|league of nations|autonom|independen|nationhood|national pride|resolution ix|(pride|proud)|own (seat|voice|country|identity|generals?|signature)|recogni[sz]|respect|separate from britain|less (dependent|tied)|currie|nation
징병|분열|갈라|(영어|영국계|프랑스계|퀘벡)~(갈등|대립|반대|싸|사이)|적성국|수용|싸웠|폭동|군대에~(강제|억지)|강제로|분노|불신|사이가 ;; conscript|divi(de|sion)|split|tension|(french|qu[eé]bec)~(oppos|against|resent|anger|riot)|military service act|intern|draft|forc\\w*~(fight|serve|enlist)|hate|bitter|against each other|disagree|farmers|unfair|resent
?@but|@judge ;; @but|@judge
g10u1.1
산업|공장|소득세|경제|군수|탄약|채권|배급|세금|무기~(만들|생산)|물가|일자리|전쟁물자|포탄|비행기를|돈을빌|산업화|식량생산|농장 ;; industr|factor(y|ies)|income tax|econom|munition|bonds?|ration|tax|prices|inflation|jobs|production|shells|weapons|war (effort|goods|supplies)|loan|food|farms|uniforms|made~for the (war|front|army)
여성|여자|아내|딸|간호사 ;; wom[ae]n|nurses|girls|wives|mothers
수용|적성국|전시조치법|전시조치|검열|자유~(제한|빼앗|줄|침해|억압)|체포|감시|금지|(우크라이나|독일)~(가두|갇|수용|의심|강제|등록)|가두|갇|권리를|징병 ;; intern|enemy aliens?|war measures|censor|(libert|freedom|right)\\w*~(limit|restrict|lost|taken|suspend|curb|reduc)|(limit|restrict|lost|suspend|curb)\\w*~(libert|freedom|right)|arrest|detain|ban(ned)?\\b|(ukrain|german|austri)\\w*~(camp|lock|put|jail|suspect|register|forc)|camps?|locked up|jail|prison|conscript|rights
g10u2.0
주가|주식|증시|1929|월가|월스트리트|관세|무역장벽|보호무역|과잉생산|과잉|세계(경제|적|무역)|미국~(경제|은행|무너)|은행|(1920|20년대)|세계~(전체|곳|모든)|투자|빚으로 ;; stock|crash|1929|wall street|tariffs?|trade barrier|protection|overproduc|global|world (trade|econom)|banks?|borrow|credit|speculat|investors?|united states~(econom|crash|collapse)|countries stopped|worldwide
수출|원자재|(밀|목재|자원)~(의존|팔|값|가격|기대)|미국~의존|(밀|목재|농산물|자원)~(사지|안사|사주|외국|미국|수출|팔리)|외국~(팔|의존)|다른나라~(팔|사)|미국에~(팔|기대) ;; export|raw material|resources?|(wheat|lumber|timber|newsprint)~(price|depend|rel(y|ied)|sell|sold|fell|demand)|(depend|rel(y|ied))\\w*~(wheat|us\\b|u\\.s\\.|american?|trade)|(sell|sold|selling|buy|bought|buying)~(wheat|lumber|goods|abroad|other countries|states|canadian)|few industries|trading
가뭄|먼지|메뚜기|비가(오지|안|내리지)|초원~(마르|말라|흉작|피해)|더스트볼|모래바람|바람에날|(초원|서스캐처원|농작물|농사)~(날아|못|망|자라지|죽)|비가~(적|부족)|흙먼지|건조 ;; drought|dust|grasshopper|dry|no rain|lack of rain|crop failure|(soil|dirt|topsoil)~(blew|blown|blow)|crops~(die|died|fail|dry|dried|grow)|blew away|saskatchewan|little rain|locusts?
g10u2.1
(강제|수용소|내륙|집에서|집을|시민|태평양|해안)~(이주|옮|보내|내쫓|쫓|끌려|갇|가두|떠나|이동)|수용소|1942|(재산|집|배|어선)~(팔|빼앗|몰수|잃|압수)|내쫓|쫓겨|잡아가|가둬|가뒀|가두|빼앗|모두옮|철조망|내쫓 ;; 1942|removed|forced|camps?|uproot|(property|homes?|boats?|possessions|belongings)~(sold|taken|seiz|confiscat|lost)|(sold|took|seiz|confiscat|stripp?|lost)\\w*~(property|homes?|boats?|possessions|belongings)|sent~(camp|interior|inland)|exiled?|lock|taken from|interned|moved|rounded up|lost everything|had to leave|made to leave
혈통|인종|차별|(증거|죄|잘못|위협)~(없|아니|안)|시민이었|시민인데|시민을|시민권|권리를(침해|빼앗|무시)|캐나다시민|무고|스파이|아무~(잘못|죄)|일본~(출신|핏줄|조상|이라는이유)|외모|불공평|캐나다에서태어|생김새|권리 ;; ancestry|rac(e|ial|ism|ist)|discriminat|(no|without|never|any)~(evidence|proof|crime|charge|threat|trial)|citizens?|innocent|(violat|denied|ignor)\\w*~rights|prejudice|born in canada|spy|spies|because (they were|of)~(japanese|looks?|race)|nothing wrong|unfair|guilty|rcmp|did nothing|canadians?\\b
1988|사과|배상|보상|교훈|다시는|재발|반복|미안|잘못을인정|보상금|기억해야|잊지|되풀이|2만1 ;; 1988|redress|apolog|compensat|lessons?|never again|mulroney|teach(es)?|learn|sorry|paid|\\$?21,?000|remember|repeat|again|payment
g10u3.0
나토|nato|노라드|norad|동맹|유엔|un~(가입|창설|참여)|국제연합|북대서양|냉전에서|미국~(편|함께|손잡)|서방|국제연합|유엔 ;; nato|norad|allian|all(y|ied) (with)|united nations|collective security|cold war|western|\\bun\\b|joined
평화유지|평화를지키|피어슨|블루헬멧|파란헬멧|평화군|평화를위한|중재|싸움을말리 ;; peacekeep|pearson|blue helmet|peace force|keep (the )?peace|peace ?(force|mission|maker)|un troops|between~(sides|armies)|lester
한국|6[·.]?25|수에즈|키프로스|르완다|콩고|노벨|1950|1956|보스니아|아프가니스탄|남아공|아파르트헤이트|이집트|유고|동티모르|대인지뢰|오타와협약|중견국|이라크|걸프 ;; korea|suez|cyprus|rwanda|congo|nobel|1950|1956|bosnia|afghanistan|apartheid|egypt|middle power|landmines?|golan|iraq|gulf|yugoslavia|reputation|hungar|refugees?
g10u3.1
본국화|(캐나다|스스로|우리|직접)~(헌법)?~(고칠|고치|바꿀|개정)|영국~(없이|허락|승인|동의|의회|가져)|개정권|가져왔|가져오|영국~(벗어|독립|손|남아)|완전한독립|독립국|캐나다가~(바꿀|마음대로)|우리나라~헌법|자기헌법 ;; patriat|amend|bring~home|brought~home|without~(britain|british|uk|london)|(britain|british)~(approval|permission|parliament|no longer)|own constitution|full(y)? (sovereign|independen)|change~(constitution|itself|its own)|without asking|(no longer|not)~(britain|british|london)|control of (its|the|our)|from britain|completely independent|home from
헌장|기본권|권리와자유|권리~보장|(권리|자유)~(지켜|보호|보장|적|법으로)|말할자유|표현의자유|법원~(무효|판단|막) ;; charter|rights and freedoms|(rights?|freedoms?)~(protect|guarante|people|everyone|canadians)|(protect|guarante|break|violat)\\w*~(rights|freedoms)|strike down|freedom of|judges?|equality
퀘벡|원주민|35조|레베스크|선주민|조약권|선주민|메티스|이누이트|찬성하지|서명하지 ;; qu[eé]bec|aboriginal|indigenous|section 35|first nations|l[eé]vesque|treaty rights|m[eé]tis|inuit|first nation
g10u4.0
기숙학교|인디언법|60년대|동화정책|동화시키|조약~(어|깨|지키지)|강제로|빼앗긴|빼앗았|문화말살|1876|2008|(아이|어린이|자녀)~(데려|빼앗|가두|학대|죽|떼|부모|학교)|땅을~(빼앗|잃)|차별~(역사|받)|학대|과거|언어를~(못|금지|빼앗|잃) ;; residential|schools'? harm|indian act|sixties scoop|assimilat|broken treat|cultural genocide|forced|stolen|1876|2008|taken from|(children|kids)~(taken|away|abus|died|school|famil)|abus|taken away|land~(taken|stolen|lost)|lost~(language|culture|land)|unmarked|history of|past|colon
식수|깨끗한물|마실물|물을|물과|교육|아동|언어|땅을돌려|토지~(반환|돌려)|반환|실천요청|행동요청|보건|자치|배상|보상|주택|조약을지|예산|깨끗|가르치|배우|학교에서~배|집을|돈을|지원|수돗물|정수|돌려주|병원|투자|찾아|법을 ;; water|education|teach|child welfare|language|return~land|land back|calls to action|health|self-government|compensat|housing|honou?r~treat|fund(ing)?|curriculum|drink|learn|clean|invest|lands?~(back|return|restor)|support|fix|build|searching|hir(e|ing)|money|languages
?@why|@judge|않으면|만으로는|위해|야한다|야합니다|바뀌지않|이유|그래야|필요하다|신뢰|중요하 ;; @why|@judge|need|not enough|without|in order to|as the|trust|only words|just words|words are|so that|important|if (we|canada)|real change
g10u4.1
1995|국민투표|주민투표|근소|찬반투표|부결|1%|49|50\\.5|투표~(졌|반대|가까|차이)|반대표|(분리|독립)~(투표|반대|찬성)|퀘벡~(투표|독립|분리) ;; 1995|referendum|narrow|49|50\\.5|vote~(close|no side|sep)|(no|yes) (side|vote)|voted?|by (about|less than|only|just|under)|(close|almost|nearly)~(won|win|split|sep|left|leav)|percent|%
명확성|대법원|클래리티|분리조건|질문이분명|명확한질문|나라안의|민족으로인정|스폰서십|(질문|조건|법)~(분명|정했|만들|명확|확실)|분명한질문|마음대로~(나갈|분리)|법을만들 ;; clarity|supreme court|clear (question|majority)|nation within|recogni[sz]|sponsorship|(question|majority|rules?|vote)~clear|clear\\w*~(question|majority|rules?|vote)|law~(separat|refer|leav|question)|court|parliament (said|passed)|unity (plan|rall)
?계속|여전히|아직|남아|줄었|약해|사라|안정|해결|@judge|요즘|지금|오늘|낮아|덜|블록|bq|파르티|언어법|알버타|앨버타|서부 ;; continu|still|remain|weaken|declin|fad(e|ed|ing)|stable|unresolved|resolved|stronger|@judge|today|now|less|fewer|support for (separ|sovereign|independ)|low|bloc|alberta|language|i think|bill (21|96|101)|united
g11a1.0
세금|과세|인지세|인지조례|차세|대표없|대표가없|돈을~(매|내|걷|거두|내라)|차에~돈|의회에~(대표|없)|대표를보내|묻지도|의견을묻|동의없 ;; tax|stamp act|tea act|without representation|no representation|townshend|pay~(tea|paper|stamps?|britain|for)|no (voice|say|vote|one)~|nobody in parliament|representation|without (asking|consent|their consent)|money~(tea|paper|war)|tea\\b
1763|서부|서쪽|선언~(막|금지)|통제|주둔|군대|항구~(막|닫|폐쇄)|참을수없는|간섭|항해(법|조례)|보스턴|산맥|애팔래치아|넘어가지|군인|집에~재워|막았|간섭|마음대로|(왕|영국)~(통제|막|명령|지배)|무역을 ;; 1763|proclamation|west|control|troops|soldiers|quarter|port~clos|clos\\w*~port|intolerable|coercive|navigation acts?|boston|appalachian|mountains|beyond|not allowed|stopped them|strict|redcoats|massacre|army|king (george|controlled)|settle
계몽|자연권|로크|페인|상식|사회계약|동의~(통치|정부)|자유~(사상|생각|이념)|태어날때부터|평등|권리~(있|가지|타고)|자유롭게태어|자유~(원|권리)|국민의동의|독립선언 ;; enlightenment|natural rights|locke|paine|common sense|social contract|consent of|ideas? (of|about) (liberty|rights|freedom)|born (with|free|equal)|(all|every)\\w* (men|people|one) (are|is|were|has|have)~(equal|rights|free)|philosoph|right to (life|liberty|overthrow|change)|rousseau|montesquieu|unalienable|ideas
g11a1.1
노예|흑인|목화농장|자유가없|주인을위 ;; slave|enslaved|black|african|plantation|owned (people|humans)|bondage
여성|여자|원주민|인디언|재산이없|재산없|아내|애비게일|가난한 ;; wom[ae]n|indigenous|native|nations|first nations|propert(y|yless)|abigail|wives|female|first peoples|poor (white )?men
왕당파|충성파|로열리스트|떠나|도망|노바스코샤|캐나다로|땅을(잃|빼앗)|투표(할|권)|이후|모순 ;; loyalists?|fled|flee|left~(country|us|canada)|nova scotia|canada|lost~land|vote|contradict|later|continued
g11a2.0
(새|서부|준|새로운)~(영토|땅|주에|주로|주가|지역)|영토~(확대|허용|노예)|캔자스|확대|확장|퍼지|서쪽|(주|땅|지역)~(허락|허용|늘어|새로|들어)|새주|새로생기 ;; (new|west\\w*)~(territor|states?|lands?)|territor|expan|kansas|spread|(free|slave) states?|west\\b|balance|new (state|land|territor)|(allow|spread|extend)\\w*~slavery
타협~(깨|실패|무너|못|안|폐기)|미주리|캔자스|드레드스콧|1850년|협상~(실패|깨)|타협|약속이|법이~(깨|무효)|합의|대법원|도망노예|해결되지|존브라운 ;; compromis|missouri|kansas|dred scott|fugitive slave|negotiat~fail|(deals?|agreements?|bargains?)~(fell|fail|broke|collaps|not|apart|work)|(fail|broke|fell)\\w*~(deals?|agreements?)|no (agreement|middle)|john brown|supreme court|peaceful
링컨|1860|탈퇴|분리독립|연방에서나|연방을떠|남부연합|이탈|남부~(나갔|나가|떠|독립|따로|이탈|나왔)|대통령~(당선|선거|되) ;; lincoln|1860|seced|secession|left the union|leave the union|confedera|break away|broke away|states~(left|leave|quit|break|broke)|new country|own country|fort sumter|president
g11a2.1
수정조항|13조|14조|15조|13·14|수정헌법|해방|노예제~(폐지|끝|없)|시민권|투표권|흑인의원|흑인~(당선|학교|정치|의원)|해방민국|자유민국|노예~(아니|자유|벗어|풀려|끝)|자유~(얻|찾|사람)|시민이되|투표~(했|하게|할수|도)|학교~(생|세|다녀|배)|법으로~(보장|평등|보호) ;; amendments?|13th|14th|15th|abolish|citizenship|freedmen|end(ed)? (of )?slavery|black~(vot|elect|office|school|congress)|right to vote|freed?\\b|freedom|citizens?|(could|can|got|won|able)~vote|schools|equal protection|congress|elected|rights
짐크로|폭력|kkk|쿠클럭스|분리|인종차별|소작|투표~(막|방해|못)|1877|철수|철군|린치|흑인단속법|공격|폭행|죽이|죽임|따로|테러|위협|빼앗|백인~(우월|괴롭|막|다시)|돌려놓|가난 ;; jim crow|violen|kkk|klan|segregat|sharecrop|lynch|1877|withdr|troops left|black codes|literacy tests?|poll tax|discriminat|attack|terror|separate|threat|kill|intimidat|stop\\w*~vot|kept~from voting|poverty|landowners|took~away|lost
?@but|@judge|미완|실패|절반|성공|충분하지|생각|했으나|오래가지 ;; @but|@judge|unfinished|fail|incomplete|partial|success|not enough|i think|mixed|in short|did not last|didn't last|short[- ]lived|promise
g11a3.0
일자리|구제|고용|ccc|wpa|공공사업|댐|실업자|구호|테네시|직업|일을~(주|하게|만들|구)|실업|돈을~(주|지원)|도와주|다리와|도로를|굶|고용 ;; jobs?|relief|ccc|wpa|public works|employ|hired|tva|dams?|work~(for|program|project)|unemployed|build(ing)?|built|hir(ed|ing)|paid|money|food|help~(poor|people|farmers|needy)
사회보장|연금|예금보험|fdic|은행~(개혁|규제|감독|보험)|와그너|증권거래|노동법|노조~(권리|인정|보장)|최저임금|노인|보험|제도를|규칙|은행을|노동자~(권리|보호)|법을만들 ;; social security|pensions?|fdic|deposit insurance|bank\\w*~(reform|regulat|insur)|wagner|sec\\b|minimum wage|labou?r~(right|law)|unemployment insurance|old(er)? (people|age|americans)|elderly|insur|rules|stock market|banks?|unions?|pension|retire|laws?\\b
정부~(책임|역할|개입|커|넓|늘|확대|나서|돌보|적극)|국가~(책임|개입)|큰정부|(정부|국가|나라)~(직접|돕|도와|도울|해야|일|관리|경제에|보호|챙|국민)|예전에는|그전에는|작은정부 ;; (government|federal|washington|state)~(responsib|bigger|larger|expand|wid|grew|more|active|interven|role|help|involve|step)|(responsib|expand|widen|bigger)\\w*~(government|federal)|safety net|(government|washington|federal)~(look|took|take|care|now|should|econom|protect|power|provide|spend|big|ensure|people)|looked after|before(,| the new deal)|stay out|hands[- ]off|laissez|welfare
g11a3.1
공장|군수|산업|무기~(생산|만들)|생산|동원|일자리|채권|배급|탱크|비행기|군인~보내|전쟁물자|경제~(살|회복|성장)|조선소|배급 ;; factor|industr|mobili[sz]|production|produc|munition|war (goods|effort|plants?)|jobs|ration|bonds?|arsenal|tanks?|planes?|ships|weapons|econom|rationing|draft|unemployment
여성|흑인|소수|리벳공|로지|나바호|터스키기|멕시코|브라세로|인종|아시아|라틴계|원주민 ;; wom[ae]n|black|african american|minorit|rosie|navajo|tuskegee|mexican|bracero|latino|native|navajo|people of colou?r|wives|code talkers
일본계|수용|분리|차별|더블v|이중승리|폭동|모순~(자유|민주)|따로|가두|갇|일본인|불평등|인종~(차|불)|자유를위해~ ;; japanese|intern|segregat|discriminat|double v|riots?|executive order 9066|camps|separate|locked|racis|unequal|lower (pay|wages)|fighting for (freedom|democracy)|hypocri|not (equal|free)|unfair
g11a4.0
보이콧|버스|연좌|농성|행진|비폭력|프리덤라이드|자유의승객|불매|불복종|시위|버스|타지않|앉아|걸어서|걸었|평화|킹|로자 ;; boycott|sit-?ins?|march|nonviolen|non-violen|freedom rid|civil disobedience|protest|refus\\w*~(bus|ride|seat|move|leave)|bus\\b|peaceful|sat (at|down)|king\\b|rosa|walk
소송|재판|판결|대법원|브라운|법원|법정 ;; lawsuits?|court|brown|legal|ruling|naacp|litigat|sued|judges?|justices|lawyers?|marshall|plessy|little rock
1964|1965|민권법|투표권법|(법|투표)~(통과|만들|바뀌|생|보장|제정|금지)|차별을~(금지|없애)|투표할수|투표권 ;; 1964|1965|civil rights acts?|voting rights acts?|(law|acts?|bill)~(pass|sign|ban|end|made|protect)|(pass|sign|ban|outlaw|end)\\w*~(laws?|acts?|segregation|discrimination)|right to vote|vote
g11a4.1
매카시|공포|두려|의심|빨갱이|공산주의자~(몰|색출|찾|의심)|적색|방공호|핵전쟁|블랙리스트|충성심사|의심|간첩|스파이|공산주의자|핵폭탄|무서|직장을잃|감시|블랙 ;; mccarthy|fear|red scare|suspicio|blacklist|shelters?|duck and cover|paranoi|loyalty|accus|huac|communists?|spies|spy|nuclear|bombs?|afraid|scared|hollywood|drills?|lost their jobs|witch hunt
우주|과학|nasa|나사|스푸트니크|달착륙|달에|기술~투자|로켓|달~(가|착|사람)|인공위성|무기~(개발|연구)|교육~(투자|과학)|인터넷|고속도로 ;; space|scien|nasa|sputnik|moon|rocket|technolog|satellite|engineer|research|apollo|highways?|weapons|universit
베트남|반전|징병|시위|한국전쟁|사회~(갈라|갈렸|갈등|분열)|반대~(시위|운동)|학생~(시위|반대|들)|전쟁~(반대|나뉘|찬성|갈|싸) ;; vietnam|anti-?war|draft|protest|korean war|divided (society|america|the country)|students?|march|(against|opposed|protest)\\w*~war|hippies|kent state|divided|split|draft
g11w1.0
식량|먹을|정착|도시|마을|인구~(늘|증가)|잉여|남는(음식|곡식)|문명|직업~(생|다양|나)|음식|곡식|농사~(덕|로)|한곳|모여살|저장|집을~짓|안정 ;; food|settle|cit(y|ies)|villages?|towns?|population|surplus|civili[sz]|speciali[sz]|stay in one place|grain|store|stored|settled|one place|homes|permanent|reliable|crops|jobs|feed|fed\\b|writing
전염병|질병|병이|병에|계급|계층|불평등|빈부|신분|차별|전쟁|더오래일|영양|흉년|노예|아프|아파|부자|가난|지배|왕~|힘든|힘들|일을더|세금|싸움|가뭄 ;; disease|sick|inequal|unequal|hierarch|class(es)?|rich and poor|wars?\\b|harder work|longer hours|worse diet|nutrition|slave|famine|conflict|plague|ill\\b|illness|epidemic|rich|poor|kings?|power|rulers?|droughts?|harder|work(ed)? (more|longer)|drought|fight|teeth|shorter|gap
?@but|@judge|장단점|이지만|좋은점|나쁜점|더많|보다 ;; @but|@judge|both|pros and cons|good and bad|more good|better|worse|mixed|overall|in total
g11w1.1
계층|계급|신분|노예|귀족|평민|지위|(사람|대상)~(따라|마다)~(벌|처벌)|부자와|지배자|귀족|높은사람|낮은사람|주인과|노예 ;; class(es)?|ranks?|ranked|hierarch|slaves?|nobles?|social (structure|order|status|group)|status|elite|(unequal|different)~(penalt|punish)|rich|poor|lords?|free (men|people)|upper|lower|owner|inequal|equal
가치|질서|중요하게|정의|도덕|재산~(보호|중)|가족~(법|규칙|중)|눈에는눈|옳고|범죄|무엇을금지|왕의권위|(무엇|어떤것|사람들)~(중요|금지|나쁘|죄|생각)|도둑|결혼|거래|규칙|평화|공정|죄|생활 ;; values?|order|justice|moral|property|famil(y|ies)|eye for an eye|penalt|punish|what (was|they) (considered|thought|saw)|crimes?|important to|theft|steal|marriage|trade|rules|fair|wrong|right|what people|important|protect|cared|daily life|belie(f|ve)|religio
실제|그대로(지켜|따|믿)|한계|알수없|지켜졌는지|지배층~(시각|관점|입장|만든)|왕~(시각|관점|입장)|다른(자료|사료|유물)|이상(일|을|적)|(모든|전부)~(알수없|알려주지|아니)|지키지않|법대로|부족하|조심|비교|확인 ;; (practice|reality|real life)|limits?|limitation|not (show|tell|mean|always|necessarily)|doesn't|may (not|have)|ideal|only (shows|tells)|other (sources|evidence)|point of view|bias|actually|cannot|can't|does not|not (everything|all)|careful|whether|compare|followed|missing|one side|ruler's|we (do not|don't) know
g11w2.0
아테네~(직접|민회|시민이|추첨)|직접(민주|투표|참여)|민회|(아테네|시민)~(투표|모여|결정|참여)|추첨|제비 ;; direct|(athen\\w*)~(vote|assembly|lot\\b|citizens)|assembly|ekklesia|(athen\\w*|citizens)~(themselves|decid|debat|met|gather)|themselves|by lot\\b|lottery
원로원|집정관|호민관|로마~(대표|선출|뽑|관리|관직|귀족|공화)|로마~(투표로|대신|의원|두명|사람을뽑|뽑)|공화정에서는|의원 ;; senat|consuls?|tribunes?|rom(e|an|ans)~(elect|represent|official|office|magistrate|patrician)|magistrate|rom(e|an|ans)~(chose|choose|vote|leaders|senate|assembl)|elected|representativ|patrician|republic had
(여성|여자|노예|외국인)~(제외|배제|못|없|빠|참여하지|안)|(제외|배제|못)~(여성|노예|외국인)|일부(남성|시민)만|남자시민만|남성시민만|(여성|여자|노예|외국인)~(투표|아니|불가)|(아테네와로마|두나라|둘다|모두)~(없|못|남자|남성|일부)|남자만|남성만|부자만|자유로운남자 ;; (wom[ae]n|slaves?|enslaved|foreigners?)~(exclu|not|no |left out|could|denied|barred|without|couldn't)|(exclu|left out|denied|barred|only (male|men|free))\\w*~(wom[ae]n|slaves?|enslaved|foreigners|citizens|men)|(neither|both)~(wom[ae]n|slaves?|men|limited|poor|everyone)|only~(men|males?|citizens|rich|free|few)|women|slaves?
g11w2.1
총독|관료|관리|행정|사트라프|공무원|시험|군현|속주|태수|지방마다|지방을|왕이보낸|신하|나눠다스|나누어다스|주로나|장관|세금을걷 ;; governors?|bureaucra|officials?|satraps?|administrat|civil servic|exams?|provinces?|magistrates?|local (rulers|leaders|kings)|sent~(officials|men|people)|divid\\w*~(province|region|district|empire)|region|inspectors?|ministers?|tax collect|ruled through|armies|army
길|도로|화폐|문자|도량형|표준|통일(했|하|된|시)|법률|법을|역참|우편|글자|저울|돈을~(통일|같|하나)|무게|(같은|똑같)~(글|돈|자|법|저울)|운하|수도교|만리 ;; roads?|standard|currency|coin|writing|script|weights|measures|laws?|postal|relay|highways?|money|measure|same~(language|laws?|money|script)|canals?|messengers?|unif(y|ied|orm)|royal road
2#페르시아|아케메네스|다리우스|키루스/로마|아우구스투스/진나라|진은|진의|진과|진이|진시황|진에/한나라|한은|한의|한과|한무제/마우리아|아소카|인도/마케도니아|알렉산드로스|알렉산더/이집트|아시리아 ;; 2#persia|darius|cyrus|achaemenid/rom(e|an)|augustus/qin|shi huang/han\\b/maurya|ashoka|india/macedon|alexander|hellenistic/egypt|assyria
g11w3.0
내전|재정|경제|부패|세금|군인황제|황제~(자주|바뀌|다툼|암살)|물가|정치~(혼란|불안)|분열|군대~(약|용병)|인플레|빈부|돈이~(모자|없|부족)|황제가|반란|다스리기|너무~(크|넓)|군대~(없|줄|모자)|지도자|암살|역병 ;; civil war|financ|econom|corrupt|tax|emperors?|inflation|political|politics|instab|divided|overstretch|mercenar|money|weak (leader|emperor|government)|too (big|large)|leaders?|assassin|poor|unemploy|plague|army~(weak|expens|loyal)|soldiers|rebellion|split|prices
게르만|훈족|이민족|고트|반달|침입|이동|침략|사산|외적|오도아케르|쳐들어|밖에서|바깥|외부|침공|약탈|고트족|국경 ;; german|huns?\\b|goths?|visigoth|vandal|barbarian|invasion|invad|migrat|attack|persia|odoacer|external|outside|tribes?|foreign|border|sack|raid|pressure|pushed|alaric
?@why|겹|더해|약해지|약해진|약화|틈|결정타|함께|그틈|그래서|못막|막지못|동시에|이미|막을수|힘이없 ;; @why|weaken|as |combined|together|made it (easier|hard)|could not|unable|while|when|already|so\\b|then|no longer|couldn't|easily|unable|both|too weak|because
g11w3.1
서유럽|유럽~(만|중심|시각|일부|관점)|르네상스~(학자|사람|인문|작가)|페트라르카|로마를기준|(유럽|로마)~(에서|이후|망|기준|만)|유럽인 ;; west(ern)?|euro-?cent|europe|renaissance|petrarch|(only|just)~(rome|part|europe)|rome|petrarch|scholars|humanis
비잔틴|비잔티움|이슬람|당나라|당은|당의|당과|중국|아바스|바그다드|송나라|송은|마야|가나|신라|아랍|(다른|세계|그시대)~(지역|나라|곳)~(발전|번영|발달|과학)|인도|비잔|콘스탄티노|신라|고려|무슬림|아프리카 ;; byzanti|islam|tang|china|chinese|abbasid|baghdad|song\\b|maya|ghana|arab|muslim|elsewhere|other (places|regions|parts|civili)|india|constantinople|mali|algebra|korea|golden age|elsewhere|muslims?|africa
?맞지않|적절하지|정확하지|틀린|잘못된|오해|편견|부적절|쓰지않|일부만|만본|만보|@judge|아니다|좋지않|틀렸|맞지|안맞|불공평|과장|어울리지|정확한말|바꿔|쓰면안 ;; mislead|inaccura|unfair|wrong|not (accurate|fair|true|a good|dark)|bias|myth|ignor|outdated|incorrect|avoid|oversimpl|@judge|not (really|a|the|so|very)|should(n't| not)|isn't|wasn't|don't|do not|false|too simple|poor (term|name|label)|exaggerat|stop using|i (disagree|agree)
g11w4.0
(도시|사람|바그다드|마을)~(파괴|죽|무너|학살|불|약탈)|파괴(했|됐|되|하|당)|학살|약탈|바그다드|정복으로~(죽|희생)|많이죽|무너뜨|불태|(많은|수많은|수백만)~(죽|도시|사람)|잔인|폐허|정복당|없애|쓸어 ;; destroy|devastat|kill|massacre|baghdad|burn|slaughter|ruin|sack(ed)?|death|wip(ed|ing)|million|brutal|cruel|terror|levell?ed|conquer|violen|died|lost lives
교역로|비단길|실크로드|(사람|기술|물건|문화|상품|생각)~(오가|오갔|교류|전해|이동|퍼)|마르코폴로|역참|팍스몽골|무역~(늘|안전|활발|발전)|교역~(늘|안전|활발|발전)|교류~(늘|활발|했|이|가)|상인|안전하게|동서|동양과서양|길이|여행|편지|기술이|화약|나침반|종이|흑사병~퍼|무역|교역 ;; trade|silk road|routes?|marco polo|pax mongolica|(ideas|technolog|goods|people)~(mov|spread|travel|exchang|flow)|relay|safe|merchants?|travel|cross|connect|east and west|gunpowder|paper|compass|linked|messengers?|passport|communicat|yam\\b
?@but|@judge|양면|둘다|모두|면서도|나쁜|좋은|평가|이면 ;; @but|@judge|both|good|bad|also|not only|mixed|two sides|as well
g11w4.1
세종|한자~(어려|힘들|달라)|1443|1446|우리말~(달라|다르|맞)|중국말|중국과다|말과글|불쌍히|집현전|(중국|한문|한자)~(글자|어렵|어려|배우|몰라|안맞)|임금|왕이|백성을~(위|사랑|가엾)|훈민정음|글을~(몰라|못읽|모르) ;; sejong|1443|1446|(chinese|hanja|characters?)~(hard|difficult|complex|did not|didn't|diffe)|(hard|difficult)~(chinese|hanja|characters?)|king\\b|chinese|hunminjeongeum|could(n't| not) (read|write)|did not fit|only~(elite|yangban|scholars|nobles|rich)
(백성|평민|일반사람|보통사람|서민|누구나|여성|모든사람)~(읽|쓰|글|배|뜻|표현|알)|쉬운글|쉽게(배|읽|쓰|익)|문맹|(사람|누구|백성)~(쉽|금방|편지|배울|읽)|금방배|글을~(읽게|배우게|쓰게|읽을수|쓸수|알게)|쉬워|쉽|글자를깨 ;; (commoners?|people|everyone|ordinary|anyone|women|peasants?|farmers?)~(read|writ|learn|express|liter|understand)|litera(cy|te)|easy to (learn|read)|easy~(script|alphabet|letters)|simple|easily|easy|quick|learn(ed)? (to|it)|everyone|ordinary|could (read|write|now)|send letters|in (their|own) (language|words)
(지식|문화|책|정보|소설|문학|기술)~(퍼|확산|발전|나누|전해|널리|많|보급|꽃)|널리퍼|문화발전|한글소설|의학서|농서|(편지|시|소설|책|이야기)~(쓰|썼|늘|나오|많|읽|번역)|문화가|문학|우리문화|정체성|자랑|번역|농사책|민족 ;; (knowledge|culture|books?|information|literature|novels?|ideas|education)~(spread|grew|grow|shar|develop|reach|flourish|access|print)|(spread|shar|develop|access)\\w*~(knowledge|culture|books?|information|literature|ideas|learning)|novels?|korean (culture|identity|literature)|and learn|(poem|stor(y|ies)|letters|books)~|translat|identity|pride|proud|own (culture|language|writing)|farming|medicine|pass(ed)? (on|down)|unique
g12w1.0
감자|옥수수|작물|말이|말을|소와|가축|토마토|밀이|밀과|설탕|담배|카사바|동물|말과|돼지|고구마|고추|식물|음식|커피|바나나|쌀 ;; potato|corn|maize|crops?|horses?|cattle|livestock|animals?|tomato|wheat|sugar|tobacco|cassava|plants|pigs|food|cows?|sheep|beans|coffee|chocolate|cacao|rice|pumpkin|tobacco|chili|peppers
천연두|전염병|질병|병으로|병이|홍역|병균|원주민~(죽|줄|희생)|(사람|원주민|인구)~(죽|사라|줄)|균|면역|병에|병을|아즈텍~(병|죽)|90 ;; smallpox|disease|measles|epidemic|(indigenous|native|population)~(died|die|declin|collaps|drop|killed|fell)|germs|died|killed|death|immun|sick|illness|plague|90
인구~(늘|증가)|노예무역|노예제|세계~(경제|무역|인구|연결|식)|오늘|지금까지|장기|이후|플랜테이션|식단|식생활|(인구|사람)~(많아|늘)|노예|식민|바뀌었|바뀌게|바꾸|영원|세계가|수백년|이탈리아|아일랜드|아프리카 ;; population~(grew|grow|increas|rose|boom)|slave trade|slavery|global|today|long[- ]term|plantation|diets?|later|fed (millions|europe)|lasting|centuries|still|slaves?|enslaved|forever|world|africa|colon|changed (the|what|how)|permanent|eventually|even now|ireland|italian|increase|more people
g12w1.1
향신료|금과|금을|금이|금,|은을|은과|이익|무역|교역|돈|부를|시장|비단|부자|경제|(물건|후추|상품)~(팔|사|얻|비싸)|부유|새로운길|항로|땅을|자원|벌 ;; spices?|gold|silver|profit|trade|money|wealth|markets?|silk|rich|econom|pepper|goods|new routes?|route to|land\\b|resources|earn|luxury|sell|gain
선교|종교|기독교|가톨릭|크리스트교|개종|경쟁|영광|명예|국력|신앙|하느님|하나님|교회|선교사|믿|이기|다른나라보다|유명|스페인과포르투갈|앞서 ;; faith|relig|christian|missionar|convert|catholic|god\\b|rival|compet|glory|power|prestige|faith|church|religion|spread~(christ|faith|religion)|famous|fame|before (other|their|spain|portugal)|rivals?|beat|competition|glory|stronger|nation(al)?
?(가장|제일)~(중요|큰|컸|핵심)|핵심은|무엇보다|결정적|더중요|가장|제일|중요한것|중요하다|때문에~가장 ;; most~(important|significant)|mattered most|key\\b|main\\b|biggest|greatest|above all|primary|strongest|most\\b|more important|first of all|the real|central|without~(no|none|would)|best reason|important (one|motive|was|is)
g12w2.0
로크|루소|몽테스키외|볼테르|디드로|자연권|주권~(국민|재민)|삼권분립|권력분립|사회계약|사상가|철학자|태어날때부터|평등~(생각|사상)|이성|자유와평등|국민이~주인|계몽사상가 ;; locke|rousseau|montesquieu|voltaire|diderot|natural rights|social contract|separation of powers|popular sovereignty|wollstonecraft|thinkers?|philosoph|born~(rights|free|equal)|reason\\b|consent|equality|power (comes|came) from|people (should|have|had)|life, liberty
독립선언|인권선언|1776|1789|헌법|권리장전|선언문|선언에|아이티|선언|(미국|프랑스)~(독립|헌법|요구|혁명)|대표없|투표권|헌장 ;; declarations?|1776|1789|constitution|bill of rights|rights of man|haiti|declar|slogan|liberty, equality|(american|french)~(revolution|wrote|demand)|demand|jefferson|bolivar|document
?@why|담겼|담긴|반영|영향을(받|주|준)|근거가|나타|이용|영감|그대로|같은생각|이생각|(생각|사상)~(썼|따|넣|들어|써|이어|퍼)|혁명을일으|배운|따라 ;; @why|inspir|influenc|appear|reflect|shaped|used|based on|borrow|echo|justif|express|same|copied|took (his|these|this|their)|these ideas|this idea|his idea|put~into|came from|words|encourag|gave~(reason|hope|idea)
g12w2.1
신분|구체제|앙시앵|특권|계몽|불평등|제3신분|삼신분|세금~(평민|만|면제|불공평)|평민|귀족~(세금|안내|부|특|면제)|성직자|계급|불만~(쌓|오래)|오랫동안|오래전부터|왕~(마음대로|절대)|절대왕|농민~(가난|힘) ;; estates?|inequal|unequal|privileg|enlightenment|ancien r|old regime|social (structure|class|order)|tax~(unfair|exempt|burden|third)|ideas|feudal|nobles?|clergy|commoners?|peasants?|third estate|absolute|for (years|centuries|decades|a long time)|injustice|unfair|king had|locke|rousseau|resent
재정|빚|흉작|빵|파산|삼부회|적자|식량|굶|바스티유|미국독립전쟁|돈이~(없|떨|바닥)|전쟁비용|배고|흉년|추위|날씨|빵값|물가|국고|사치 ;; debt|bankrupt|harvests?|bread|famine|hunger|food (shortage|price)|estates[- ]general|financ|deficit|bastille|american (war|revolution)|no money|broke|bread|price|hungry|starv|weather|hail|winter|spending|king called|1788|1789|crisis|crops?
?@why|겹|더해|폭발|쌓|터졌|터지|위에|쌓이|그러다|결국|마침내|거기에|게다가|까지|합쳐 ;; @why|trigger|built up|combined|together|spark|on top of|made~worse|explod|when|finally|then|when|already|added|last straw|tipped|pushed|on top|both|turned|led
g12w3.0
생산~(늘|증가|커|크|빨|많)|대량생산|교통|기차|철도|기계|생활수준|경제성장|물건~(싸|많)|증기|(옷|상품|물건|제품)~(싸|빨리|많이|값)|빨리만들|공장에서~만들|도시가|발명|생활~(편|좋|나아)|더많은|증기기관|일자리 ;; output|productiv|production|produc|transport|railways?|trains?|machines?|living standards?|standards? of living|growth|cheaper|econom|steam|wealth|cheap|faster|quick|more (goods|products|things|food|jobs)|invent|improve|easier|factories made|mass|cloth|richer|jobs|cities grew
아동노동|어린이|아이들|빈민|저임금|긴(노동|시간)|위험|환경|오염|공해|스모그|착취|열악|비위생|더러|탄광|연기|아이를|사고|다치|(노동자|사람)~(힘들|오래|가난|고생)|오래일|(강|공기)~(더|오|나)|병이|좁은|월급이 ;; child|slums?|low (wages?|pay)|long hours|danger|unsafe|environment|pollut|smog|exploit|poor conditions|working conditions|overcrowd|coal smoke|coal mines?|mines\\b|dirty|injur|hurt|(rivers?|air|water)~(dirty|black|bad|poison)|poor|kids|crowded|(12|14|16|fourteen|sixteen|twelve)[- ]hours?|disease|smoke|tired|harsh|terrible
노동조합|노조|노동운동|개혁|공장법|사회주의|마르크스|러다이트|차티스트|법을|파업|법이|노동자들이~(모여|뭉|싸|요구|단체)|노동시간~(줄|제한)|투표권~요구|학교를|바꾸려|복지|개선 ;; unions?|reforms?|factory acts?|socialis|marx|luddite|chartis|laws?|strikes?|protest|labou?r movement|workers~(organi|demand|fought|joined|united|together)|vote|government~(limit|pass|made|ban|step)|inspect|improv\\w*~conditions|limit(ed|s)? (child|hours)|organi[sz]|regulat
g12w3.1
원료|자원을|자원이|시장|이익|돈|경제|투자|공장|무역|고무|금과|다이아몬드|물건을~팔|팔곳|팔기위|자원~(얻|필요|원|가져)|석유|고무 ;; raw materials?|markets?|resources|profit|econom|invest|money|trade|industr|rubber|sell|goods|gold|diamonds?|oil|cotton|customers?|wealth|rich|cheap|minerals?|material
경쟁|국력|인종|우월|사회진화|사회다윈|백인의짐|문명화|민족주의|위신|선교|강한나라|더강|열등|미개|문명|유럽인~(우수|뛰어|낫|생각)|영광|땅따먹기|(독일|프랑스|영국)~(먼저|보다|이기)|베를린|기독교|군사 ;; rival|compet|rac(e|ism|ist|ial)|superior|social darwin|white man's burden|civili[sz]ing|nationalis|prestige|power|missionar|better than|inferior|glory|strong(er|est)|empire~(big|great|large)|before (france|germany|britain|other)|christian|religio|civili|white|berlin|proud|pride|militar|duty|nation
(주권|자원|땅|문화|독립|자유|재산)~(빼앗|잃|수탈|파괴|약탈|억압)|수탈|착취|콩고|강제노동|억압|국경~(마음|멋대로|임의)|식민지~(피해|고통|희생|죽)|(원주민|현지인|아프리카|식민지|사람들)~(죽|노예|강제|잃|고통|가난|힘들|빼앗|전쟁|언어)|빼앗|가난해|학살|기근|차별 ;; (lost|los[es]|took|taken|stole|stripp|destroy)\\w*~(sovereignty|land|resource|cultur|independen|freedom|language)|exploit|congo|forced labou?r|oppress|borders?|(coloni[sz]ed|colon(y|ies)|africans?)~(suffer|lost|die|kill|harm|poor)|(people|locals|africans?|indians?)~(killed|forced|lost|suffer|work|died|poor|enslaved|treated|no)|famine|massacre|stolen|stole|slaver|divided|lost|destroyed|poverty|suffer
g12w4.0
베르사유|강화조약|조약~(가혹|불만|분노)|대공황|배상금|경제~(위기|공황|어려)|(독일|전쟁)~(배상|벌금|화|억울|불만|실업|가난|돈)|1차(세계)?대전|실업|1929 ;; versailles|treaty|depression|reparations?|economic (crisis|collapse|hardship)|grievance|(germany|germans)~(bitter|angry|humiliat|pay|blame|poor|no jobs|punish|unfair|revenge)|peace treaty|unemploy|no jobs|first world war|crash|inflation
히틀러|나치|전체주의|파시즘|파시스트|무솔리니|독일~(침략|팽창|침공|확장)|일본~(침략|팽창|침공|확장|만주|중국)|독재|만주|(독일|일본|이탈리아)~(쳐들|공격|땅|차지|점령|군대)|폴란드|오스트리아|군국|체코 ;; hitler|nazi|totalitarian|fascis|mussolini|dictator|(germany|japan|italy)~(inva|expan|aggress|conquer|annex)|manchuria|militaris|poland|austria|czech|sudeten|ethiopia|(germany|japan|italy|hitler)~(attack|took|take|wanted|army|land|seiz)|rearm
유화|뮌헨|체임벌린|(영국|프랑스|국제연맹|연맹)~(막지|양보|못막|내버려|약|무력)|(히틀러|독일)~(양보|내버려|그냥|봐주|허락|들어주|막지)|전쟁을피하|전쟁을~(원하지|피)|그냥두|막지못|주데텐|달래 ;; appeas|munich|chamberlain|(league|britain|france)~(fail|weak|did not|didn't|gave in|ignored|concede)|let~(him|hitler|germany|them|have)|avoid~war|gave~(him|hitler|sudeten|czech)|give in|giving in|peace for our time|did nothing|nobody stopped|no one stopped|stand up to|stop (him|hitler)
g12w4.1
분단|38선|38도|나눠~(점령|통치|다스)|나뉘|(소련|미국)~(점령|나눠|나누)|신탁통치|반으로|둘로|남과북|남북으로|남한과북한|북쪽은|소련과미국|북한과남한 ;; divi(de|ded|ding|sion)|half|halves|38th|parallel|split|occup|partition|north and south|two (countries|koreas|parts|states|governments|zones)|soviet\\w*~(north|half)|cut in
6[·.]?25|전쟁~(일어|터|났|발발|겪|희생|죽)|한국전쟁|1950|남침|(북한|북쪽|북)~(쳐들|공격|남침|침)|육이오|한국전|전쟁이|전쟁으로|싸웠 ;; korean war|1950|war\\b|invaded|fighting|attacked|million~(died|killed)|fought|north (korea )?invaded|war (broke|start|began|from|in)
휴전|정전|지금|오늘|아직|이산가족|현재|비무장|dmz|1953|핵|계속|평화조약~(없|아)|헤어진|가족|이산|끝나지|통일|군대에가|지뢰|70년|여전히 ;; armistice|today|still|ceasefire|1953|dmz|separated famil|famil|nuclear|no peace treaty|remain|never ended|never (officially )?end|reuni|apart|tension|to this day|nowadays|border|missiles?|not (officially )?over|technically|military service|even now
g12c1.0
2#연안|해안|태평양|서해안|북서/평원|초원|대평원/북극|이누이트|극지/동부|오대호|삼림|이로쿼이|하우데노사우니|웬다트|휴런|아니시나베|아니시나아베/고원|아북극|크리 ;; 2#coast|pacific|haida|northwest/plains|prairie|blackfoot|siksika/arctic|inuit|north\\b/woodland|great lakes|haudenosaunee|iroquo|wendat|anishinaabe|east/plateau|subarctic|cree
연어|버펄로|들소|옥수수|농사|농경|사냥|고기잡|물개|바다표범|고래|삼나무|어업|눈집|이글루|낚시|물고기|순록|나무|채집|씨앗|호박|콩|카약|개썰매|추위|기후 ;; salmon|buffalo|bison|corn|maize|farm|hunt|fish|seals?\\b|whales?|cedar|igloo|agricultur|three sisters|caribou|fish|ate\\b|trees?|wood|gather|squash|beans|kayak|dog ?sled|cold|climate|snow|forest|hunters?
정착|이동생활|이동하며|이동하는|연맹|포틀래치|토템|롱하우스|모계|정치|동맹|추장|의식|계급|평의회|티피|문화~(가|는|이)|큰집|옮겨|따라~(이동|다니|다녔)|떠돌|마을|집을|천막|긴집|추장|노래|춤|예술|언어|회의|평화의법|지도자|부족|신앙|이야기|조각 ;; settled|nomad|mov(ed|ing)|confedera|potlatch|totem|longhouses?|matrilineal|politic|council|chiefs?|ceremon|clan|tipis?|teepees?|culture|followed|government|ranked|villages?|houses?|homes?|tents?|leaders?|art\\b|carv|stories|language|law|peace|nation|spiritual|dance|large families|follow
g12c1.1
협력|교역|무역|지식|도움|도와|도왔|가르쳐|알려|동맹|카누|의존|약을|친구|물물|음식을|살아남|길을~(안내|알)|친하|함께|결혼|모피|괴혈병|겨울~(나|살|넘) ;; cooperat|co-operat|trad(e|ed|ing)|knowledge|help|taught|allian|all(y|ies)|canoe|rel(y|ied)|guid|cure|survive|friend|food|winter|show(ed)?|scurvy|fur|partners?|marri|peaceful|together|depend|worked with|snowshoes
질병|전염병|천연두|갈등|전쟁|땅~(빼앗|차지|잃)|식민|납치|선교사|폭력|베오툭|병을|병이|병으로|아프|죽|빼앗|속|무시|강요|개종|싸|노예|나쁘|잡아|땅을 ;; disease|smallpox|epidemic|conflict|wars?\\b|land~(taken|lost|claim)|(took|claim|stole|lost)~land|coloni|kidnap|missionar|violen|beothuk|harm|died|sick|kill|stole|stolen|took|disrespect|forced|convert|fought|fight|betray|slaves?|abuse|lost|hurt|cheat|captur
?@but|@judge|@why ;; @but|@judge|@why
g12c2.0
2#프랑스계|캐나디앵|퀘벡|아카디아/왕당파|로열리스트|영국계|충성파/원주민|미크맥|하우데노사우니/메티스/흑인|아일랜드|스코틀랜드 ;; 2#french|canadien|acadian|qu[eé]bec/loyalist|british|english/indigenous|first nations?|mi'?kmaq|haudenosaunee/m[eé]tis/black|irish|scottish|scots
언어|종교|가톨릭|프랑스어|영국~(연결|충성|왕|전통)|문화|고유|자치|버펄로~사냥|전통|신앙|미치프|프랑스말|자기|독자|말과|풍습|법을|땅과~관계|왕을|믿|살아가 ;; language|relig|catholic|faith|culture|tradition|(crown|king|britain|empire)|michif|hunt|distinct|own (identity|nation|laws)|self-govern|customs|speak|spoke|spoken|beliefs?|religion|laws|proud|loyal|values?|way of life|cultures?|own\\b|land
갈등|협상|동맹|협력|교류|반란|함께|충돌|다툼|결혼|무역|서로|타협|차별|싸우|싸웠|섞|영향|미워|도와|돕|도왔|경쟁|이웃|나뉘|어울|대립|긴장 ;; conflict|negotiat|allian|cooperat|rebel|together|clash|tension|marri|trad(e|ed|ing)|each other|compromis|discriminat|relations?|rival|fought|mixed|lived (together|beside|near)|neighbou?rs?|resent|help|war|influenc|argued|disagree|between|divided|share|differed
g12c2.1
1812|전쟁|위협|침략|침입|페니언|국경(문제|분쟁|갈등)|합병|명백한운명|알래스카|독립혁명|쳐들|미국~(공격|차지|무서|커|싸|빼앗|먹)|국경|독립전쟁|충돌|점령 ;; 1812|wars?\\b|threat|inva|fenian|border|annex|manifest destiny|alaska|conflict|attack|tried to (take|conquer)|take over|american revolution|fear|afraid|fought|fight|rebel|worr
무역|이민|교역|교류|문화~(영향|비슷|들어)|투자|이주|상호호혜|언더그라운드|지하철도|호혜|왕래|물건|영화|텔레비전|tv|음악|오가|왕래|사고팔|친|이웃|노예~(도망|탈출)|가까|수출|미국문화 ;; trad(e|ed|ing)|migrat|immigra|exchange|reciprocity|invest|culture|underground railroad|moved|tied|media|goods|tv|movies?|music|friends?|neighbou?r|families|export|sell|buy|buys|business|american (tv|culture|media|companies)|travel|cross|closely
다름|다르|달라|정체성|구별|캐나다인~(의식|생각|느|자부)|(영국|왕)~(충성|연결|남)|연방~(결성|만들)|캐나다답|단결|뭉|미국인이아니|미국사람이아니|미국과같지|우리나라|자부심|우리는|캐나다인이라|하나로|국민|독자|나라를만들|연방 ;; distinct|differen|identity|not american|unlike|(loyal|tied)~(britain|crown)|confederation|united|unity|sense of|separate|canadian (pride|nation)|not (like |being )?(the )?(americans?|us\\b)|own (country|nation|culture|identity|way)|themselves|proud|pride|who (we|they) (are|were)|canadians? (felt|feel|began|wanted|see|saw)|together|nation
g12c3.0
cbc|nfb|방송|영화위원회|영화청|그룹오브세븐|7인의화가|7인회|매시|캐나다위원회|박물관|미술관|라디오|도서관|신문|텔레비전|tv|영화|국립|예술위원회|하키|문화기관|극장|화가|크틱|crtc ;; cbc|nfb|broadcast|film board|group of seven|massey|canada council|museum|galler|radio|librar|newspaper|television|tv\\b|art gallery|stratford|theatre|crtc|archives|painters?|artists?|film
(이야기|문화|경험|뉴스|소식|그림|작품)~(전|나누|공유|알|지키|만들|보여)|공통|하나로|묶|이어주|연결|미국문화~(막|맞|대항)|함께(듣|보|느)|(사람|국민|전국|캐나다)~(같은|하나|듣|볼|보게|알게|느끼|자랑|들을)|같은|정체성|자부심|널리|소개|지원|자랑|알렸 ;; shar(e|ed|ing)|common|connect|unit(e|ed|ing|y)|told|tell|link|american (culture|influence|media)|promot|protect|national (story|stories|identity|culture)|support|brought~together|same|across (the country|canada)|everyone|hear|heard|watch|listen|taught|show(ed|n)?|proud|pride|identity|funded?|help|landscape|image
원주민|빠진|빠졌|소수|이민자~(목소리|이야기|적|없)|목소리|한계|배제|제외|지역~(차|불만)|(모든|일부)~(아니|못|만|다)|무시|적었|백인|남성|소외|나오지|지나치|이누이트|흑인|차별|그리지|영어권|빠져 ;; indigenous|left out|excluded|missing|minorit|voices?|limits?|ignor|immigrants|overlook|stereotyp|not everyone|wom[ae]n|not (all|many|every|include)|few|white|men\\b|only|did not|didn't|empty land|silenc|little|rarely|black|inuit|qu[eé]bec|under-?represent|biased?|forgot
g12c3.1
1차(세계)?대전|비미|제1차|베르사유|1919|따로서명|1914|일차대전|큰전쟁|전쟁에서~(싸|이|공)|국제연맹|강화회의|평화회의|파리 ;; first world war|ww ?(i|1)\\b|world war (i|one|1)\\b|vimy|versailles|1919|separate signature|great war|1914|wwi\\b|the war\\b|paris peace|league of nations|own seat|signed~(treaty|itself|own)
1926|1931|밸푸어|웨스트민스터|자치~(법|얻|령)|영국과~(동등|평등|같은)|동등|스스로법을|외교 ;; 1926|1931|balfour|westminster|statute|equal (to|status|partner|with)|own laws|no longer~(british|britain|law)|british parliament|foreign policy|halibut|1923|legal(ly)? independen
1939|(2차(세계)?대전|제2차)~(스스로|직접|따로|의회|결정|선포|참전)|일주일(뒤|후)|(스스로|따로|의회|일주일|직접)~(전쟁|선포|참전|선언)|(전쟁|선포|참전)~(스스로|따로|의회|직접) ;; 1939|(second world war|ww ?(ii|2)|world war (ii|two|2))~(own|itself|parliament|decid|declar|separate)|(own|itself|parliament|decid|declar|separate)\\w*~(second world war|ww ?(ii|2)|world war (ii|two|2))|(own|itself|separate|week|days)~(war|declar)|(declar|war)\\w*~(own|itself|separate|week|days)|second world war|world war (two|ii)|wwii
g12c4.0
?중시|라고본다|특징|정체성은|이라고할|@judge|나라이다|나라다|나라라고|캐나다는|캐나다인은|정체성~(은|는)|가장|본다 ;; is (defined|based|built|about|shaped)|defin|value|identity is|diversity and rights|canada is|@judge|canad(a|ian|ians)~(is|are|means|being)|to me|means|believe|stands for|known for|i would
2#1971|다문화(정책|주의)|다문화법|1988/1982|헌장|권리와자유/1867|연방결성/1969|공용어|이중언어/의료보험|메디케어/평화유지|피어슨/난민|이민/국기|1965/화해|기숙학교|누나부트/비미|1차(세계)?대전 ;; 2#1971|multicultural|1988/1982|charter/1867|confederation/1969|official languages|bilingual/medicare|health ?care/peacekeep|pearson/refugee|immigra/flag|1965/residential|reconciliation|nunavut/vimy|first world war|world war
원주민|퀘벡|다른(관점|의견|시각|생각)|반면|어떤사람|지역마다|비판|그러나|하지만|원주민|프랑스|동의하지|다르게|모두가|아닌사람|불만|차별 ;; indigenous|qu[eé]bec|other (views?|perspectives?|people)|another view|however|some (people|canadians|argue)|differ|critic|first nations|disagree|but\\b|not everyone|others?|french|inuit|m[eé]tis|although|racism|debate|dis(pute|satisf)|still
g12c4.1
난민|이민자~(기여|성공|다양|경제|많)|다양(한|성)|1971|공존|존중|후원|성과|축제|문화~(풍부|지키|유지)|(여러|많은)~(나라|문화|언어|사람|민족)|함께살|어울|받아들|환영|음식|공존|자기문화|좋은점|보트피플|시리아|헌장 ;; refugee|sponsor|divers|1971|respect|immigra|contribut|success|festival|cultures|tolera|welcom|many (cultures|languages|countries|people)|(keep|kept|celebrat|preserv)\\w*~(culture|language|tradition|heritage)|food|different (countries|backgrounds|cultures)|live together|accept|open|languages|charter|talent
차별|인종|혐오|이슬람~혐오|취업|실업|자격~인정|불평등|편견|분리|갈등|과제|퀘벡|유색|무시|일자리|언어~(장벽|어려)|불공평|힘들|어려움|무슬림|따돌|놀림|오해|집값|경찰|문제 ;; racis|discriminat|hate|islamophob|inequal|unequal|prejudice|barrier|credential|underemploy|unemploy|segregat|challenge|stereotyp|bill 21|tension|muslim|unfair|bully|jobs?~(hard|harder|less|not|low)|language barrier|difficult|problem|treated|police|insult|struggle|excluded|harder|hurt|attack|misunderst|less
해야|필요|교육|제도~(점검|바꾸|개선|고치)|정책~(개선|바꾸|필요)|대화|해결|법을~(만들|고치)|가르|배워|배우|바꾸|돕|도와|지원|이해|노력|인정|프로그램|만나 ;; should|must|need|education|teach|reform|policy|polic(y|ies)|dialogue|solution|solve|institutional|change|training|learn|help|understand|support|programs?|fix|laws?\\b|recogni[sz]|listen|talk|hire|fair hiring|work together|could
`;
  const expand = (s, en) => s.replace(/@\w+/g, k => WORDS[k][en]);
  const part = (s, en) => new RegExp((en ? '\\b' : '') + '(?:' + s.trim().replace(/~/g, en ? '[^.!?\\n]{0,70}?\\b' : '[^.!?\\n]{0,28}?') + ')', 'i');
  const parse = (src, en) => {
    const s = expand(src.trim(), en), two = s.startsWith('2#');
    return { need: two ? 2 : 0, all: (two ? s.slice(2).split('/') : s.split(' & ')).map(x => part(x, en)) };
  };
  const rules = {};
  RULES.trim().split('\n').forEach(line => {
    if (/^g\d+\w*\.\d$/.test(line)) { rules[line] = rules.last = []; return; }
    const soft = line[0] === '?', [ko, en] = line.slice(soft ? 1 : 0).split(' ;; ');
    rules.last.push({ soft, langs: [parse(ko, 0), parse(en, 1)] });
  });
  delete rules.last;
  HS.markRules = rules;

  /* 찾은 표현을 원래 답의 띄어쓰기대로 보여 주려고 자리를 기억한다 */
  const squeeze = text => { const at = []; let s = ''; [...text].forEach((c, i) => { if (!/[ \t]/.test(c)) { s += c; for (let k = 0; k < c.length; k++) at.push(i); } }); return { s, show: (a, b) => [...text].slice(at[a], at[b - 1] + 1).join('') }; };
  const find = (rule, text, show) => {
    const hits = rule.all.map(r => r.exec(text)).filter(Boolean);
    return hits.length >= (rule.need || rule.all.length) ? show(hits[0].index, hits[0].index + hits[0][0].length) : null;
  };
  /* 반환: 기준마다 { ok, soft, found }. 답을 쓴 언어와 화면 언어가 달라도 되게 두 언어로 모두 찾는다 */
  HS.firstMark = (u, n, answer) => {
    const w = u.written[n];
    let text = String(answer || '').normalize('NFC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
    for (const q of [w[0], w[1]]) text = text.split(q.normalize('NFC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"')).join(' ');
    const ko = squeeze(text), en = text.replace(/[ \t]+/g, ' ');
    return rules[u.id + '.' + n].map(r => {
      const found = /[가-힣]/.test(text) && find(r.langs[0], ko.s, ko.show) || find(r.langs[1], en, (a, b) => en.slice(a, b));
      return { ok: !!found, soft: r.soft, found: found ? found.trim() : '' };
    });
  };
})(globalThis);
