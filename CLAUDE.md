# KOREAN GAME (K-ADVENTURE)

영어권 한국어 초심자(한류 팬, 한국 여행 예정자)를 위한 **한국어 학습 도트 스타일 웹게임**. 서울·제주·부산을 여행하며 NPC와 대화하고, 단어 러시·미니게임·핸드북으로 A1~A2 일상회화를 익힌다. 정적 사이트(HTML/CSS/JS, 빌드 없음, 서버 없음)이고 진행 기록은 브라우저 `localStorage`에만 저장된다.

## 먼저 읽을 것
| 문서 | 내용 |
|---|---|
| `개발일지.md` | **날짜별로 한 일**(맨 아래가 최신). 이어서 작업할 때 가장 먼저 본다 |
| `docs/개발기록.md` | 파일 구조, 구현 방식, 저장 키, 알려진 한계(기술 참고) |
| `docs/기획서_최신.md` | 기획 배경, 시장·차별화, 커리큘럼 수치, 학습 목적, 참고 자료·저작권 |
| `continue.md` | 새 대화창에 붙여 넣는 이어서 작업용 프롬프트 |
| `docs/타겟_페르소나_조사.md` | 타겟 사용자·가설 페르소나·수요 조사(출처와 미확인 항목 표시) |
| `docs/발표대본_present_full.md` | `present_full.html` 발표 대본 |
| `docs/설문지.md` | 학습자 설문 스크립트(`survey.html`과 연결) |

## 주요 파일
- `index.html` — 화면 전체와 핵심 스크립트(`go(to)` 화면 전환, `[data-act]` 위임 클릭). 파일을 바꾸면 여기의 `?v=` 캐시 버전을 올린다.
- 기능별 JS/CSS(루트): `home` 홈·가방, `maker` 아바타, `hangul`·`elem-data` 한글 퀘스트·ELEMENTARY, `handbook*` 핸드북, `seoul-*`·`jeju-games`·`busan-*` 지역별 여행 모드, `travel-extras` 보너스 미션, `voice-clips` NPC 녹음 음성, `tutorial` 튜토리얼.
- `assets/` — 이미지·음성(`assets/voice/f|m`). `docs/img/` — 발표용 화면 캡처, `docs/qr/` — 공개 링크 QR.
- 발표자료: `present_full.html`(메인 웹 발표), `present.html`·`present_3분.html`, 시연 진입 `index.html?demo=study`.
- 설문: `survey.html`.

## 공개 주소
- 게임: https://korean-pixelstyle-game.vercel.app (`main`에 push하면 자동 배포) · GitHub Pages도 같은 `main` 기준
- 저장소: https://github.com/khb001025-max/korean-pixelstyle-game

## 작업 규칙
- 답변은 한국어로. 커밋 끝에 `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`
- push는 사용자가 요청할 때만 (main push = Vercel 자동 배포)
- JS/CSS를 고치면 index.html의 `?v=` 캐시 버전을 올릴 것
- 비밀번호·키·개인 정보는 코드/문서에 넣지 말 것
- **작업이 끝날 때마다 루트의 `개발일지.md` 맨 아래에 그날의 `## YYYY-MM-DD` 항목을 이어서 적을 것**(같은 날이면 그 날짜 항목에 줄 추가). 무엇을 했는지, 확인한 것과 남은 것, 커밋·push 여부를 쓴다. 이미 적힌 내용은 지우거나 고치지 않고 쌓는다. 구조·구현 세부는 `docs/개발기록.md`에 따로 적는다.

## 알아 둘 점
- 한국어·영어 문장은 AI 초안이라 **원어민 검수 전**이다. 제주어·부산 사투리는 특히 검수가 필요하고 지역·세대 차이가 크다.
- 환경에 Python·node가 없을 수 있다. 브라우저 JS, sed, 편집 도구를 쓴다.
- 이 게임은 세종학당 등 해당 기관과 제휴 관계가 없는 비공식 학습 도구다. 참고 자료와 면책 문구는 기획서 16장과 핸드북 ABOUT 화면에 있다.
- 수치(통계)는 보도와 공공기관 발표를 인용한 것이라 발표 전에 최신 값을 다시 확인한다.
