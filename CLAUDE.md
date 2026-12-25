# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 프로젝트 목적

김용현의 이력서(Resume), 자기소개서(About), 경력기술서(Career)를 한 페이지 스크롤 경험으로 보여주는
포트폴리오 사이트. 채용 담당자가 60초 안에 "누구고, 뭘 했고, 뭘 잘하는지"를 파악하게 만드는 것이 목표다.
애니메이션은 내용을 돋보이게 하는 수단이지 목적이 아니다.

## 스택

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 (`@import "tailwindcss"`, `@theme inline` 방식 — v3식 `tailwind.config.js` 없음)
- 애니메이션: `motion` 13 (구 framer-motion; `import { motion } from "motion/react"`)
- 스무스 스크롤: `lenis`
- 패키지 매니저: pnpm, Node 22

## 환경 주의사항 (중요)

`/usr/local/bin/node`는 Node 20이다. 명령 실행 전에 Node 22를 PATH 앞에 둔다:

```bash
export PATH="$HOME/.nvm/versions/node/v22.22.3/bin:$PATH"
```

Next.js 16은 학습 데이터와 다른 부분이 많다. 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 해당 가이드를 먼저 읽는다 (AGENTS.md 참고).

`motion` 13도 마찬가지다. `motion/react`는 `framer-motion`을 재수출하는 얇은 래퍼일 뿐이라
실제 구현과 타입은 `node_modules/.pnpm/framer-motion@*/…/dist/framer-motion.dev.js`(비압축)와
`dist/index.d.ts`에 있다. 훅 동작이 의심되면 여기를 읽는다.

## 자주 쓰는 명령

```bash
pnpm dev                  # http://localhost:3000
pnpm build
pnpm lint
pnpm exec tsc --noEmit    # 타입 검사 (lint에 포함되지 않음)
pnpm verify               # 린트 → 빌드 → 타입 검사를 한 번에. 커밋 전에 돌린다

PORT=3001 pnpm start      # 빌드 후 프로덕션 확인
```

**테스트 프레임워크는 없다.** 검증 수단은 `tsc --noEmit` + `pnpm lint` + `pnpm build`,
그리고 실제로 띄워서 보는 것이다.

**스크롤 애니메이션은 반드시 프로덕션 빌드에서 확인한다.** `pnpm dev`에서 데이터/컴포넌트를 고치면
Fast Refresh가 motion의 `whileInView` 상태를 어중간하게 남겨서, 일부 요소가 `opacity: 0`으로
멈춘 것처럼 보인다. 실제 버그가 아니다. 의심되면 `pnpm build && PORT=3001 pnpm start`로 확인한다.

## 구조

```
src/
├── app/                    layout.tsx(폰트·메타데이터·Provider), page.tsx(섹션 조립), globals.css,
│   │                       opengraph-image.tsx(링크 미리보기 이미지)
│   └── resume/             인쇄용 이력서 `/resume` (page.tsx · print.css · PrintButton)
├── data/
│   ├── resume.types.ts     ★ 스키마만
│   └── resume.ts           ★ 이력 내용만 — 단일 데이터 소스
├── components/
│   ├── layout/             Nav, sections.ts
│   ├── motion/             Reveal · Counter · ScrollProgress · config
│   ├── sections/           Hero(앞표지) · About · Career · Skills · Contact(+ BackCover)
│   └── ui/                 Section(제목 포함) · ContactLinks
└── lib/                    format.ts · lenis.tsx · motion-provider.tsx
```

핵심 원칙: **내용(`src/data/resume.ts`)과 표현(components)을 분리한다.** 이력 내용을 바꿀 때 컴포넌트를 건드리지 않아야 한다.

### 알아둘 것

- **`src/components/layout/sections.ts`가 섹션의 단일 출처다.** 네비게이션 항목과 각 섹션의
  제목이 모두 여기서 나온다. `<Section id="career">`만 쓰면 `경력` 제목이 자동으로 붙는다.
  섹션을 추가·삭제·재정렬하려면 이 배열만 고친다. 섹션 번호(01, 02…)는 일부러 달지 않는다.
- **`about.lead`는 About이 아니라 표지(Hero)에 나온다.** 첫 화면 하나로 누구/무엇/강점이 끝나게 하려고.
- **`Experience.achievements`는 날짜순이 아니라 중요도순이다.** 날짜순으로 두면 2024년에 시작해
  지금도 운영 중인 주력 제품이 아래로 밀린다. `experiences`·`education`은 최신순.
- **`formatDuration()`은 서버 컴포넌트 전용이다.** 진행 중인 기간을 `new Date()` 기준으로 계산해서,
  클라이언트에서 부르면 달이 바뀔 때 하이드레이션이 어긋난다. 타입으로는 막히지 않는다.
- **`Counter`는 SSR에서 최종값을 렌더링한다.** 자바스크립트 없이도 숫자가 보이고 크롤러도 실제 값을
  읽는다. 애니메이션은 마운트 후에 덧입힌다.
- **`/resume`도 `resume.ts`를 읽는다.** PDF는 브라우저 인쇄로 저장한다(라이브러리 없음). 내용을 고치면
  인쇄 미리보기에서 쪽 나눔을 확인한다. 자기소개인 `principles` · `about.sections`는 싣지 않는다.
- **`assets/Hahmlet-Bold.ttf`는 미리보기 이미지 전용이다.** `ImageResponse`가 woff2를 못 읽어서 따로 둔다.
  배경색도 CSS 변수를 못 읽으니 `--cover`를 바꾸면 `opengraph-image.tsx`도 같이 고친다.
- 섹션 컴포넌트는 서버 컴포넌트다. `"use client"`는 `motion/`, `Nav`, `lib/`의 Provider,
  `/resume`의 `PrintButton`에만 있다.

## 디자인

"앞표지 · 속지 · 뒤표지가 있는 문서". 토큰은 전부 `globals.css`에 있다.

- 색: 종이(`paper`) · 먹(`ink`) · 흐린 먹(`muted`) · 선(`rule`) · 코발트(`accent`, `cover`).
  코발트는 표지 바탕과 근거 · 링크 · 포커스처럼 짚어야 할 곳에만 쓴다. 다크 모드는 같은 토큰을
  `prefers-color-scheme`으로 바꿔 끼우므로 컴포넌트에 `dark:`를 쓰지 않는다.
- 서체: 이름 · 제목은 Hahmlet(`font-display`, 한글 세리프), 본문 · UI는 IBM Plex Sans KR(`font-sans`).
  모노스페이스는 쓰지 않는다. Plex는 400 · 600 두 벌만 받으므로 다른 굵기를 쓰지 않는다.
- 격자: `rail-grid` 유틸리티(왼쪽 11rem 칸 + 본문 칸). 왼쪽 칸에는 기간 · 역할 · 라벨 같은 메타,
  오른쪽 칸에는 본문. 표지 · 섹션 · 꼬리말이 같은 격자를 쓴다. 경력 한 건처럼 왼쪽 칸까지 쓰는 행은
  `md:col-span-2 md:grid md:grid-cols-subgrid`로 섹션 격자를 이어받는다(`SectionTitle.tsx` 주석 참고).
- 한글 본문은 `text-body`(17px / 1.8). 본문 폭은 `max-w-[40rem]` 안팎.

## 애니메이션 규칙

- **스스로 움직이는 건 표지(Hero)의 로드 시퀀스 하나뿐이다.** 블록마다 스크롤 진입 페이드를 두지 않는다
  — 흩어진 효과는 내용을 기다리게 만들고 템플릿처럼 읽힌다. 그 밖의 움직임은 사용자가 일으킨 것
  (경력 펼치기)과 수치 `Counter`만.
- 진입 판정은 `whileInView` + `components/motion/config.ts`의 `VIEWPORT`.
- 지속시간·이징도 같은 파일(`DURATION`, `EASE = [0.22, 1, 0.36, 1]`). 컴포넌트에 숫자를 직접 쓰지 않는다.
- 레이아웃 시프트 금지: `opacity`/`transform`만 애니메이션한다.
- Lighthouse 성능 90+ 유지. 큰 이미지는 `next/image`.

### reduced-motion (실수하기 쉬움)

**컴포넌트 렌더 출력에서 `useReducedMotion()`으로 분기하지 않는다.**
이 훅은 서버에서 `null`, 클라이언트에서는 **첫 렌더부터** 실제 값을 준다
(렌더 중 동기로 `matchMedia`를 읽고 이후 갱신하지 않는다). 그래서 그 값이 `initial`처럼
인라인 스타일로 나가는 곳에 쓰이면, reduced-motion 사용자에게만 서버 HTML과 클라이언트가 어긋난다.
실제로 이 실수로 30곳에서 하이드레이션이 깨진 적이 있다.

대신 `src/lib/motion-provider.tsx`의 `<MotionConfig reducedMotion="user">`가 처리한다.
transform 계열의 트랜지션만 꺼서 즉시 도달시키고 opacity는 그대로 애니메이션한다.

훅을 직접 써야 하는 경우는 `MotionConfig`가 닿지 않는 곳뿐이고, **렌더 출력이 아니라 effect나
트랜지션에서만** 쓴다. 현재 세 군데다 — `Counter`(명령형 `animate()`), `lenis.tsx`(Lenis 자체를 끔),
`ScrollProgress`(스프링 보간을 뺌).

### 앵커 이동

`lib/lenis.tsx`의 `anchors: { offset: -NAV_OFFSET }`을 끄면 안 된다. Lenis는 자기 목표 위치를
따로 들고 있어서, `anchors`가 꺼져 있으면 앵커 이동이나 `scrollIntoView()`가 먹은 직후
원래 자리로 되돌려 버린다. 또 Lenis가 이동을 가로채면 CSS `scroll-margin-top`을 보지 않으므로
`offset`으로 고정 네비 높이만큼 비켜줘야 한다.
`NAV_OFFSET`(80)과 `globals.css`의 `:target { scroll-margin-top }`은 **같은 값으로 유지한다.**

## 콘텐츠 규칙

- 기본 언어 한국어. 영문 토글은 나중에. 필드마다 `{ko, en}`을 다는 대신 `resume.en.ts`가
  같은 `Resume`를 하나 더 export 하고 로케일 단위로 통째로 교체하는 방식으로 설계돼 있다.
- 경력기술서는 "상황 → 행동 → 결과(수치)" 형식으로 작성한다. `Achievement` 타입이 이를 강제한다.
- 문체를 나눈다: 경력기술서는 `~했다`, 자기소개(About)는 읽는 사람에게 말하는 `~습니다`.
- **개인정보(전화번호, 상세 주소)는 사이트에 올리지 않는다.** 이력서 원본에 있어도 `resume.ts`에
  넣지 않는다. 연락은 이메일/링크만. PDF에만 필요하면 나중에 `/resume` 라우트에서 따로 처리한다.
- 수치를 지어내지 않는다. 측정 기록이 없으면 정성 문장으로 두고, 채울 수 없다고 판단되면
  `TODO`를 남기지 말고 지우되 왜 뺐는지 주석으로 남긴다.

## 할 일 / 결정 필요

- [x] 폰트: Hahmlet(제목) + IBM Plex Sans KR(본문). 위 "디자인" 참고.
- [ ] 배포: Vercel(권장, 기본 SSR 유지) vs `output: "export"` 정적 호스팅.
- [x] OG 이미지 (`src/app/opengraph-image.tsx` + `ImageResponse`).
- [x] `metadataBase` — 넣지 않는다. Vercel에서는 Next가 운영 주소(`showreel-ten.vercel.app`)를 알아서 쓴다.
      로컬 빌드에서만 경고가 뜬다. Vercel 밖에 배포하면 `layout.tsx`에 넣는다.
- [x] devlog와 상호 링크 (`profile.links`, devlog의 `SOCIAL.portfolio`).
- [x] 경력 접기 — `Achievement.featured` 3개만 펼친 채로 시작.
- [x] PDF 이력서 (`/resume` 인쇄 스타일).
- [ ] `resume.ts`에 남은 `TODO`: 리포트 서버 월 발행 건수, `Skill.level`.

## 하지 말 것

- 블로그 기능을 여기에 넣지 않는다 (`../devlog`의 역할). 포트폴리오에서 블로그 글로 링크만 건다.
- `AGENTS.md`의 nextjs-agent-rules 블록은 `next dev`가 관리한다. 직접 수정하지 않는다.
