import type { Resume } from "./resume.types";

/**
 * ★ 단일 데이터 소스. 이력 내용은 여기서만 고친다.
 *
 * 스키마는 `resume.types.ts` 참고.
 * 전화번호와 상세 주소는 넣지 않는다 — 사이트 노출 금지 항목이고, 연락은 이메일과 링크로만 받는다.
 * (인쇄용 PDF에만 넣고 싶다면 이 파일이 아니라 /resume 라우트에서 따로 처리한다.)
 *
 * 남은 빈칸은 `TODO:`를 grep 해서 채운다.
 */
export const resume: Resume = {
  profile: {
    name: "김용현",
    nameEn: "Yonghyun Kim",
    headline: "프로덕트 엔지니어",
    specialty: "Product Engineer",
    // 화면에는 안 나온다. 검색 결과 · 링크 미리보기용 한 문장.
    summary:
      "요구사항 정의부터 운영까지 제품을 끝까지 맡는 프로덕트 엔지니어. 백엔드 중심 풀스택으로 일하며, 고객 도메인 30개 이상을 관제하는 보안 플랫폼을 혼자 만들어 운영하고 있습니다.",
    email: "ky8175@gmail.com",
    links: [
      { kind: "github", label: "GitHub", href: "https://github.com/6killswitch29" },
      // TODO: 개발일지 블로그 URL이 정해지면 추가. 없으면 이 줄을 지운다.
      // { kind: "blog", label: "개발일지", href: "https://..." },
    ],
  },

  about: {
    intro:
      "요구사항 정의부터 설계, 개발, 운영까지 제품을 끝까지 맡습니다. 백엔드를 중심으로 프론트엔드와 인프라까지 다루며, Google Workspace 보안 분야의 기업용 서비스를 만듭니다.",
    // 이력서의 Profile 문단. 문체: 경력기술서는 "~했다", 소개는 "~습니다".
    lead: [
      "요구사항 정의부터 운영까지 제품을 끝까지 맡는 프로덕트 엔지니어입니다. 백엔드를 중심으로 프론트엔드와 인프라까지 다룹니다.",
      "고객 도메인 30개 이상을 관제하는 보안 플랫폼을 설계부터 배포까지 혼자 만들어 2024년 5월부터 운영하고 있습니다. 최근에는 생성형 AI로 나가는 기밀 데이터를 막는 제품을 만들어 전사 PoC를 진행했고, 외부 AI가 보안 데이터를 안전하게 조회하는 서버도 구현했습니다.",
      "권한은 좁게 주고, 고객사 데이터는 분리하고, 판정할 수 없으면 막는 구조를 먼저 설계합니다.",
    ],

    principles: [
      {
        title: "권한은 필요한 만큼만, 경계는 미리 좁혀 둔다",
        body:
          "사고가 안 난다고 가정하지 않습니다. 났을 때 어디까지 닿는지를 먼저 계산하고, " +
          "그 범위를 줄일 수 있는 만큼 줄여 둡니다. " +
          "권한을 넓게 열어두면 당장은 편하지만, 그 편함은 사고가 난 뒤에 그대로 피해 크기가 됩니다.",
        evidence:
          "Agent마다 Google Workspace API Scope를 최소화해 기능별로 권한을 갈랐고, MCP 서버에서는 데이터를 갖지 않는 공개 파사드를 내부 API와 분리해 파사드가 뚫려도 닿는 범위를 한정했습니다. 고정 토큰 인증도 OAuth 로그인으로 바꿨습니다.",
        relatedAchievementId: "gws-security-agent",
      },
      {
        title: "혼자 만들어도, 남이 이어받을 수 있게 남긴다",
        body:
          "담당자가 나 혼자인 시스템일수록 문서가 더 필요하다고 생각합니다. " +
          "왜 이 설정값인지, 장애가 나면 뭘 먼저 보는지를 남기지 않으면 그 지식은 제 머릿속에서만 살다가 사라집니다. " +
          "문서를 쓰는 일을 기능을 만드는 일과 같은 무게로 둡니다.",
        evidence:
          "혼자 만들어 2년 넘게 운영해 온 보안 관제 플랫폼에 장애 복구 절차, ERD, API 명세를 남겨 다른 개발자도 이어받을 수 있게 했습니다.",
        relatedAchievementId: "mssp-platform",
      },
      {
        title: "재발은 코드가 아니라 구조로 막는다",
        body:
          "같은 사고가 두 번 나면 그건 사람이 조심하지 않아서가 아니라 구조가 허용해서라고 봅니다. " +
          "fail-closed, 테넌트 격리, 멱등성, 점진적 롤아웃처럼 실수해도 사고로 번지지 않는 형태를 먼저 잡습니다.",
        evidence:
          "MCP 서버에서 테넌트를 요청 파라미터가 아닌 인증된 계정 정보로만 결정되게 하고, 다른 테넌트 데이터에 접근할 수 없음을 테스트로 확인했습니다.",
        relatedAchievementId: "dlp-mcp-server",
      },
      {
        title: "AI가 낸 답은 재현해 보고 받는다",
        body:
          "구현·리뷰·수정 사이클에 AI를 적극적으로 쓰지만, 지적을 그대로 반영하지는 않습니다. " +
          "서로 다른 모델로 교차 검증하고, 상충하는 지적은 직접 재현해 본 뒤에 고칠지를 정합니다. " +
          "판단의 근거는 모델의 확신이 아니라 재현된 결과여야 합니다.",
        evidence:
          "MCP 서버를 만들 때 보안 리뷰에서 나온 지적은 테스트로 재현한 뒤 수정했고, AI 기능 자체에도 최소 권한 · 인가 · Human Approval 같은 보안 원칙을 적용했습니다.",
        relatedAchievementId: "dlp-mcp-server",
      },
    ],

    sections: [
      {
        id: "ai-workflow",
        title: "Claude Code와 Codex는 어떻게 쓰나요?",
        body: [
          "지금은 두 도구에 구현과 리뷰를 나눠 맡깁니다. Claude가 구현하고 Codex가 읽기 전용으로 검토하거나, Claude가 작업 지시서를 쓰고 Codex가 구현한 결과를 Claude가 확인합니다. 계획 승인과 병합은 사람이 결정하는 것을 원칙으로 합니다.",
          "그동안 고친 것은 AI가 일하는 환경, 즉 하네스입니다. 리뷰가 끝난 뒤 코드가 바뀌면 PR 생성과 병합을 막는 Hook을 넣고, 반복하는 개발 절차를 스킬로 만들어 코드와 함께 버전 관리합니다. 두 도구가 같은 개발 규칙을 읽게도 했습니다.",
          "아직 부족한 것은 효과 측정입니다. 도입 전과 비교할 기준이 없어 시간이 얼마나 줄었는지 숫자로 말할 수 없습니다. 작업 시간과 리뷰 뒤 수정 건수부터 같은 기준으로 기록하고, 지시문에 기대고 있는 절차는 자동 검사로 옮기려 합니다.",
        ],
      },
      {
        id: "in-a-team",
        title: "그럼 팀에서는 어떻게 일하나요?",
        body: [
          "혼자 만든 것이 이력의 대부분이라 이 질문을 자주 받습니다. 실제로는 이미 돌아가고 있는 팀 코드베이스에 들어가 승인 워크플로를 다시 설계한 적이 있고, 그때 배운 것은 단독 구축에서 배운 것과 달랐습니다.",
          "가장 큰 차이는 제 판단만으로 바꿀 수 없다는 점이었습니다. 승인 모델을 통째로 갈아야 했지만 이미 쓰고 있는 고객사가 있었기 때문에, 구 방식을 남긴 채 테넌트별 Feature Flag로 옮기는 쪽을 택했습니다. 혼자였다면 한 번에 바꿨을 겁니다.",
          "그래서 팀에서는 제 설계를 관철하는 것보다, 되돌릴 수 있는 형태로 제안하는 것을 먼저 생각합니다.",
        ],
      },
    ],
  },

  experiences: [
    {
      id: "netkiller",
      company: "넷킬러 주식회사",
      companyNote: "Google Workspace 보안 도메인의 B2B SaaS 기업",
      role: "풀스택 개발자",
      period: { start: "2023-12" },
      employmentType: "fulltime",
      summary:
        "보안 제품의 설계부터 배포와 운영까지 담당하며, 기존 제품 개선과 신규 제품 개발을 함께 하고 있다.",
      stack: [
        "Java 17",
        "Spring Boot 3",
        "Spring Security 6",
        "TypeScript",
        "Node.js 22",
        "Python",
        "FastAPI",
        "React",
        "Angular",
        "MySQL",
        "Redis",
        "GCP",
        "Docker",
      ],
      // 날짜순이 아니라 중요도순. 순서를 바꾸려면 이 배열만 재배치하면 된다.
      achievements: [
        {
          id: "mssp-platform",
          title: "고객 도메인 30개 이상을 관제하는 보안 플랫폼을 설계부터 운영까지 단독 구축",
          shortTitle: "고객사 보안을 한곳에서 관제하는 멀티테넌트 플랫폼",
          brief: "요구사항 정의와 데이터 모델링부터 백엔드, 관리자 콘솔, 배포 환경까지 혼자 만들었습니다.",
          flow: [
            { label: "고객사", note: "Google Workspace" },
            { label: "관제 플랫폼", note: "활동, 권한, 메일", key: true },
            { label: "내부 엔지니어", note: "관제 콘솔" },
          ],
          highlights: [
            "**30개 이상** 고객 도메인을 관제하며 운영 중",
            "내부 엔지니어의 의견을 받아 **권한 변경 같은 기능 추가**",
            "장애 복구 절차와 API 명세를 남겨 **이어받을 수 있는 시스템**으로 정리",
          ],
          contribution: "단독 구축 — 설계 · 백엔드 · 프론트엔드 · 인프라 · 운영",
          featured: true,
          period: { start: "2024-04" },
          situation: "내부 엔지니어가 고객사의 Google Drive 활동, 공유 권한, 메일 사용량을 한곳에서 볼 수단이 없었다.",
          actions: [
            "요구사항 정의와 데이터 모델링부터 REST API, React 관제 콘솔까지 설계하고 구현했다.",
            "콘솔을 쓰는 내부 엔지니어의 의견을 받아 권한 변경 같은 기능을 추가했다.",
            "Cloud Build와 Docker로 검증 · 운영 환경의 배포 파이프라인을 만들고, 비밀값 관리를 Secret Manager로 모았다.",
            "SSL 개인키 관리를 Cloud KMS · GCS 기반으로 옮기고 의존성 공급망 정책을 적용했다.",
          ],
          results: [
            "2024년 5월 기본 기능(CRUD)으로 운영을 시작해, 현재 REST API 83개 규모로 고객 도메인 30개 이상을 관제한다.",
            "장애 복구 절차, ERD, API 명세를 문서로 남겨 다른 개발자도 이어받을 수 있게 했다.",
          ],
          metrics: [
            {
              label: "관제 중인 고객 도메인",
              value: 30,
              unit: "개 이상",
              note: "2024.05 첫 운영 투입 이후",
              headline: true,
            },
            { label: "설계·구현한 REST API", value: 83, unit: "개", headline: true },
          ],
          stack: [
            "Java 17",
            "Spring Boot 3",
            "Spring Security 6",
            "MySQL",
            "React",
            "JavaScript",
            "GCP",
            "Docker",
          ],
        },
        {
          id: "ai-export-dlp",
          title: "생성형 AI로 보내는 파일과 프롬프트를 전송 직전에 검사해 기밀 유출을 막는 제품 개발",
          shortTitle: "생성형 AI로 나가는 파일과 프롬프트를 통제하는 제품",
          brief: "전송을 잠시 멈추고, 서버 판정을 통과한 것만 내보냅니다.",
          flow: [
            { label: "전송 감지", note: "파일, 프롬프트" },
            { label: "멈추고 판정", note: "허용, 경고, 차단", key: true },
            { label: "통과한 것만", note: "AI 서비스로 전송" },
          ],
          highlights: [
            "**약 4주** 만에 제품 기능 수준까지 구현하고 **전사 PoC** 진행",
            "이미 검사한 내용은 다시 검사하지 않고 **약 20ms**에 응답",
            "**최대 512MB** 파일을 메모리에 모두 올리지 않고 검사",
          ],
          contribution: "설계 · 백엔드 · Chrome 확장 프로그램 · 관리자 콘솔",
          featured: true,
          period: { start: "2026-07", end: "2026-07" },
          situation: "임직원이 ChatGPT, Claude, Gemini에 기밀 파일이나 프롬프트를 보내도 막을 수단이 없었다.",
          actions: [
            "전송을 잠시 멈추고 서버 판정이 끝난 요청만 다시 보내는 구조를 설계했다. 판정을 받지 못하면 보내지 않는다(fail-closed).",
            "파일 이름이 아니라 내용의 해시(SHA-256)로 검사 결과를 기억해, 이름만 바꾼 파일도 같은 파일로 판정했다.",
            "최대 512MB 파일을 메모리에 통째로 올리지 않고 스트리밍으로 검사하고, Apache Tika와 OCR로 내용을 분석했다.",
            "Chrome 확장 프로그램에서 업로드, 드래그앤드롭, 붙여넣기 등 5개 전송 경로를 제어하고, CSP와 IME 조합 입력 같은 브라우저 제약에 대응했다.",
            "고객사별로 끄기 → 기록 → 경고 → 차단 순서로 적용 단계를 높일 수 있게 했다.",
            "1만 사용자 환경을 가정해 성능과 비용을 분석하고, 업로드 대역폭을 줄이는 개선안을 냈다.",
          ],
          results: [
            "약 4주 만에 제품 기능 수준까지 구현하고 전사 PoC를 진행했다.",
            "이미 검사한 내용은 다시 검사하지 않고 약 20ms 만에 응답한다.",
          ],
          metrics: [
            {
              label: "AI 유출 방지 제품 구현",
              value: 4,
              unit: "주",
              note: "전사 PoC 진행",
              headline: true,
            },
            { label: "이미 검사한 내용의 응답", value: 20, unit: "ms", note: "다시 검사하지 않음" },
            {
              label: "스트리밍 스캔 상한",
              value: 512,
              unit: "MB",
              note: "메모리 전체 적재 없이",
            },
          ],
          stack: [
            "Java 17",
            "Servlet",
            "Spring JDBC",
            "MySQL",
            "Redis",
            "Apache Tika",
            "Tesseract OCR",
            "Angular 19",
            "Chrome Extension MV3",
            "HMAC-SHA256",
          ],
        },
        {
          id: "dlp-mcp-server",
          title: "외부 AI가 허용된 보안 데이터만 조회하도록 OAuth 2.1 인가 서버와 MCP 서버 구현",
          shortTitle: "외부 AI가 보안 데이터를 안전하게 조회하는 MCP 서버",
          brief: "OAuth 2.1 인가 서버부터 구현하고, 로그인한 계정의 고객사 데이터만 보이게 했습니다.",
          flow: [
            { label: "외부 AI", note: "Claude 등" },
            { label: "공개 창구", note: "로그인과 권한 확인", key: true },
            { label: "내부 API", note: "외부에 비공개" },
          ],
          highlights: [
            "다른 고객사 데이터에 **접근할 수 없음을 테스트로 확인**",
            "**자동화 테스트 165개**와 보안 리뷰 수행",
            "고정 토큰 인증을 **OAuth 로그인으로 전환**",
          ],
          contribution: "설계 · 인증/인가 · MCP 서버",
          featured: true,
          period: { start: "2026-08", end: "2026-09" },
          situation:
            "Claude 같은 외부 AI가 DLP 정책과 위반 기록을 조회하되, 사용자에게 허용된 고객사 데이터만 보여야 했다.",
          actions: [
            "외부에 공개하는 MCP 서버와 내부 API를 분리해, 공개 서버가 뚫려도 닿는 범위를 제한했다.",
            "MCP 인증 규격에 맞춰 OAuth 2.1 인가 서버를 구현하고 PKCE, Ed25519 서명 토큰, 키 교체를 적용했다.",
            "이미 쓴 Refresh Token이 다시 쓰이면 탈취로 보고 연결된 토큰을 모두 폐기하게 했다.",
            "Google Workspace 계정 로그인(OIDC)을 연결하고, 외부 URL 접근에는 SSRF 방어를 넣었다.",
            "조회할 고객사는 요청값이 아니라 로그인한 계정 정보로만 정해지게 했다.",
          ],
          results: [
            "다른 고객사 데이터에 접근할 수 없음을 테스트로 확인했다.",
            "자동화 테스트 165개를 갖추고 보안 리뷰를 수행했다.",
            "고정 토큰 인증을 없애고 OAuth 로그인으로 바꿨다.",
          ],
          metrics: [
            { label: "MCP 서버 자동화 테스트", value: 165, unit: "개", headline: true },
          ],
          stack: [
            "TypeScript",
            "Node.js 22",
            "Express 5",
            "MCP SDK",
            "OAuth 2.1",
            "OIDC",
            "Java 17 Servlet",
            "Ed25519",
          ],
        },
        {
          id: "ai-dev-workflow",
          title: "Claude Code와 Codex에 구현과 리뷰를 나눠 맡기고 검증을 자동화한 개발 절차 구축",
          shortTitle: "AI끼리 교차 검토하는 개발 절차",
          brief: "한 AI가 작성한 코드를 다른 AI가 검토하고, 검토 뒤에 바뀐 코드는 병합을 막습니다.",
          contribution: "절차 설계 · Hook과 스킬 도입, 일부 개발 규칙은 팀과 공동 관리",
          period: { start: "2026-11" },
          situation:
            "AI가 작성한 코드는 따로 검토할 필요가 있었고, 리뷰 뒤에 코드가 바뀌면 그 리뷰가 아직 유효한지 알기 어려웠다.",
          actions: [
            "Claude Code와 Codex의 역할을 나눠, 한쪽이 작성한 코드를 다른 쪽이 검토하게 했다.",
            "리뷰한 커밋과 현재 커밋이 다르면 PR 생성과 병합을 막는 Hook을 도입하고, Hook을 검사하는 테스트도 추가했다.",
            "개발 시작부터 리뷰, PR 작성, 병합까지 반복하는 절차를 스킬로 만들어 코드와 함께 버전 관리했다.",
          ],
          results: [
            "리뷰 뒤에 바뀐 코드가 그대로 병합되는 것을 자동으로 막는 장치를 갖췄다.",
            "AI 리뷰 결과와 작업 지시서를 기록으로 남겨, 무엇을 맡기고 어떻게 검토했는지 추적할 수 있게 했다.",
          ],
          stack: ["Claude Code", "OpenAI Codex", "Hooks", "Skills", "Sub-agents"],
        },
        {
          id: "approval-workflow",
          title: "승인자 한 명이 없어도 멈추지 않도록 데이터 반출 승인 절차 재설계",
          shortTitle: "승인 병목을 없앤 승인 워크플로 재설계",
          brief: "담당자 한 명이 없어도 승인이 멈추지 않게 했습니다.",
          contribution: "팀 코드베이스에서 설계 · 구현 담당, 백엔드 · 프론트엔드",
          period: { start: "2026-08", end: "2026-08" },
          situation: "승인자가 한 명뿐이라, 그 사람이 자리를 비우면 데이터 반출 요청이 며칠씩 밀렸다.",
          actions: [
            "여러 승인자 중 한 명만 승인하면 처리되게 바꾸고, 고객사별 Feature Flag로 나눠 적용했다.",
            "Google Chat 승인 채널을 추가하고 요청 서명을 검증했다.",
            "고객사별 조회 권한 검증을 강화했다.",
          ],
          results: [
            "승인자 한 명의 부재로 요청 처리가 멈추는 구조를 없앴다.",
            "제품에 로그인하지 않고도 승인 · 반려할 수 있게 됐다.",
          ],
          stack: ["Java", "Spring", "Angular", "TypeScript", "Google Chat API"],
        },
        {
          id: "mssp-report-server",
          title: "매달 손으로 만들던 고객사 보안 리포트를 자동 생성으로 전환",
          shortTitle: "월간 보안 리포트 생성 자동화",
          brief: "고객사별로 매달 손으로 만들던 리포트를 자동으로 생성합니다.",
          contribution: "설계 · 구현 전담",
          period: { start: "2026-02", end: "2026-06" },
          situation:
            "고객사별 Google Workspace 월간 보안 리포트를 매달 수작업으로 만들고 있었다.",
          actions: [
            "데이터 조회부터 차트, CSV, PDF 생성과 GCS 업로드까지 한 번에 처리하는 FastAPI 서비스를 만들었다.",
            "차트 하나가 실패해도 나머지 리포트는 나오게 하고, 같은 작업을 다시 돌려도 결과가 중복되지 않게 했다.",
            "단계별 처리 시간과 8종 오류 분류를 기록해 실패 원인을 추적할 수 있게 했다.",
          ],
          results: [
            "한국어 · 영어 월간 리포트 생성을 자동화하고, 자동화 테스트 99개를 갖췄다.",
          ],
          // TODO: 확인되면 결과/metrics에 추가 — 월 발행 건수, 도메인당 자동 생성 시간.
          //       (수작업 시절 소요 시간은 기록이 없어 비교 수치로 쓰지 않는다.)
          metrics: [
            { label: "자동화 테스트", value: 99, unit: "개", note: "pytest" },
          ],
          stack: [
            "Python",
            "FastAPI",
            "Pydantic v2",
            "WeasyPrint",
            "Jinja2",
            "Matplotlib",
            "Pandas",
            "GCS",
            "Docker",
          ],
        },
        {
          id: "gws-security-agent",
          title: "Google Workspace 보안 점검을 자연어로 요청하는 AI Agent를 3주 만에 단독 구축",
          shortTitle: "보안 점검을 자연어로 통합한 AI Agent",
          brief: "회사 업무로 3주 동안 혼자 만들어 Agent Build Challenge에 제출했습니다.",
          contribution: "단독 구축 — 회사 업무, Agent Build Challenge 제출작",
          period: { start: "2025-11", end: "2025-11" },
          situation: "관리자가 사용자, 메일, Drive 보안 상태를 보려면 서로 다른 API를 직접 조회해야 했다.",
          actions: [
            "사용자, 메일, Drive를 맡는 Agent 3개로 나누고, 각각 필요한 API 권한만 줬다.",
            "Vertex AI RAG로 API 문서를 참고하게 해 잘못된 호출이 나올 가능성을 낮췄다.",
          ],
          results: [
            "자연어 요청 한 번으로 보안 상태를 조회하고, 계정이나 정책 변경은 사용자가 승인해야만 실행된다.",
          ],
          metrics: [
            { label: "단독 구축 기간", value: 3, unit: "주" },
            {
              label: "분리한 Agent",
              value: 3,
              unit: "개",
              note: "사용자 · 메일 · Drive + 정책 Dashboard",
            },
          ],
          stack: [
            "Python",
            "FastAPI",
            "Google ADK",
            "A2A",
            "Vertex AI Gemini",
            "RAG",
            "Redis",
            "Cloud Run",
          ],
        },
      ],
    },
  ],

  // 회사 업무는 experiences.achievements에 있다. 여기는 사이드 프로젝트 · OSS 자리.
  projects: [],

  // TODO: level(expert / proficient / familiar)과 years는 본인 판단으로 채운다.
  skills: [
    {
      id: "backend",
      category: "Backend",
      skills: [
        { name: "Java 17" },
        { name: "Spring Boot 3" },
        { name: "Spring Security 6" },
        { name: "Node.js" },
        { name: "Express" },
        { name: "Python" },
        { name: "FastAPI" },
        { name: "Spring JDBC" },
        { name: "MySQL" },
        { name: "Redis" },
      ],
    },
    {
      id: "frontend",
      category: "Frontend",
      skills: [
        { name: "React" },
        { name: "Angular" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "HTML/CSS" },
        { name: "Chrome Extension MV3" },
      ],
    },
    {
      id: "security",
      category: "Security & Authentication",
      skills: [
        { name: "OAuth 2.1" },
        { name: "OIDC" },
        { name: "DLP" },
        { name: "Multi-tenant Authorization" },
        { name: "Ed25519" },
      ],
    },
    {
      id: "infra",
      category: "Cloud & Infrastructure",
      skills: [
        { name: "GCP" },
        { name: "Cloud Run" },
        { name: "GCE" },
        { name: "Cloud Build" },
        { name: "Cloud KMS" },
        { name: "Secret Manager" },
        { name: "GCS" },
        { name: "Docker" },
      ],
    },
    {
      id: "ai",
      category: "AI",
      skills: [
        { name: "Google ADK" },
        { name: "A2A" },
        { name: "Vertex AI" },
        { name: "RAG" },
        { name: "MCP" },
        { name: "Claude Code" },
        { name: "OpenAI Codex" },
      ],
    },
  ],

  education: [
    {
      school: "Seneca College of Applied Arts and Technology",
      degree: "전문학사 (2년제)",
      major: "Computer Programming",
      period: { start: "2021-01", end: "2022-12" },
    },
  ],

  languages: [{ name: "영어", level: "문서 읽기, 업무 메일, 일상 회화" }],

  updatedAt: "2026-12",
};

export default resume;
