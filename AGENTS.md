# SQUAD SNIPER

움직이는 유니폼을 쏴서 그 안에 숨겨진 선수 카드(포지션 + 미션)를 뽑는 축구/풋살 포지션 배정 웹 게임. 백엔드 없이 브라우저에서만 동작하고 Vercel에 배포한다.

규칙, 용어(카드·참가자·덱), 폴더 역할, 진행 단계, 브랜치 전략은 [docs/draft-design.md](docs/draft-design.md)에서 합의했다. 기능이나 구조를 바꾸거나 브랜치·PR을 만들기 전에 읽는다. 합의가 바뀌면 그 문서를 고친다.

## 검증

코드를 바꾸면 `npm run typecheck`, `npm test`, `npm run build`를 모두 통과시킨다. `vite build`는 타입을 검사하지 않는다.

## 코드 규칙

- 배정 규칙은 `draft/`에 React 없는 순수 함수로 두고 테스트를 붙인다. 화면은 그 함수를 호출만 한다.
- 카드는 `id`로 구분한다. 같은 포지션의 카드가 여러 장일 수 있다.
- 화면 문구는 `content/translations.ts`의 `TRANSLATIONS`에 한국어와 영어를 함께 넣는다.
- 새 역할은 `content/cards.ts`의 `EXTRA_POSITIONS`와 `POSITION_MISSIONS`에 함께 추가한다.
- 설정 항목을 추가하면 `draft/settings.ts`의 `parseSettings`도 고친다. 브라우저에 저장된 값은 예전 버전이거나 깨져 있을 수 있다.
- 참가자 이름을 보여주는 곳에는 `data-clarity-mask="true"`를 붙여 Clarity 녹화에 남지 않게 한다.

## 코드만 봐서는 놓치기 쉬운 것

- **순서가 곧 연결이다**: 인원이 적으면 `content/cards.ts`의 `LINEUPS`를 앞에서부터 인원수만큼 쓴다. 게임 화면의 유니폼 ref 순서는 `draft.remaining` 순서와 일치해야 맞힌 카드가 나온다.
- **히트 판정은 DOM 기준이다**: 유니폼과 조준점의 `getBoundingClientRect()`를 비교하므로, 감싸는 요소나 크기를 바꾸면 판정도 바뀐다.
- **속도는 시간 기준이다**: `game/motion.ts`의 속도에 지난 시간을 곱해 60Hz와 120Hz에서 같은 거리를 움직인다. 새 움직임도 같은 방식으로 만든다.
- **키 입력은 `e.code`로 구분한다**: `e.key`를 쓰면 한글 입력 상태에서 WASD가 동작하지 않는다.
- **Tailwind는 v3이고 빌드할 때 CSS를 만든다**: 테마와 애니메이션 설정은 `tailwind.config.ts`에 있다. 화면 코드를 둘 폴더를 새로 만들면 `content`에 추가하고, 클래스 이름은 조각을 이어 붙이지 않고 통째로 쓴다. 아니면 스타일이 빠진다.
- **언어는 주소의 `?lang`이 먼저다**: 없거나 `ko`, `en`이 아니면 브라우저에 저장된 언어를 쓴다. 화면에서 언어를 바꾸면 주소의 값도 바꾼다.
- **SEO 문구는 여러 곳에 있다**: 제목과 설명은 `index.html`과 `App.tsx`의 `META_DATA`, 미션은 `index.html`의 JSON-LD와 `content/cards.ts`의 `POSITION_MISSIONS`에 있다. 함께 고친다.
- **사이트 주소도 여러 곳에 있다**: `index.html`, `public/`, `utils/share.ts`를 함께 고친다.
