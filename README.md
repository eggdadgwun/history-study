# OntaLab · 역사 스터디 (History Study)

온타리오(OCDSB) 교육과정의 역사 과목을 **이야기로** 배우는 웹앱 (한국어/English)

웹주소: https://eggdadgwun.github.io/history-study/

## 학년과 과목
| 학년 | 과목 | 단원 |
|---|---|---|
| 7 | History 7: 누벨프랑스와 영국령 북아메리카 (1713–1850) | 4 |
| 8 | History 8: 캐나다의 탄생과 변화 (1850–1914) | 4 |
| 10 | CHC2D 1차 대전 이후 캐나다사 | 4 |
| 11 | CHA3U 미국사, CHW3M 15세기까지의 세계사 | 8 |
| 12 | CHY4U 15세기 이후 세계사, CHI4U 캐나다: 정체성과 문화 | 8 |

9학년은 필수 역사 과목이 없어(지리) 넣지 않았습니다. 11·12학년 과목은 선택이며 학교마다 다르니 확인하세요.
단원 구성은 온타리오 교육과정의 시대 구분을 따라 이 앱에서 새로 나눈 것이며, OCDSB나 교육부의 공식 자료가 아닙니다.

## 기능
- 단원마다 그림이 있는 이야기 3편(읽어 주기 지원), 교과서식 핵심·연표·인물·용어, 퀴즈 10문제, 생각 쓰기
- 단원평가·중간·기말 연습 시험(객관식·순서·서술형, 성취 수준, 인쇄), 오답노트, 학습 기록 (학생 3명)
- 시험 구성과 배점은 이 앱이 정한 연습용이며 학교 시험과 다를 수 있습니다
- 기록은 **그 브라우저에만** 저장

## 실행
`index.html` 을 브라우저로 열면 됩니다. 설치나 빌드가 없습니다.

## 버전 관리
배포할 때 `js/version.js` 의 숫자를 올리고 `CHANGELOG.md` 를 갱신하세요.

## 테스트
```bash
node tests/test.mjs
```

---
**English:** Static bilingual history study app following the periods of the Ontario curriculum (Grades 7, 8, 10, 11, 12). Not an official board or ministry resource.

## AI 그림
장면 설명은 `js/scenes.js`, 생성 스크립트는 `scripts/generate-images.mjs` 입니다.
저장소 **Settings > Secrets and variables > Actions** 에 `CF_ACCOUNT_ID`, `CF_API_TOKEN`(Cloudflare Workers AI 권한)을 등록한 뒤,
**Actions > AI pictures > Run workflow** 를 누르면 `img/ai/` 에 그림이 만들어지고 사이트에 반영됩니다.
AI 그림은 역사 고증이 틀릴 수 있어 화면에 'AI 생성 그림'으로 표시합니다.
