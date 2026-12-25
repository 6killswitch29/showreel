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

## 구조

```
src/
├── app/                    layout.tsx(메타데이터·Provider), page.tsx(섹션 조립), globals.css,
│   │                       opengraph-image.tsx(링크 미리보기 이미지)
│   └── resume/             인쇄용 이력서 `/resume` (page.tsx · print.css · PrintButton)
├── data/
│   ├── resume.types.ts     ★ 스키마만
│   └── resume.ts           ★ 이력 내용만 — 단일 데이터 소스
├── components/
│   ├── layout/             Nav, sections.ts
│   ├── motion/             ScrollProgress · config
│   ├── sections/           Hero · Career · Skills · About · Contact(+ BackCover)
│   └── ui/                 Section(제목 포함) · ContactLinks
└── lib/                    format.ts · lenis.tsx · motion-provider.tsx
```

핵심 원칙: **내용(`src/data/resume.ts`)과 표현(components)을 분리한다.** 이력 내용을 바꿀 때 컴포넌트를 건드리지 않아야 한다.

### 알아둘 것

- **`src/components/layout/sections.ts`가 섹션의 단일 출처다.** 네비게이션 항목과 각 섹션의
  제목이 모두 여기서 나온다. `<Section id="skills">`만 쓰면 `기술` 제목이 자동으로 붙는다(경력은 회사 이름이
  제목이다). 순서를 바꾸려면 이 배열과 `page.tsx`를 함께 고친다. 섹션 번호(01, 02…)는 일부러 달지 않는다.
- **메인 화면과 인쇄용 이력서는 다른 필드를 읽는다.** 메인은 짧은 `about.intro` · `shortTitle` · `brief` ·
  `flow` · `highlights`, `/resume`는 `about.lead` · `title`과 전체 내용. 한쪽을 고치면 다른 쪽도 맞춘다.
- **첫 화면의 핵심 숫자는 `metrics`에 `headline: true`를 단 것이다.** 네 개까지.
- **`Experience.achievements`는 날짜순이 아니라 중요도순이다.** 날짜순으로 두면 2024년에 시작해
  지금도 운영 중인 주력 제품이 아래로 밀린다. `experiences`·`education`은 최신순.
- **`formatDuration()`은 서버 컴포넌트 전용이다.** 진행 중인 기간을 `new Date()` 기준으로 계산해서,
  클라이언트에서 부르면 달이 바뀔 때 하이드레이션이 어긋난다. 타입으로는 막히지 않는다.
- **`/resume`도 `resume.ts`를 읽는다.** PDF는 브라우저 인쇄로 저장한다(라이브러리 없음). 내용을 고치면
  인쇄 미리보기에서 쪽 나눔을 확인한다. 자기소개인 `principles` · `about.sections`는 싣지 않는다.
- **미리보기 이미지는 `pretendard` 패키지의 otf를 직접 읽는다.** `ImageResponse`가 woff2와 CSS 변수를
  못 읽는다. `--ink` · `--accent`를 바꾸면 `opengraph-image.tsx`도 같이 고친다.
- 섹션 컴포넌트는 서버 컴포넌트다. `"use client"`는 `motion/`, `Nav`, `lib/`의 Provider,
  `/resume`의 `PrintButton`에만 있다.

## 디자인

"숫자와 결과가 먼저 보이는 문서". 흰 바탕에 먹, 그리고 파랑 하나. 토큰은 전부 `globals.css`에 있다.

- 순서: 이름 → 핵심 숫자 네 개 → 경력 → 기술 → 일하는 방식 → 그 밖에. 경력을 앞에 두는 것이 핵심이다.
- 색: `paper` · `ink` · `muted` · `rule` · `soft`(구조도 상자) · `accent`(파랑). 파랑은 숫자, 결과의
  강조, 구조도의 핵심 칸, 포커스에만 쓴다. 다크 모드는 같은 토큰을 `prefers-color-scheme`으로 바꿔
  끼우므로 컴포넌트에 `dark:`를 쓰지 않는다.
- 서체: Pretendard 하나(`pretendard` 패키지의 동적 서브셋, devlog와 같다). 굵기와 크기로만 강약을 준다.
- 대표작(`featured`)은 설명 · 구조도 · 결과 세 줄까지 보이고, 상황 · 행동 · 결과는 `<details>`로 접는다.
- 한글 본문은 `text-body`(17px / 1.75). 본문 폭은 40rem 안팎.

## 애니메이션 규칙

- **내용은 스스로 움직이지 않는다.** 등장 효과나 숫자 세기를 두지 않는다. 채용 담당자가 첫 순간에
  실제 숫자를 봐야 한다. 움직이는 것은 네비게이션과 스크롤 진행바뿐이다.
- 레이아웃 시프트 금지: `opacity`/`transform`만 애니메이션한다.
- Lighthouse 성능 90+ 유지. 큰 이미지는 `next/image`.
- **렌더 출력에서 `useReducedMotion()`으로 분기하지 않는다.** 서버에서는 `null`, 클라이언트에서는 첫
  렌더부터 실제 값을 줘서 하이드레이션이 깨진다. `MotionConfig reducedMotion="user"`가 처리하고,
  닿지 않는 두 곳(`lenis.tsx`, `ScrollProgress`)만 훅을 직접 쓴다.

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

- [x] 폰트: Pretendard. 위 "디자인" 참고.
- [ ] 배포: Vercel(권장, 기본 SSR 유지) vs `output: "export"` 정적 호스팅.
- [x] OG 이미지 (`src/app/opengraph-image.tsx` + `ImageResponse`).
- [x] `metadataBase` — 넣지 않는다. Vercel에서는 Next가 운영 주소(`showreel-ten.vercel.app`)를 알아서 쓴다.
      로컬 빌드에서만 경고가 뜬다. Vercel 밖에 배포하면 `layout.tsx`에 넣는다.
- [x] devlog와 상호 링크 (`profile.links`, devlog의 `SOCIAL.portfolio`).
- [x] 경력 접기 — 자세한 내용은 모두 접은 채로 시작.
- [x] PDF 이력서 (`/resume` 인쇄 스타일).
- [ ] `resume.ts`에 남은 `TODO`: 리포트 서버 월 발행 건수, `Skill.level`.

## 하지 말 것

- 블로그 기능을 여기에 넣지 않는다 (`../devlog`의 역할). 포트폴리오에서 블로그 글로 링크만 건다.
- `AGENTS.md`의 nextjs-agent-rules 블록은 `next dev`가 관리한다. 직접 수정하지 않는다.
