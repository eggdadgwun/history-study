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
- 단원마다 그림이 있는 이야기 3편(읽어 주기 지원), 교과서식 핵심·연표·인물·용어, 마인드맵(개념과 예시), 퀴즈 10문제, 생각 쓰기
- 단원평가·중간·기말 연습 시험(객관식·순서·서술형, 성취 수준, 인쇄), 오답노트, 학습 기록 (학생 3명)
- 서술형은 제출하면 앱이 기준별 표현을 찾아 1차 점수를 매김(`js/marks.js`). 뜻을 이해하는 것이 아니어서 다르게 쓴 답을 놓치거나 반대로 쓴 답에 점수를 줄 수 있음
- 마이페이지의 "서술형 채점 설정"에서 두 가지를 더 정할 수 있음
  - 부모 API 키로 AI 채점 (처음에는 꺼짐): 부모가 자기 Claude API 키를 넣으면 시험을 제출할 때 서술형 답이 Anthropic의 Claude(AI)로 보내져 온타리오 성취 기준표로 채점됨. 키는 그 브라우저에만 저장되며 코드나 저장소에 넣지 않음
  - 복사해서 붙여넣기 (처음에는 켜짐, 끌 수 있음): 채점 부탁 글을 복사해 브라우저의 Gemini에 학생이 직접 붙여넣음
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

## 장면 그림
`img/art/` 의 그림은 `scripts/draw-scenes.py`(도구는 `scripts/artlib.py`)로 그립니다. 고친 뒤 `python scripts/draw-scenes.py` 를 실행하세요.
장면 설명은 `js/scenes.js` 에 있습니다. 상상해 그린 그림이며, 당시 자료(출처 표시)와 구분해 보여 줍니다.
