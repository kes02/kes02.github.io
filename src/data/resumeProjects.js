// 이력서 프로젝트. 각 항목은 "왜 시작했나(why) → 역할별 문제와 해결(items) → 결과(result)" 순서로 적는다.
// items[].roles: 이 직무를 골랐을 때 앞쪽에 보일 항목. sort: 최신순 정렬용(YYYYMM). school: 고등학교 프로젝트(항상 맨 뒤).
const resumeProjects = [
    {
        id: 'buddybird',
        sort: 202611,
        link: 'https://buddybird.xyz/',
        ko: {
            title: 'BuddyBird - 앵무새 말 학습 앱',
            role: '소프트웨어 마에스트로 17기, 3인 팀 팀장, PM, 앱, 백엔드, AI 모델',
            org: '소프트웨어 마에스트로 17기',
            period: '2026.04 ~ 현재',
            why: '보호자가 집을 비우면 앵무새와의 상호작용 시간이 줄고, 기존 대안은 유튜브, TV 반복 재생이나 일반 홈캠에 머물렀습니다. 보호자 목소리로 단어를 들려주는 학습을 첫 기능으로 정해 2026.06.10 Google Play, App Store에 출시했습니다.',
            result: '누적 다운로드 2,500건, DAU 50명, 70개국 서비스, 판별 모델 논문 2편 수상, PyTorch Day Korea 2026 발표',
            stack: 'React Native (Expo), WebRTC, Python, FastAPI, Perch 2.0, AWS (ECS, SQS, S3), Pulumi, EAS, GitHub Actions, Maestro, GA4',
        },
        en: {
            title: 'BuddyBird - Speech training app for parrots',
            role: 'Software Maestro 17th, team lead of 3, PM, app, backend, AI model',
            org: 'Software Maestro 17th',
            period: 'Apr 2026 – Present',
            why: 'When owners leave home, parrots get less interaction, and the alternatives were looping YouTube/TV or generic home cameras. We chose word training with the owner’s voice as the first feature and launched on Google Play and the App Store on June 10, 2026.',
            result: '2,500 downloads, 50 DAU, 70 countries, 2 award-winning papers on the classifier, PyTorch Day Korea 2026 talk',
            stack: 'React Native (Expo), WebRTC, Python, FastAPI, Perch 2.0, AWS (ECS, SQS, S3), Pulumi, EAS, GitHub Actions, Maestro, GA4',
        },
        items: [
            {
                roles: ['ai'],
                ko: { area: 'AI 모델', problem: '모사 판정 모델의 정확도가 30% 미만이었고, 수집한 약 16만 건을 사람이 직접 듣고 라벨링하기도 어려웠습니다.', cause: '앵무새 소리와 다른 소리를 먼저 가르지 못한 채 모사를 판정하고 있었습니다. 분리 모델 3종을 시도했지만 앵무새의 흉내까지 지워졌습니다.', solution: '앵무새 소리를 먼저 구분하는 판별 모델이 필요하다고 판단해 방식을 바꾸고, 코뉴어와 퀘이커를 번갈아 학습, 평가하는 Leave-One-Bird-Out 검증으로 Perch 2.0을 골라 Perch 2.0 임베딩과 로지스틱 회귀로 판별 모델을 만들었습니다.', result: '학습에 없던 녹음에서 흉내 16/16건, 사람 음성 122/129건 구분. 서비스에서 운영 중이며 논문 2편 수상' },
                en: { area: 'AI model', problem: 'The imitation-judging model scored under 30% accuracy, and hand-labeling ~160,000 clips was not feasible.', cause: 'Imitation was judged before separating parrot sounds from other sounds; three separation models also erased the imitations.', solution: 'Switched to a classifier that first separates parrot sounds, chose Perch 2.0 through Leave-One-Bird-Out validation across conures and quakers, and built it on Perch 2.0 embeddings with logistic regression.', result: '16/16 imitations and 122/129 human-voice clips separated on unseen recordings; in production; 2 award-winning papers' },
            },
            {
                roles: ['fullstack', 'ai'],
                ko: { area: '앱 오디오', problem: '앱이 재생한 단어가 앵무새 발화로 잘못 기록될 수 있었습니다.', cause: '앱 재생음이 마이크로 다시 들어왔습니다.', solution: '온디바이스 Silero VAD로 발화 구간을 나눠 자동 녹음하고, OS 하드웨어 AEC와 WebRTC AEC3 네이티브 모듈을 iOS, Android에 통합해 재생음 에코를 제거했습니다.', result: '' },
                en: { area: 'App audio', problem: 'Words the app played could be recorded as the parrot’s voice.', cause: 'Playback audio re-entered the microphone.', solution: 'Segmented vocalizations with on-device Silero VAD and integrated hardware AEC and WebRTC AEC3 native modules on iOS and Android to remove playback echo.', result: '' },
            },
            {
                roles: ['backend', 'tpm', 'fullstack', 'ai'],
                ko: { area: '백엔드', problem: 'AI 판정 서버를 API 서버와 어떤 방식으로 연결할지 정해야 했습니다.', cause: '판정 한 건에 수백 초가 걸릴 수 있고, 응답을 기다리는 gRPC 방식은 상대가 멈추면 실패해 사용자 데이터가 손실될 수 있었습니다.', solution: 'API 서버와 AI 서버 연결을 gRPC에서 SQS 큐로 바꾸고, FastAPI 기반 ai-api에 판별 모델을 통합해 ECS로 배포했습니다.', result: 'API 서버는 응답을 기다리지 않고, AI 서버가 멈춰도 작업이 큐에 남음' },
                en: { area: 'Backend', problem: 'We had to decide how to connect the AI judging server to the API server.', cause: 'A judgment could take hundreds of seconds, and request-response gRPC fails when the other side is down, risking user data loss.', solution: 'Replaced gRPC with an SQS queue between the API and AI servers, integrated the classifier into the FastAPI ai-api, and deployed it on ECS.', result: 'The API no longer waits for results, and jobs stay in the queue even if the AI server stops' },
            },
            {
                roles: ['pm', 'tpm'],
                ko: { area: '팀장, PM', problem: '3인 팀이 기획, 앱, 서버, AI를 함께 진행해야 했습니다.', cause: '', solution: '3인 팀 프로젝트 진행을 관리하고, 팀원과 AI 에이전트용 스킬, 규칙을 한 저장소로 통합해 Claude Code와 Codex가 같은 규칙으로 작업하게 했습니다. 모바일, API, 인프라 저장소별 AGENTS.md를 작성하고, 티켓 스킬로 기존 Jira 티켓과 중복을 확인한 뒤 생성하게 했습니다.', result: '' },
                en: { area: 'Lead / PM', problem: 'Three people had to run planning, app, server, and AI work together.', cause: '', solution: 'Managed the team’s progress and unified skills and rules for teammates and AI agents in one repository so Claude Code and Codex follow the same rules. Wrote AGENTS.md per mobile/API/infra repository and a ticket skill that checks existing Jira tickets for duplicates before creating one.', result: '' },
            },
            {
                roles: ['qa', 'tpm'],
                ko: { area: 'QA', problem: '일부 E2E 플로우가 간헐적으로 실패했습니다.', cause: 'google_apis 에뮬레이터 이미지에서 Firebase 초기화로 부팅이 늦어졌습니다.', solution: 'E2E는 화면, 절차만 확인하므로 Firebase가 필요 없다고 보고 기본 AOSP 이미지로 바꿔 통과 플로우를 5개 중 3개에서 5개로 늘렸습니다. PR 머지 전 Maestro를 자동 실행하고, EAS, GitHub Actions로 빌드해 TestFlight, Google Play로 배포했습니다.', result: '통과 플로우 5개 중 3개 → 5개' },
                en: { area: 'QA', problem: 'Some E2E flows failed intermittently.', cause: 'Firebase initialization slowed boot on the google_apis emulator image.', solution: 'Since E2E only checks screens and steps, switched to the plain AOSP image and raised passing flows from 3 to 5 of 5. Ran Maestro automatically before PR merges and shipped EAS/GitHub Actions builds to TestFlight and Google Play.', result: 'Passing flows went from 3 to 5 of 5' },
            },
            {
                roles: ['qa'],
                ko: { area: 'QA', problem: '앵무새 종 입력이 제대로 되지 않는다는 사용자 문의가 들어왔습니다.', cause: '', solution: '문의 내용을 바탕으로 실서비스에서 버그를 재현한 뒤 수정했습니다.', result: '' },
                en: { area: 'QA', problem: 'A user reported that parrot species input did not work.', cause: '', solution: 'Reproduced the bug in production from the report and fixed it.', result: '' },
            },
            {
                roles: ['fullstack'],
                ko: { area: '펫캠', problem: '서로 다른 네트워크에 있는 두 기기를 연결해야 했습니다.', cause: '', solution: 'WebRTC Viewer 화면을 개발하고 Cloudflare Realtime STUN/TURN 접속 정보 발급과 dev/prod 키 분리로 연결했습니다.', result: '' },
                en: { area: 'Pet camera', problem: 'Two devices on different networks had to connect.', cause: '', solution: 'Built the WebRTC viewer and connected devices with Cloudflare Realtime STUN/TURN credentials and separate dev/prod keys.', result: '' },
            },
            {
                roles: ['pm'],
                ko: { area: '마케팅, 분석', problem: '', cause: '', solution: '인스타그램, 스레드, X에 주간 카드뉴스와 이벤트를 게시해 팔로워 1,000명이 넘는 채널을 운영하고, GA4, Looker Studio 대시보드로 유입과 사용 흐름을 측정했습니다.', result: '팔로워 1,000명 이상 채널' },
                en: { area: 'Marketing & analytics', problem: '', cause: '', solution: 'Posted weekly card news and events on Instagram, Threads, and X, growing channels past 1,000 followers, and measured acquisition and usage with GA4 and Looker Studio.', result: 'Channels with 1,000+ followers' },
            },
        ],
    },
    {
        id: 'buddybird-api-java',
        sort: 202611.5,
        ko: {
            title: 'BuddyBird API Java 재구현',
            role: '개인 학습 프로젝트, 1인, 백엔드',
            period: '2026.10 ~ 2026.11',
            why: 'BuddyBird 실서비스 서버는 Python, FastAPI로 운영 중입니다. 같은 모바일 API를 Java와 Spring Boot로 다시 구현하는 개인 학습 저장소를 만들었습니다.',
            result: '',
            stack: 'Java 17, Spring Boot, Spring Data JPA, PostgreSQL, Spring Security (OAuth2 Resource Server), AWS SQS, S3, Firebase Admin, springdoc-openapi',
        },
        en: {
            title: 'BuddyBird API reimplemented in Java',
            role: 'Personal learning project, solo, backend',
            period: 'Oct – Nov 2026',
            why: 'The production BuddyBird server runs on Python and FastAPI. I reimplemented the same mobile API in Java and Spring Boot as a personal learning repository.',
            result: '',
            stack: 'Java 17, Spring Boot, Spring Data JPA, PostgreSQL, Spring Security (OAuth2 Resource Server), AWS SQS, S3, Firebase Admin, springdoc-openapi',
        },
        items: [
            { roles: ['backend'], ko: { area: 'API', problem: '', cause: '', solution: '로그인, 앵무새, 학습 세션, 녹음, 펫캠, 피드, 리더보드, 알림, 탈퇴 등 모바일 API를 Controller, Service, Repository 구조와 Spring Data JPA, PostgreSQL로 구현했습니다.', result: '' }, en: { area: 'API', problem: '', cause: '', solution: 'Implemented the mobile API (login, parrots, sessions, recordings, pet camera, feed, leaderboard, notifications, withdrawal) with controllers, services, repositories, Spring Data JPA, and PostgreSQL.', result: '' } },
            { roles: ['backend'], ko: { area: '중복 요청', problem: '앱이 재시도하면 같은 변경 요청이 두 번 처리될 수 있었습니다.', cause: '', solution: '사용자와 Idempotency-Key 조합에 잠금을 걸고, 요청 실행과 응답 기록을 한 트랜잭션(READ COMMITTED)으로 묶었습니다. 같은 키가 다시 오면 저장된 상태 코드와 응답을 그대로 돌려주고, 실패한 응답은 저장하지 않으며, DB 장애 때는 503을 돌려줍니다. 광고 이벤트 기록은 검사에서 뺐습니다.', result: '' }, en: { area: 'Duplicate requests', problem: 'App retries could apply the same change twice.', cause: '', solution: 'Locked on user + Idempotency-Key and wrapped execution and response recording in one READ COMMITTED transaction; repeated keys get the stored status and body, failures are not stored, DB errors return 503, and ad event logging is excluded.', result: '' } },
            { roles: ['backend'], ko: { area: '동시성', problem: '녹음 삭제와 순서 변경이 동시에 들어오면 데이터가 꼬일 수 있었습니다.', cause: '', solution: '단어 조회에 PESSIMISTIC_WRITE 잠금을 걸었습니다. 펫캠 영상 교체도 이전 파일 삭제 표시와 동시 요청을 막고, 파일 정리, 영상 교체 롤백, 동시성 테스트를 추가했습니다.', result: '파일 정리, 영상 교체 롤백, 동시성 테스트로 검증' }, en: { area: 'Concurrency', problem: 'Simultaneous recording deletes and reorders could corrupt data.', cause: '', solution: 'Added a PESSIMISTIC_WRITE lock on word lookups; pet camera video replacement marks the old file and blocks concurrent requests, with tests for cleanup, rollback, and concurrency.', result: 'Verified with cleanup, rollback, and concurrency tests' } },
            { roles: ['backend','qa'], ko: { area: '예외 처리', problem: '', cause: '', solution: '페이지 offset 정수 오버플로를 400 입력 오류로 처리하고, 공지 이미지 하나가 없어도 목록 조회가 멈추지 않게 했으며, 오류 응답에서 HTTP 헤더가 사라지지 않게 했습니다.', result: '' }, en: { area: 'Error handling', problem: '', cause: '', solution: 'Returned 400 for page offset overflow, kept announcement lists working when an image is missing, and preserved HTTP headers on error responses.', result: '' } },
            { roles: ['backend'], ko: { area: '비동기 처리', problem: '', cause: '', solution: 'SQS 큐 worker로 업로드 확정, 긴급 알림, 푸시 발송, 소리 판별 결과, 탈퇴 단계를 처리하고 재시도 대상을 다시 전달했습니다. PostgreSQL 통합 테스트로 최신 모바일 API의 권한과 중복 처리를 검증했습니다.', result: '' }, en: { area: 'Async work', problem: '', cause: '', solution: 'Processed upload confirmation, emergency alerts, push delivery, sound results, and withdrawal steps in SQS workers with redelivery, and verified permissions and duplicate handling with PostgreSQL integration tests.', result: '' } },
        ],
    },
    {
        id: 'pomopet',
        sort: 202608,
        link: 'https://github.com/kes02/Pomopet',
        ko: {
            title: 'Pomopet - macOS 메뉴바 포모도로 타이머',
            role: '개인 프로젝트, 1인, 기획, 개발, 배포',
            period: '2026.06 ~ 2026.08',
            why: '펫을 키우는 포모도로 앱은 많지만 대부분 정해진 고양이, 강아지 중에서 고르는 방식이었습니다. 좋아하는 캐릭터를 직접 올려 메뉴바에서 키우고, 공부하지 않으면 잠드는 방식으로 공부 동기를 만들고 싶었습니다.',
            result: 'v1.7.0까지 배포, Homebrew cask와 DMG로 설치, 무료, 오픈소스',
            stack: 'Swift, macOS 14+, Sparkle, Homebrew cask',
        },
        en: {
            title: 'Pomopet - macOS menu bar Pomodoro timer',
            role: 'Personal project, solo, planning, development, release',
            period: 'Jun – Aug 2026',
            why: 'Most pet Pomodoro apps let you pick from built-in cats and dogs. I wanted to raise a character you upload yourself in the menu bar, and have it fall asleep on days you do not study.',
            result: 'Released up to v1.7.0 via Homebrew cask and DMG, free and open source',
            stack: 'Swift, macOS 14+, Sparkle, Homebrew cask',
        },
        items: [
            { roles: ['pm','fullstack'], ko: { area: '기획', problem: '펫 포모도로 앱은 대부분 정해진 펫 중에서 고르는 방식이었습니다.', cause: '', solution: '올린 캐릭터 이미지를 도트로 변환해 펫으로 쓰고, 오늘 한 번도 집중하지 않으면 흑백으로 잠들게 해 연속 기록(스트릭)을 지키는 것이 공부 동기가 되게 했습니다.', result: '' }, en: { area: 'Planning', problem: 'Most pet Pomodoro apps offer only built-in pets.', cause: '', solution: 'Uploaded images become pixel pets that turn gray and sleep on days without focus, so keeping the streak drives studying.', result: '' } },
            { roles: ['fullstack','qa'], ko: { area: '기록 소실', problem: '저장해 둔 집중 기록이 사라졌습니다.', cause: '다른 앱이 공유 저장 파일(default.store)을 덮어썼습니다.', solution: 'SwiftData 저장소를 전용 경로로 분리하고, 기존 기록은 첫 실행 때 자동으로 옮기고, 저장 파일이 손상돼도 크래시 없이 실행되게 했습니다 (v1.3.1).', result: '' }, en: { area: 'Lost records', problem: 'Saved focus records disappeared.', cause: 'Another app overwrote the shared default.store file.', solution: 'Moved SwiftData to a dedicated path, migrated existing records on first launch, and kept the app running even with a corrupted store (v1.3.1).', result: '' } },
            { roles: ['fullstack','qa'], ko: { area: '기록 오류', problem: '집중 중에 타이머를 25분에서 50분으로 바꾸면 실제 25분이 50분으로 기록됐고, 메뉴바 창을 한 번도 열지 않고 시작한 세션은 저장되지 않았습니다.', cause: '두 번째 문제는 SwiftData 연결이 창을 열 때 이뤄졌기 때문입니다.', solution: '타이머 변경 시 기록 문제를 고치고(v1.7.0), SwiftData 연결을 앱 시작 시점으로 옮겨 세션이 저장되게 했습니다(v1.4.0).', result: '' }, en: { area: 'Wrong records', problem: 'Changing the timer from 25 to 50 minutes mid-focus logged 50 minutes, and sessions started without opening the popover were not saved.', cause: 'For the second, SwiftData connected only when the popover opened.', solution: 'Fixed recording on timer changes (v1.7.0) and connected SwiftData at launch so sessions save (v1.4.0).', result: '' } },
            { roles: ['pm','qa'], ko: { area: '사용 흐름', problem: '하루 목표 세션 수가 오히려 헷갈렸고, 작업 앱을 켰을 때 3초 카운트다운은 나중에 버튼을 누르기에 짧았습니다.', cause: '', solution: '하루 목표를 없애고 오늘 집중하면 펫이 깨어나게 바꿨습니다. 카운트다운을 5초로 늘리고, 5분 이상 집중했으면 중단해도 기록하며, 재시작 후에는 남은 시간부터 이어지게 했습니다. 집중 중 5분 넘게 입력이 없으면 중지할지 묻습니다.', result: '' }, en: { area: 'Usage flow', problem: 'Daily session goals confused users, and a 3-second countdown was too short to tap the Later button.', cause: '', solution: 'Removed daily goals so any focus wakes the pet, lengthened the countdown to 5 seconds, kept 5+ minute partial focus, resumed sessions after restart, and ask to stop after 5+ idle minutes.', result: '' } },
            { roles: ['tpm','pm'], ko: { area: '배포', problem: '', cause: '', solution: '릴리스 스크립트 하나로 DMG 빌드, GitHub Release, Sparkle appcast EdDSA 서명, Homebrew cask 갱신을 처리하고, 릴리스 태그를 main에 고정하는 브랜치 가드와 버전 검증, CODEOWNERS, SECURITY.md를 추가했습니다.', result: '' }, en: { area: 'Release', problem: '', cause: '', solution: 'One release script builds the DMG, publishes the GitHub Release, signs the Sparkle appcast with EdDSA, and updates the Homebrew cask, with a branch guard pinning tags to main, version checks, CODEOWNERS, and SECURITY.md.', result: '' } },
        ],
    },
    {
        id: 'ai-agent-workflow',
        sort: 202512,
        ko: {
            title: '기업용 AI Agent workflow 21종',
            role: '알고리즘랩스 사원, 1인, 기획, 개발',
            period: '2025.10 ~ 2025.12',
            why: '노코드 AI 플랫폼 ai-canvas.io에서 B2B 고객이 바로 쓸 수 있는 사내 업무 자동화 템플릿이 필요했습니다. 기업 업무를 요약, Q&A, 생성, 모니터링으로 나눠 21종의 AI Agent workflow를 기획하고 캔버스로 만들었습니다.',
            result: '기업용 템플릿 21종, 템플릿마다 핵심 기능과 기본 템플릿 2단계 구성, 10종은 바로 쓰는 애플리케이션으로 배포',
            stack: 'ai-canvas.io, 프롬프트 설계, LLM, STT, PDF 데이터, 웹 크롤링, 이메일 발송, 스케줄 실행',
        },
        en: {
            title: '21 AI Agent workflows for businesses',
            role: 'AlgorithmLabs staff, solo, planning, development',
            period: 'Oct – Dec 2025',
            why: 'ai-canvas.io needed ready-to-use automation templates for B2B customers. I grouped business work into summarizing, Q&A, generation, and monitoring, and planned and built 21 AI Agent workflows as canvases.',
            result: '21 templates, each in core-feature and basic-template versions; 10 deployed as ready-to-use applications',
            stack: 'ai-canvas.io, prompt design, LLM, STT, PDF data, web crawling, email, scheduled runs',
        },
        items: [
            { roles: ['pm','ai'], ko: { area: '요약형', problem: '', cause: '', solution: '정책, 시장 동향 요약, 회의 브리핑 요약(회의 음성 → STT → 요약 → 담당자 메일 발송), 영업성과 리포트, 리스크 리포트, 감사보고서 요약과 패턴 탐색, ESG 정책, 공시 분석 에이전트를 만들었습니다.', result: '' }, en: { area: 'Summaries', problem: '', cause: '', solution: 'Built agents for policy and market trends, meeting briefings (audio → STT → summary → email), sales reports, risk reports, audit report summaries and pattern search, and ESG disclosures.', result: '' } },
            { roles: ['pm','ai','fullstack'], ko: { area: 'Q&A 채팅형', problem: '', cause: '', solution: '내부규정, 복리후생 Q&A(PDF 규정집을 올리고 채팅으로 질문), 교육, 온보딩 코치, 자율점검 Q&A, 민원 FAQ 정리 에이전트를 채팅 화면으로 만들고, 대화 요약과 체크리스트를 함께 제공했습니다.', result: '' }, en: { area: 'Q&A chat', problem: '', cause: '', solution: 'Built chat agents for internal rules and benefits (upload a PDF rulebook and ask), onboarding coaching, self-inspection Q&A, and complaint FAQs, with conversation summaries and checklists.', result: '' } },
            { roles: ['pm','ai'], ko: { area: '생성, 모니터링형', problem: '', cause: '', solution: '영업멘트, 상담스크립트, 콘텐츠 초안, 상담요약 피드백 코치, 서비스 제안 분석, AI 서비스 벤치마크, 브랜드 모니터링, 금융시장 리스크 트래커(매일 오전 8시 30분 자동 실행)를 만들었습니다.', result: '' }, en: { area: 'Generation and monitoring', problem: '', cause: '', solution: 'Built agents for sales scripts, content drafts, consultation feedback, service proposal analysis, AI service benchmarks, brand monitoring, and a financial risk tracker that runs daily at 8:30 AM.', result: '' } },
            { roles: ['pm'], ko: { area: '템플릿 구조', problem: '', cause: '', solution: '고객이 단계별로 익히도록 각 템플릿을 핵심 기능과 기본 템플릿으로 나누고, 원하는 업무에 맞게 프롬프트를 고쳐 주는 커스터마이징 에이전트도 기획했습니다.', result: '' }, en: { area: 'Template structure', problem: '', cause: '', solution: 'Split each template into core-feature and basic versions so customers learn step by step, and planned a customizing agent that rewrites prompts for a given task.', result: '' } },
        ],
    },
    {
        id: 'teacher-agent',
        sort: 202511.5,
        ko: {
            title: '교사용 업무 경감 AI Agent workflow',
            role: '알고리즘랩스 사원, 1인, 기획, 개발',
            period: '2025.09 ~ 2025.12',
            why: '교사가 반복해서 쓰는 문서와 학생, 학부모 관리 업무를 줄이기 위해 학교 업무용 AI Agent workflow를 만들었습니다.',
            result: '교사용 템플릿 17종(템플릿 8종, 업무 경감 9종), 8종을 애플리케이션으로 배포',
            stack: 'ai-canvas.io, 프롬프트 설계, LLM, Google Sheets, Google Calendar, 이메일 발송, 스케줄 실행',
        },
        en: {
            title: 'AI Agent workflows that lighten teachers’ work',
            role: 'AlgorithmLabs staff, solo, planning, development',
            period: 'Sep – Dec 2025',
            why: 'Built AI Agent workflows for school work to cut teachers’ repetitive documents and student and parent management.',
            result: '17 teacher templates (8 templates, 9 workload reducers); 8 deployed as applications',
            stack: 'ai-canvas.io, prompt design, LLM, Google Sheets, Google Calendar, email, scheduled runs',
        },
        items: [
            { roles: ['pm','ai'], ko: { area: '문서 생성', problem: '', cause: '', solution: '세특(세부능력 및 특기사항) 자동 생성기, 가정통신문 작성, 교사 수업 계획서 작성, 회의록 요약, 다문화 가정을 위한 문자 템플릿 생성기를 만들었습니다.', result: '' }, en: { area: 'Document generation', problem: '', cause: '', solution: 'Built generators for student record comments, family newsletters, lesson plans, meeting minutes, and message templates for multicultural families.', result: '' } },
            { roles: ['pm','fullstack'], ko: { area: '학생, 학부모 관리', problem: '', cause: '', solution: '학부모 상담 일정을 구글 스프레드시트와 캘린더로 관리하고 상담 내용을 AI로 요약하는 흐름, 학생 성적 AI 분석, 학생 의견 창구(구글 시트를 매일 오전 3시에 자동 수집)를 만들었습니다.', result: '' }, en: { area: 'Student and parent management', problem: '', cause: '', solution: 'Built parent-meeting scheduling on Google Sheets and Calendar with AI summaries, student grade analysis, and a student feedback box that collects from Google Sheets daily at 3 AM.', result: '' } },
            { roles: ['pm','ai'], ko: { area: 'Q&A 채팅', problem: '', cause: '', solution: '학부모가 학교 규정집을 채팅으로 묻고 답을 얻는 학부모용 학교 규정집 QnA를 만들었습니다.', result: '' }, en: { area: 'Q&A chat', problem: '', cause: '', solution: 'Built a chat where parents ask questions about the school rulebook.', result: '' } },
            { roles: ['pm'], ko: { area: '템플릿 구조', problem: '', cause: '', solution: '처음 쓰는 교사도 따라오도록 템플릿을 핵심 기능, 기본 템플릿, 전문가 템플릿, 바로 사용하기 단계로 나눴습니다.', result: '' }, en: { area: 'Template structure', problem: '', cause: '', solution: 'Split templates into core feature, basic, expert, and ready-to-use levels so first-time teachers can follow along.', result: '' } },
        ],
    },
    {
        id: 'ai-education',
        images: [
            { src: '/portfolio/ai-education/calorie-lab.webp', ko: '칼로리 예측 실험실 도입 화면', en: 'Calorie prediction lab intro' },
            { src: '/portfolio/ai-education/solar-lab-canvas.webp', ko: '태양광 발전량 예측 실험실 (초급용)', en: 'Solar output prediction lab (beginner)' },
            { src: '/portfolio/ai-education/handwriting-lab-canvas.webp', ko: '손글씨 인식 실험실 (심화용)', en: 'Handwriting recognition lab (advanced)' },
        ],
        sort: 202511,
        ko: {
            title: '인공지능 공교육 콘텐츠 (AI 실험실 31종)',
            role: '알고리즘랩스 사원, 1인, 기획, 개발',
            period: '2025.10 ~ 2025.12',
            why: '학생들이 AI의 회귀와 분류 개념을 웹 환경에서 직접 실습할 수 있도록, ai-canvas.io 모델과 웹 화면을 결합한 실험실 콘텐츠를 만들었습니다.',
            result: '실험실 31종(초급용, 심화용), 2025년 하반기 교육 컨퍼런스 출품, 1개 시교육청과 수도권 대학교 1곳 교양과목의 공식 교육 도구로 채택',
            stack: 'ai-canvas.io, HTML, CSS, JavaScript, 회귀, 분류 모델',
        },
        en: {
            title: 'AI content for public education (31 AI labs)',
            role: 'AlgorithmLabs staff, solo, planning, development',
            period: 'Oct – Dec 2025',
            why: 'Built lab content that combines ai-canvas.io models with web screens so students can practice regression and classification in the browser.',
            result: '31 labs (beginner and advanced); shown at a 2025 education conference; adopted by a city education office and a university course',
            stack: 'ai-canvas.io, HTML, CSS, JavaScript, regression and classification models',
        },
        items: [
            { roles: ['ai','pm'], ko: { area: '회귀 실험실', problem: '', cause: '', solution: '키, 태양광 발전량, 음식 칼로리, 강수 확률, 온도에 따른 부피, 미래 인구와 기온, 시험 점수, 중고 가격, 유튜브 조회수, 작물 수확량, 해양 쓰레기양, 아이스크림 수요량 등을 예측하는 실습을 만들었습니다.', result: '' }, en: { area: 'Regression labs', problem: '', cause: '', solution: 'Built labs predicting height, solar output, calories, rain probability, volume by temperature, population and temperature, test scores, used prices, YouTube views, crop yield, marine litter, and ice cream demand.', result: '' } },
            { roles: ['ai','pm'], ko: { area: '분류 실험실', problem: '', cause: '', solution: '버섯 독성, 촌락과 도시, 손글씨, 성격 유형, 아이돌 포지션, 스팸 문자, 댓글, 재활용, 유물 시대, 번호판, 도형, 표정의 감정, 소리, 사람과 사물을 분류하는 실습을 만들었습니다.', result: '' }, en: { area: 'Classification labs', problem: '', cause: '', solution: 'Built labs classifying mushroom toxicity, rural vs urban areas, handwriting, personality types, idol positions, spam texts, comments, recycling, artifact eras, license plates, shapes, facial emotions, sounds, and people vs objects.', result: '' } },
            { roles: ['ai','fullstack'], ko: { area: '웹 화면', problem: '', cause: '', solution: 'HTML/CSS/JS 대시보드에서 스크립트로 데이터를 매칭하고 AI 결과를 실시간으로 보여주며, 실험마다 초급용과 심화용을 따로 만들었습니다.', result: '' }, en: { area: 'Web screens', problem: '', cause: '', solution: 'Matched data by script in HTML/CSS/JS dashboards, showed AI results in real time, and made beginner and advanced versions of each lab.', result: '' } },
            { roles: ['ai','pm'], ko: { area: '수업 설계', problem: '', cause: '', solution: '고교학점제 수업용 엔진 고장 예지 보전, 당뇨병 환자 예측, 교과 수업용 화풍 판독기를 만들었습니다.', result: '' }, en: { area: 'Class design', problem: '', cause: '', solution: 'Built engine failure prediction and diabetes prediction for the high school credit system, and an art-style classifier for subject classes.', result: '' } },
        ],
    },
    {
        id: 'univ-counseling',
        sort: 202510,
        ko: {
            title: '대학 상담 관리 시스템 (상담 채팅과 KPI 대시보드)',
            role: '알고리즘랩스 사원, 1인, 기획, 개발',
            period: '2025.09 ~ 2025.10',
            why: '대학에서 교수와 학생의 상담을 기록하고 상담 목표(KPI)를 관리할 수 있도록, 상담 채팅부터 AI 상담 분석 리포트, 관리자 대시보드까지 이어지는 시스템을 만들었습니다.',
            result: '학생 상담, 교수 상담, 총장 대시보드 3개 화면을 애플리케이션으로 배포',
            stack: 'ai-canvas.io, HTML, CSS, JavaScript, Firebase Realtime Database, STT, LLM',
        },
        en: {
            title: 'University counseling system (chat and KPI dashboards)',
            role: 'AlgorithmLabs staff, solo, planning, development',
            period: 'Sep – Oct 2025',
            why: 'Built a system for a university to record professor-student counseling and manage counseling KPIs, from counseling chat to AI analysis reports and admin dashboards.',
            result: 'Student, professor, and president dashboards deployed as three applications',
            stack: 'ai-canvas.io, HTML, CSS, JavaScript, Firebase Realtime Database, STT, LLM',
        },
        items: [
            { roles: ['fullstack','backend'], ko: { area: '상담 채팅', problem: '', cause: '', solution: '학생과 교수가 로그인(비밀번호)한 뒤 연결 가능한 채팅방 목록에서 들어가 상담하도록 Firebase Realtime Database로 실시간 채팅을 만들었습니다. 학생은 상담이 끝나면 만족도 조사를 제출하고 채팅을 종료합니다.', result: '' }, en: { area: 'Counseling chat', problem: '', cause: '', solution: 'Built real-time chat on Firebase Realtime Database where students and professors log in with a password and join rooms from a list; students submit a satisfaction survey when the session ends.', result: '' } },
            { roles: ['ai','fullstack'], ko: { area: '교수 화면', problem: '', cause: '', solution: '교수가 채팅방을 만들고, 대면 상담은 음성 인식(STT)으로 기록하며, 대화를 내려받아 AI 상담 분석 보고서를 만들고 만족도 조사를 요청하게 했습니다.', result: '' }, en: { area: 'Professor screen', problem: '', cause: '', solution: 'Professors create rooms, record in-person sessions with STT, download conversations to generate AI counseling reports, and request surveys.', result: '' } },
            { roles: ['pm','fullstack'], ko: { area: '관리자 대시보드', problem: '', cause: '', solution: '교수별 상담 통계, 상담 목표치(KPI) 설정, 상담 데이터 관리, 상담 채팅방 관리, 이메일 템플릿과 발송 스케줄러를 갖춘 관리자 대시보드를 만들었습니다.', result: '' }, en: { area: 'Admin dashboard', problem: '', cause: '', solution: 'Built an admin dashboard with per-professor statistics, KPI targets, counseling data and chat room management, and email templates with a send scheduler.', result: '' } },
        ],
    },
    {
        id: 'light-crm',
        sort: 202506,
        ko: {
            title: '소규모 기업을 위한 경량형 CRM',
            role: '개인 프로젝트, 1인, 기획, 디자인, 풀스택',
            period: '2025.02 ~ 2025.06',
            why: 'Salesforce, HubSpot, monday를 조사해 보니 개인, 소규모(1~5인) 영업팀에는 기능이 많았습니다. 고객사, 담당자, 영업, 접촉 이력, 일정만 담은 경량형 CRM을 만들었습니다.',
            result: '2025 한국컴퓨터종합학술대회(KCC) 발표',
            stack: 'React.js, Java 21, Spring Boot, Spring Security, JWT, JPA, MySQL, Spring Mail, AWS (EC2, RDS), Figma',
        },
        en: {
            title: 'Lightweight CRM for small businesses',
            role: 'Solo, planning, design, full-stack',
            period: 'Feb – Jun 2025',
            why: 'Salesforce, HubSpot, and monday carried more than a 1–5 person sales team needs, so I built a lightweight CRM covering companies, contacts, sales and contact history, and schedules.',
            result: 'Presented at Korea Computer Congress (KCC) 2025',
            stack: 'React.js, Java 21, Spring Boot, Spring Security, JWT, JPA, MySQL, Spring Mail, AWS (EC2, RDS), Figma',
        },
        items: [
            { roles: ['backend','fullstack'], ko: { area: '백엔드', problem: '여러 사용자가 같은 고객 데이터를 다뤄 접근 권한을 구분해야 했습니다.', cause: '', solution: 'Spring Security와 JWT로 인증하고, 계정별 Role로 조회 범위를 제한해 하위 권한 사용자가 Role을 바꾸지 못하게 했습니다. 사용자 목록에는 페이지네이션을 넣었습니다.', result: '' }, en: { area: 'Backend', problem: 'Several users handled the same customer data, so access had to be separated.', cause: '', solution: 'Authenticated with Spring Security and JWT, limited access with account roles, blocked lower roles from changing roles, and paginated the user list.', result: '' } },
            { roles: ['backend','qa'], ko: { area: '중복 수정', problem: '수정으로 이미 있는 이메일이나 고객사명으로 바꿀 수 있었습니다.', cause: '생성할 때만 중복을 검사하고 있었습니다.', solution: '수정에도 같은 존재 검사를 넣고 예외를 발생시켜 막았습니다 (PR #9).', result: '' }, en: { area: 'Duplicate updates', problem: 'Updates could change to an existing email or company name.', cause: 'Duplicates were checked only on create.', solution: 'Added the same existence check to updates and raised an exception (PR #9).', result: '' } },
            { roles: ['backend'], ko: { area: '이메일 알림', problem: '', cause: '', solution: '접촉 일정(contactAt)을 기준으로 매일 오전 8시에 당일 일정(고객사, 담당자 이름, 전화번호, 이메일, 컨택 유형, 메모)을 Spring Mail로 한 번에 보냅니다 (PR #10).', result: '' }, en: { area: 'Email alerts', problem: '', cause: '', solution: 'Every day at 8 AM, sends the day’s contacts (company, contact name, phone, email, type, notes) based on contactAt with Spring Mail (PR #10).', result: '' } },
            { roles: ['backend','fullstack'], ko: { area: 'API 정리', problem: '상세 수정 화면의 조회 요청이 불안정했습니다.', cause: 'GET 요청에 RequestBody를 쓰고 있었습니다.', solution: '조회 API를 POST로 바꾸고, 상세 수정에 필요한 id를 응답 DTO에 추가했습니다 (PR #8).', result: '' }, en: { area: 'API cleanup', problem: 'Lookups for the edit page were unreliable.', cause: 'They sent a request body with GET.', solution: 'Moved those lookups to POST and added the ids the edit page needed to response DTOs (PR #8).', result: '' } },
            { roles: ['fullstack','pm'], ko: { area: '기획, 프론트엔드', problem: '', cause: '', solution: 'Figma로 화면을 설계하고 React.js로 목록에서 항목을 고르면 연결된 상세 정보를 슬라이드 패널로 보여주게 했습니다. MySQL DB를 설계해 AWS EC2, RDS에 배포했습니다.', result: '' }, en: { area: 'Planning & frontend', problem: '', cause: '', solution: 'Designed screens in Figma, built a React.js slide-out detail panel, and deployed the MySQL-backed service on AWS EC2 and RDS.', result: '' } },
        ],
    },
    {
        id: 'boj-fetch',
        sort: 202604,
        link: 'https://github.com/kes02/js-boj-fetch',
        images: [
            { src: '/portfolio/boj-fetch/picker.webp', ko: '문제 출제 화면 (BOJ ID 관리, 문제 출제 조건 설정, 정기 구독 신청하기)', en: 'Problem picker (BOJ ID list, conditions, subscribe button)' },
            { src: '/portfolio/boj-fetch/results.webp', ko: '조건에 맞는 문제 출제 결과 (난이도, 기준, 언어, 알고리즘 태그)', en: 'Problems matching the conditions (difficulty, sort, language, algorithm tags)' },
            { src: '/portfolio/boj-fetch/subscribe.webp', ko: '알고리즘 문제 정기 구독 (발송 주기, 발송 시간, Solved.ac 태그 자동완성)', en: 'Subscription form (frequency, send time, Solved.ac tag autocomplete)' },
            { src: '/portfolio/boj-fetch/daily-mail.webp', ko: 'GitHub Actions가 정해진 시간에 보내는 오늘의 추천 문제 메일', en: 'Daily recommendation email sent on schedule by GitHub Actions' },
            { src: '/portfolio/boj-fetch/email-confirm.webp', ko: '구독 이메일 인증 (인증이 끝나야 DB에 반영)', en: 'Email confirmation before the subscription is saved' },
        ],
        ko: {
            title: 'js-boj-fetch - 백준 문제 추천, 메일 구독 서비스',
            role: '개인 프로젝트, 1인, 기획, 개발',
            period: '2025.12 ~ 2026.04',
            why: '코테 스터디를 하며 문제를 고르는 데 오래 걸렸고, 스터디원이 어떤 문제를 풀었는지 일일이 확인하기 번거로웠습니다. 백준 아이디만으로 스터디원이 풀지 않은 문제를 조건에 맞게 무작위로 출제하는 웹을 만들고, 이후 메일 구독 기능까지 붙였습니다.',
            result: '백준 서비스 종료 소식과 로그인 502 오류가 이어져 2026.04 서비스 종료',
            stack: 'HTML, JavaScript, Tailwind CSS, solved.ac API, Supabase, GitHub Actions, GitHub Pages, Vercel Serverless Functions',
        },
        en: {
            title: 'js-boj-fetch - Baekjoon problem recommender and mail subscription',
            role: 'Personal project, solo, planning, development',
            period: 'Dec 2025 – Apr 2026',
            why: 'Picking problems for my coding-test study took long, and checking who had solved what was tedious. I built a site that randomly picks problems nobody in the group has solved, then added mail subscriptions.',
            result: 'Shut down in Apr 2026 after Baekjoon announced its closure and logins started returning 502',
            stack: 'HTML, JavaScript, Tailwind CSS, solved.ac API, Supabase, GitHub Actions, GitHub Pages, Vercel Serverless Functions',
        },
        items: [
            { roles: ['fullstack','pm'], ko: { area: '출제', problem: '스터디 문제를 고르는 데 오래 걸리고 누가 어떤 문제를 풀었는지 확인하기 번거로웠습니다.', cause: '', solution: '스터디원 백준 아이디를 브라우저 localStorage에 등록하고, 이미 푼 문제를 뺀 뒤 난이도, 정렬, 언어, 알고리즘 태그(AND/OR), 문제 수를 조합해 출제했습니다.', result: '' }, en: { area: 'Problem picking', problem: 'Picking problems took long and checking who solved what was tedious.', cause: '', solution: 'Stored member IDs in localStorage and picked unsolved problems by tier, sort, language, tags (AND/OR), and count.', result: '' } },
            { roles: ['fullstack','backend','pm'], ko: { area: '메일 구독', problem: '사용자가 매번 사이트에 들어와 문제를 확인해야 했습니다.', cause: '', solution: '백엔드 서버 없이 Supabase와 GitHub Actions로 구독 기능을 만들었습니다. 난이도, 태그(자동완성), 발송 주기(매일, 매주, 매월)를 고르면 정해진 시간에 조건에 맞는 문제를 카드 형태 메일로 보냅니다.', result: '' }, en: { area: 'Mail subscription', problem: 'Users had to visit the site every time to get problems.', cause: '', solution: 'Built subscriptions without a backend server using Supabase and GitHub Actions; users choose tier, tags (autocomplete), and frequency, and get problem cards by mail.', result: '' } },
            { roles: ['backend','tpm'], ko: { area: '발송 시각', problem: '9시로 설정해도 메일이 늦게 나갔습니다.', cause: 'GitHub Actions cron은 서버 상황에 따라 15~20분씩 늦게 돌 수 있습니다.', solution: '지금이 9시인가를 확인하는 대신 DB에 last_sent_date 열을 두고 발송 상태로 관리했습니다.', result: '' }, en: { area: 'Send time', problem: 'Mail went out late even when scheduled for 9 AM.', cause: 'GitHub Actions cron can run 15–20 minutes late.', solution: 'Tracked send state with a last_sent_date column instead of checking the clock.', result: '' } },
            { roles: ['backend','qa'], ko: { area: '인증 메일', problem: '테스트 중 429 오류가 났습니다.', cause: 'Supabase 무료 플랜의 인증 메일 발송 제한이 빠듯했습니다.', solution: 'Confirm Email 설정을 조절하고, 외부 SMTP(Resend 등) 연결을 검토했습니다.', result: '' }, en: { area: 'Confirmation mail', problem: 'Testing hit 429 errors.', cause: 'Supabase free tier rate-limits auth emails.', solution: 'Adjusted Confirm Email settings and evaluated an external SMTP such as Resend.', result: '' } },
            { roles: ['backend','qa'], ko: { area: '이메일 검증', problem: '자기 이메일이 아니거나 없는 이메일이 등록될 수 있었습니다.', cause: '', solution: '이메일 인증을 마쳐야 DB에 등록하고, 구독 내용을 바꿀 때도 인증 후에 반영되게 했습니다.', result: '' }, en: { area: 'Email verification', problem: 'Wrong or nonexistent emails could be registered.', cause: '', solution: 'Saved subscriptions only after email verification, including changes.', result: '' } },
        ],
    },
    {
        id: 'time-mirror',
        sort: 202606.2,
        link: 'https://github.com/kes02/time-mirror',
        ko: {
            title: '플랜핏 - 계획과 실제를 비교하는 PWA',
            role: '개인 프로젝트, 1인, 기획, 개발',
            period: '2026.06',
            why: '친구가 계획 앱을 쓰면서, 처음 세운 계획이 얼마나 지켜졌고 무엇이 바뀌었는지도 기록하고 싶다고 했습니다. 계획을 등록하고 바뀐 계획과 비교하는 웹을 만들었습니다.',
            result: '',
            stack: 'JavaScript, PWA, Vercel',
        },
        en: {
            title: 'PlanFit - PWA comparing plans with what happened',
            role: 'Personal project, solo, planning, development',
            period: 'Jun 2026',
            why: 'A friend wanted to record how well original plans held and what changed. I built a web app to register plans and compare them with revised ones.',
            result: '',
            stack: 'JavaScript, PWA, Vercel',
        },
        items: [
            { roles: ['fullstack','pm'], ko: { area: '배포 방식', problem: '', cause: '', solution: '앱스토어를 거치지 않고 홈 화면에 설치해 앱처럼 쓰도록 PWA로 만들었습니다.', result: '' }, en: { area: 'Distribution', problem: '', cause: '', solution: 'Built as a PWA so it installs to the home screen without an app store.', result: '' } },
            { roles: ['fullstack','pm'], ko: { area: '저장 구조', problem: '', cause: '', solution: '로그인 기능을 가진 계획 앱은 이미 많아서 회원가입 없이 기기에 저장하게 했습니다.', result: '' }, en: { area: 'Storage', problem: '', cause: '', solution: 'Since many planners already offer accounts, data stays on the device without sign-up.', result: '' } },
        ],
    },
    {
        id: 'random-date',
        sort: 202604.5,
        link: 'https://random-place-jade.vercel.app/',
        images: [
            { src: '/portfolio/random-date/line-picker.webp', ko: '랜덤 호선 뽑기 (수도권, 부산, 대구)', en: 'Random subway line picker (Seoul area, Busan, Daegu)' },
            { src: '/portfolio/random-date/station-picker.webp', ko: '랜덤 역 뽑기 (서울, 수도권, 부산, 대구, 대전)', en: 'Random station picker (Seoul, Seoul area, Busan, Daegu, Daejeon)' },
            { src: '/portfolio/random-date/activity-picker.webp', ko: '랜덤 할 일 뽑기 (음식, 활동, 직접 입력 최대 10개)', en: 'Random activity picker (food, activities, up to 10 custom entries)' },
        ],
        ko: {
            title: '랜덤 데이트 - 지하철, 역, 할 일 랜덤 뽑기',
            role: '개인 프로젝트, 1인, 기획, 개발',
            period: '2026.04',
            why: '놀러 갈 곳을 정하기 어렵고, 카카오 사다리타기나 룰렛은 항목을 쓰기 번거롭고 결과를 캡처해 공유하기 피곤했습니다. 노선, 역, 할 일 순서로 고르는 랜덤 데이트 흐름을 웹으로 만들었습니다.',
            result: '',
            stack: 'lovable, Gemini, Vercel',
        },
        en: {
            title: 'Random Date - random subway line, station, and activity picker',
            role: 'Personal project, solo, planning, development',
            period: 'Apr 2026',
            why: 'Choosing where to go was hard, and roulette tools were tedious to fill in and share. I built the line, station, activity flow as a web app.',
            result: '',
            stack: 'lovable, Gemini, Vercel',
        },
        items: [
            { roles: ['pm','fullstack'], ko: { area: '기능', problem: '', cause: '', solution: '수도권, 대전, 대구, 부산 지하철 노선 뽑기, 역 뽑기, 할 일 뽑기를 제공하고, 서울만 뽑을지 수도권 전체를 뽑을지 고르게 했습니다. 모바일 스크롤 부담을 줄이려고 접었다 펴는 구조로 만들었습니다.', result: '' }, en: { area: 'Features', problem: '', cause: '', solution: 'Picks subway lines (Seoul area, Daejeon, Daegu, Busan), stations, and activities, with a Seoul-only option and a collapsible mobile layout.', result: '' } },
            { roles: ['fullstack'], ko: { area: '개발', problem: 'lovable 무료 플랜은 크레딧이 빨리 떨어지고 코드를 직접 고칠 수 없었습니다.', cause: '', solution: 'lovable과 Gemini로 만든 코드를 GitHub에 올려 직접 수정하며 개발했습니다.', result: '' }, en: { area: 'Development', problem: 'lovable’s free plan ran out of credits and did not allow code edits.', cause: '', solution: 'Exported the generated code to GitHub and continued editing it myself.', result: '' } },
        ],
    },
    {
        id: 'gpt-excel',
        sort: 202402,
        ko: {
            title: 'GPT API로 엑셀 설명 열 자동 생성',
            role: '개인 프로젝트, 1인, 개발',
            period: '2024.02',
            why: '엑셀의 행마다 설명 글을 붙이는 작업을 GPT API로 자동화했습니다.',
            result: '',
            stack: 'Python, OpenAI API, pandas',
        },
        en: {
            title: 'Excel description column with the GPT API',
            role: 'Personal project, solo, development',
            period: 'Feb 2024',
            why: 'Automated writing a description for every Excel row with the GPT API.',
            result: '',
            stack: 'Python, OpenAI API, pandas',
        },
        items: [
            { roles: ['ai'], ko: { area: '개발', problem: '', cause: '', solution: 'pandas로 엑셀을 읽어 description 열을 만들고, 행마다 GPT API 답변을 채워 새 엑셀로 저장했습니다.', result: '' }, en: { area: 'Development', problem: '', cause: '', solution: 'Read Excel with pandas, filled a new description column row by row with GPT answers, and saved a new file.', result: '' } },
        ],
    },
    {
        id: 'telegram-bot',
        sort: 202307,
        link: 'https://github.com/kes02/telegram_bot',
        ko: {
            title: '학교 공지사항 알림 봇',
            role: '개인 프로젝트, 1인, 개발',
            period: '2023.02 ~ 2023.07',
            why: '기존 공지 알림 봇은 정해진 시간에 모든 공지를 보내 줘서, 원하는 공지만 알림으로 받고 싶었습니다.',
            result: '',
            stack: 'Python, discord.py, BeautifulSoup, Node.js, Telegram Bot API',
        },
        en: {
            title: 'School notice alert bot',
            role: 'Personal project, solo, development',
            period: 'Feb – Jul 2023',
            why: 'The existing notice bot sent every notice on a schedule; I wanted alerts only for notices I cared about.',
            result: '',
            stack: 'Python, discord.py, BeautifulSoup, Node.js, Telegram Bot API',
        },
        items: [
            { roles: ['backend'], ko: { area: '플랫폼 변경', problem: '디스코드 봇으로 만들었더니 정해진 시간마다 알림을 보내기에 맞지 않았고, 공지가 표 형태라 알림에 빈 줄이 많이 섞였습니다.', cause: '', solution: '텔레그램 봇으로 바꿔 Node.js로 다시 만들었습니다.', result: '' }, en: { area: 'Platform switch', problem: 'A Discord bot did not suit scheduled alerts, and table-based notices produced messages full of blank lines.', cause: '', solution: 'Rebuilt it as a Telegram bot in Node.js.', result: '' } },
            { roles: ['backend'], ko: { area: '크롤링', problem: '학교 사이트가 크롤링을 막고 있었습니다.', cause: '', solution: '요청 헤더를 넣어 공지 목록을 가져왔습니다.', result: '' }, en: { area: 'Crawling', problem: 'The school site blocked crawlers.', cause: '', solution: 'Added request headers to fetch the notice list.', result: '' } },
        ],
    },
    {
        id: 'mini-crm',
        sort: 202408,
        pdf: { ko: '/portfolio/minicrm/Portfolio_MiniCRM.pdf?v=20261205', en: '/portfolio/minicrm/MiniCRM_Portfolio_EN.pdf?v=20261205' },
        ko: {
            title: '카카오 알림톡 연동 Mini-CRM',
            role: '알고리즘랩스 인턴, 1인, 기획, 개발',
            period: '2024.06 ~ 2024.08',
            why: '내부 영업관리팀은 외부 영업 인원을 전화로 관리하느라 하루 5시간 이상을 썼고, 기존 CRM은 복잡해 이용량이 줄고 있었습니다. 회사에서 쓰던 CRM 솔루션을 대체할 시스템을 맡았습니다.',
            result: '영업 인원 관리 시간 하루 5시간 이상 → 2~3시간 (반복 업무 50% 이상 단축), 영업팀에서 "기존 CRM보다 간단하고 직관적"이라는 평가',
            stack: 'Google Apps Script, Google Sheets, HTML, 카카오 알림톡 API',
        },
        en: {
            title: 'Mini-CRM with KakaoTalk notifications',
            role: 'AlgorithmLabs intern, solo, planning, development',
            period: 'Jun – Aug 2024',
            why: 'The sales management team spent 5+ hours a day managing field sales staff by phone, and the existing CRM was complex and used less and less. I was asked to build a replacement.',
            result: 'Daily management time cut from 5+ hours to 2–3 hours (50%+ less repetitive work), sales team found it simpler and more intuitive than the old CRM',
            stack: 'Google Apps Script, Google Sheets, HTML, KakaoTalk notification API',
        },
        items: [
            { roles: ['pm', 'tpm'], ko: { area: '기획', problem: '폼과 카카오 알림톡을 함께 쓸 수 있는 CRM이 필요했습니다.', cause: '조사한 CRM 솔루션 5~10곳에는 알림톡 기능이 없었고, 2곳은 따로 개발해 주겠다는 답이었습니다.', solution: '0원에 가까운 비용으로 폼과 알림톡을 함께 쓰도록, Apps Script로 시트 메뉴에서 카카오 알림톡(영업, 일정, 미팅 알림)을 보내는 기능을 만들었습니다.', result: '영업 인원 관리 시간 하루 5시간 이상 → 2~3시간 (반복 업무 50% 이상 단축)' }, en: { area: 'Planning', problem: 'The team needed a CRM with both forms and KakaoTalk notifications.', cause: 'None of 5–10 CRM products researched had KakaoTalk notifications; two offered to build it separately.', solution: 'To get forms and notifications at near-zero cost, built a sheet menu in Apps Script that sends KakaoTalk notifications for sales, schedules, and meetings.', result: 'Daily management time cut from 5+ hours to 2–3 hours (50%+ less repetitive work)' } },
            { roles: ['tpm', 'backend', 'fullstack'], ko: { area: '설계', problem: '인턴이 끝난 뒤에도 회사에서 유지보수할 수 있어야 했습니다.', cause: '처음 계획한 AWS 서버는 개발자가 없으면 유지보수가 어렵다는 피드백을 받았습니다.', solution: '개발자가 아니어도 유지보수할 수 있도록 구글 스프레드시트를 DB로 쓰고, Apps Script로 HTML 폼을 만들고 기능별로 파일을 나눴습니다.', result: '' }, en: { area: 'Architecture', problem: 'The company had to maintain it after the internship.', cause: 'Feedback said the planned AWS server could not be maintained without a developer.', solution: 'Used Google Sheets as the database so non-developers can maintain it, built HTML forms in Apps Script, and split files by feature.', result: '' } },
            { roles: ['fullstack', 'pm', 'qa'], ko: { area: '폼 화면', problem: '사용자 연령대가 높았고, 폼을 낼 때 자신의 정보를 미리 볼 수 있어야 했습니다.', cause: '', solution: '글자 크기를 키우고, 고객 ID와 브랜치 ID를 매핑해 링크마다 맞춤 정보를 보여주는 HTML 폼을 만들었습니다.', result: '' }, en: { area: 'Form UI', problem: 'Users were older and needed to see their own information when submitting.', cause: '', solution: 'Enlarged the type and mapped customer and branch IDs so each link shows a personalized HTML form.', result: '' } },
            { roles: ['backend'], ko: { area: '데이터', problem: '제출된 폼을 매번 확인해 고객 데이터에 옮겨야 했습니다.', cause: '', solution: '폼을 제출하면 고객 ID별로 고객 데이터가 자동 업데이트되게 했습니다.', result: '폼을 매번 확인하는 수고를 덜고, 오류가 있을 때만 사람이 확인' }, en: { area: 'Data', problem: 'Every submitted form had to be checked and copied into customer data.', cause: '', solution: 'Form submissions now update the customer record by customer ID automatically.', result: 'No more checking every form; people step in only on errors' } },
        ],
    },
    {
        id: 'recording-module',
        sort: 202407,
        ko: {
            title: 'React.js 화면/음성 녹화 모듈 개발',
            role: '알고리즘랩스 인턴, 1인, 프론트엔드',
            period: '2024.07',
            why: '회사가 사용을 권하던 외부 화면 녹화 서비스에 유료 광고 문제가 있었고, 사용자마다 다른 이슈가 자주 생겨 일일이 대응하기 어려웠습니다. 자사 녹화 모듈로 바꾸는 개발을 맡았습니다.',
            result: '예상 1주 개발을 4일 만에 완료, 개발팀에 인수인계 후 회사 시스템에 반영, 외부 녹화 서비스를 자사 모듈로 교체',
            stack: 'React.js, HTML, MediaStream API',
        },
        en: {
            title: 'React.js screen and voice recording module',
            role: 'AlgorithmLabs intern, solo, frontend',
            period: 'Jul 2024',
            why: 'The external screen recorder the company recommended showed paid ads and produced different issues for each user, which the company could not handle one by one. I built an in-house replacement.',
            result: 'Finished a one-week estimate in 4 days, handed over to the dev team and shipped in the company system, replacing the external recorder',
            stack: 'React.js, HTML, MediaStream API',
        },
        items: [
            { roles: ['fullstack', 'tpm'], ko: { area: '개발', problem: '회사가 권하던 외부 녹화 서비스에 유료 광고 문제와 사용자별 이슈가 있었습니다.', cause: '', solution: '예제가 많고 다른 개발자들이 자주 쓰는 MediaStream API를 골라 React.js로 화면, 얼굴(캠), 목소리 녹화와 녹화 영상 다운로드를 구현했습니다.', result: '예상 1주 개발을 4일 만에 완료, 개발팀 인수인계 후 회사 시스템에 반영' }, en: { area: 'Development', problem: 'The external recorder the company recommended had paid ads and per-user issues.', cause: '', solution: 'Chose the well-documented MediaStream API and built screen, webcam, and voice recording with download in React.js.', result: 'Finished a one-week estimate in 4 days; handed over and shipped in the company system' } },
            { roles: ['qa', 'fullstack'], ko: { area: '오디오', problem: '화면 녹화와 캠 녹화를 함께 할 때 마이크가 동시에 입력됐습니다.', cause: '', solution: 'audioPlay 태그로 입력을 제어해 해결했습니다.', result: '' }, en: { area: 'Audio', problem: 'Recording the screen and webcam together captured the microphone twice.', cause: '', solution: 'Controlled the input with the audioPlay tag.', result: '' } },
            { roles: ['qa'], ko: { area: '파일 형식', problem: '영상이 webm으로 저장됐습니다.', cause: 'mp4로 저장하면 재생되지 않았고, 코덱 변환은 파일 크기에 따라 오래 걸렸습니다.', solution: 'webm 형식을 그대로 쓰기로 결정했습니다.', result: '' }, en: { area: 'File format', problem: 'Videos were saved as webm.', cause: 'Saving as mp4 produced unplayable files, and codec conversion was slow for large files.', solution: 'Decided to keep webm.', result: '' } },
        ],
    },
    {
        id: 'distrip',
        sort: 202404,
        ko: {
            title: 'Distrip - 사진으로 찾는 여행지',
            role: '직접 팀원을 모은 사이드 프로젝트, 3인 팀, 백엔드 전담',
            period: '2024.01 ~ 2024.04',
            why: '여행지를 정하지 못한 사용자가 사진을 넘겨 보며 장소를 발견하고 저장하도록 만든 웹 서비스입니다.',
            result: '',
            stack: 'Java, Spring Boot, MySQL, AWS (EC2, RDS)',
        },
        en: {
            title: 'Distrip - Discover destinations through photos',
            role: 'Side project with a team I recruited, team of 3, sole backend developer',
            period: 'Jan – Apr 2024',
            why: 'A web service where undecided travelers browse photos to discover and save places.',
            result: '',
            stack: 'Java, Spring Boot, MySQL, AWS (EC2, RDS)',
        },
        items: [
            { roles: ['backend'], ko: { area: '백엔드', problem: '다시 방문한 사용자에게 같은 사진이 반복됐습니다.', cause: '관광지 데이터가 약 1,000건으로 제한돼 있었습니다.', solution: '미리 섞은 사진 목록과 로그인 사용자의 마지막 조회 위치를 저장해 다음 사진부터 보여주게 했습니다.', result: '' }, en: { area: 'Backend', problem: 'Returning users saw the same photos again.', cause: 'The data set was limited to about 1,000 places.', solution: 'Stored a shuffled order and each signed-in user’s last index so browsing resumes at the next photo.', result: '' } },
            { roles: ['backend'], ko: { area: '데이터', problem: '', cause: '', solution: '한국관광공사 관광지 데이터 약 1,000건을 수집, 전처리해 AWS RDS에서 운영했습니다.', result: '' }, en: { area: 'Data', problem: '', cause: '', solution: 'Collected and cleaned ~1,000 Korea Tourism Organization records and ran them on AWS RDS.', result: '' } },
        ],
    },
    {
        id: 'alledin',
        sort: 202311,
        ko: {
            title: 'Alledin - 나만의 알레르기 비서',
            role: '아주대학교 파란학기(학생 자기 주도 프로젝트), 4인 팀, 백엔드',
            period: '2023.05 ~ 2023.11',
            why: '업체마다 메뉴별 알레르기 정보가 흩어져 있어, 알레르기가 있는 사람은 업체에 전화하거나 직접 확인해야 했습니다. 내 알레르기 정보를 저장해 두고 메뉴를 고를 때 바로 비교하는 앱을 만들었습니다.',
            result: '',
            stack: 'Java 17, Spring Boot, MySQL, AWS (EC2, RDS), Python, Figma',
        },
        en: {
            title: 'Alledin - A personal allergy guide',
            role: 'Ajou University Paran Semester (student-led project), team of 4, backend',
            period: 'May – Nov 2023',
            why: 'Allergen data per menu was scattered across companies, so people with allergies had to call or check in person. We built an app that saves your allergies and compares them while you choose a menu.',
            result: '',
            stack: 'Java 17, Spring Boot, MySQL, AWS (EC2, RDS), Python, Figma',
        },
        items: [
            { roles: ['backend', 'fullstack', 'qa'], ko: { area: '백엔드', problem: '식당 검색 1회에 약 1분이 걸렸습니다.', cause: '메뉴마다 사용자 알레르기 정보를 다시 읽는 반복 조회가 있었습니다.', solution: '알레르기 정보를 처음에 한 번만 조회해 식당, 메뉴 비교에 재사용하도록 Service 로직을 바꿔 불필요한 DB 왕복을 줄였습니다. 예외 응답은 Exception Enum으로 통일했습니다.', result: '불필요한 DB 왕복을 줄여 검색 지연 해결' }, en: { area: 'Backend', problem: 'Each restaurant search took about a minute.', cause: 'Allergies were re-read from the database for every menu item.', solution: 'Loaded allergies once and reused them in the service layer, cutting redundant DB round trips. Standardized error responses with an Exception Enum.', result: 'Removed redundant DB round trips and fixed the search delay' } },
            { roles: ['backend', 'pm', 'tpm'], ko: { area: '데이터', problem: '업체별 메뉴 알레르기 데이터가 없었습니다.', cause: '식약처에 요청했지만 수집 의무가 없어 보유 데이터가 없다는 답을 받았습니다.', solution: '배달의민족, 본죽 등 업체 대표 이메일로 대학생 팀의 비영리 목적 수집임을 설명해 데이터를 직접 받았고, 가맹점 100개 이상 프랜차이즈 약 1만 건을 Python, 스프레드시트로 정리해 AWS RDS에서 관리했습니다.', result: '가맹점 100개 이상 프랜차이즈 약 1만 건 확보, AWS RDS에서 관리' }, en: { area: 'Data', problem: 'There was no per-company menu allergen data.', cause: 'The food safety ministry had none because collection was not mandatory.', solution: 'Emailed companies such as Baemin and Bonjuk explaining our non-profit student project, received data directly, and cleaned ~10,000 records from franchises with 100+ branches in Python and spreadsheets for AWS RDS.', result: '~10,000 records from franchises with 100+ branches, managed in AWS RDS' } },
            { roles: ['pm'], ko: { area: '기획', problem: '', cause: '', solution: '네이버, 카카오 지도 서비스 디자인을 조사하고 Figma로 초기 MVP 와이어프레임을 설계했습니다.', result: '' }, en: { area: 'Planning', problem: '', cause: '', solution: 'Researched Naver and Kakao map designs and drew the MVP wireframes in Figma.', result: '' } },
        ],
    },
    {
        id: 'iot-raspberrypi',
        images: [
            { src: '/portfolio/iot-raspberrypi/raspberrypi-setup.webp', ko: '초음파 센서, LCD, 모터를 연결한 라즈베리파이 (2022.12)', en: 'Raspberry Pi with ultrasonic sensor, LCD, and motor (Dec 2022)' },
            { src: '/portfolio/iot-raspberrypi/sensors-wiring.webp', ko: '라즈베리파이와 압력센서 배선 (2022.12)', en: 'Raspberry Pi and pressure sensor wiring (Dec 2022)' },
            { src: '/portfolio/iot-raspberrypi/space-model.webp', ko: '스티로폼으로 만든 무인 공간 모형 (2022.12)', en: 'Styrofoam model of the unattended space (Dec 2022)' },
        ],
        sort: 202212,
        ko: {
            title: '무인 공간 인원수 기반 환기, 인원수 알림 시스템',
            role: '시스템 프로그래밍 및 실습 3인 팀, 센서 제어, 소켓 통신',
            period: '2022.10 ~ 2022.12',
            why: '무인 공간의 인원수를 집계해 환기하고 인원수를 알려주는 라즈베리파이 기반 IoT 시스템입니다.',
            result: '',
            stack: 'C, Raspberry Pi 3대, 압력센서, 초음파 센서, 소켓 통신',
        },
        en: {
            title: 'Occupancy-based ventilation and alert system',
            role: 'Systems Programming course, team of 3, sensors, sockets',
            period: 'Oct – Dec 2022',
            why: 'A Raspberry Pi IoT system that counts people in an unattended space to drive ventilation and report occupancy.',
            result: '',
            stack: 'C, 3 Raspberry Pis, pressure sensors, ultrasonic sensors, sockets',
        },
        items: [
            { roles: ['backend'], ko: { area: '센서 제어', problem: '', cause: '', solution: 'C로 GPIO 센서 제어 코드를 작성하고, 좌석 압력센서와 출입구 초음파 센서의 이중 구조로 인원을 집계했습니다.', result: '' }, en: { area: 'Sensors', problem: '', cause: '', solution: 'Wrote GPIO sensor code in C and counted people with seat pressure sensors plus doorway ultrasonic sensors.', result: '' } },
            { roles: ['backend'], ko: { area: '소켓 통신', problem: '', cause: '', solution: '클라이언트와 서버를 소켓으로 연결하고 포트포워딩으로 외부 기기에서 인원수를 확인하게 했습니다.', result: '' }, en: { area: 'Networking', problem: '', cause: '', solution: 'Connected client and server over sockets and used port forwarding so external devices can read the count.', result: '' } },
        ],
    },
    {
        id: 'robot-rapid',
        links: [
            { href: 'https://www.irobotnews.com/news/articleView.html?idxno=14728', ko: '로봇신문 2018-08-16: 제2회 한국창의코딩대회 축구 오픈+L/W 연구일지상 래피드 팀', en: 'Robot Newspaper, Aug 16 2018: RAPID wins the research journal award, Soccer Open+L/W, 2nd Korea Creative Coding Contest' },
            { href: 'https://robocupkorea.org/info/history', ko: '한국로보컵협회 연혁: 제2회 한국창의코딩대회(2018.08, 한밭대)', en: 'RoboCup Korea history: 2nd Korea Creative Coding Contest (Aug 2018, Hanbat Univ.)' },
        ],
        images: [
            { src: '/portfolio/robot-rapid/robocup-field.webp', ko: '호주 로보컵 오픈 경기장의 RAPID 로봇', en: 'RAPID robot at RoboCup Junior Australia Open' },
            { src: '/portfolio/robot-rapid/robot.webp', ko: '아두이노와 브레드보드, 2단 원형 판으로 만든 축구로봇 (2018.08)', en: 'Soccer robot with Arduino, breadboard, and two-tier chassis (Aug 2018)' },
            { src: '/portfolio/robot-rapid/wheel-axle.webp', ko: '바퀴 축과 기어', en: 'Wheel axle and gears' },
            { src: '/portfolio/robot-rapid/motor-gear.webp', ko: 'DC 12V 기어드 모터 장착부', en: 'DC 12V geared motor mount' },
        ],
        sort: 201912,
        school: true,
        ko: {
            title: '축구로봇 - 한민고 축구로봇동아리 RAPID',
            desc: '한국창의코딩대회와 호주 로보컵 오픈(2018)에 나갈 축구로봇을 직접 설계, 제작',
            role: '동아리 팀, 3D 설계, 회로 설계, 제어 알고리즘',
            period: '2018 ~ 2019',
            why: '한국창의코딩대회와 호주 로보컵 오픈(2018)에 나갈 축구로봇을 직접 설계하고 제작했습니다.',
            result: '제2회 2018 한국창의코딩대회 축구 오픈+L/W 부문 연구일지상 (국회의원상, 2018.08, 한밭대), 제3회 2019 한국창의코딩대회 연구일지상 (2019.08, 구리시), 호주 로보컵 오픈(2018) 출전',
            stack: 'C/C++ (Arduino), Arduino IDE, Autodesk 3D 설계, 회로(PCB) 설계',
        },
        en: {
            title: 'Soccer robot - Hanmin High School robot club RAPID',
            desc: 'A soccer robot designed and built for the Korea Creative Coding Contest and RoboCup Junior Australia Open (2018)',
            role: 'Club team, 3D design, circuit design, control',
            period: '2018 – 2019',
            why: 'Designed and built a soccer robot for the Korea Creative Coding Contest and RoboCup Junior Australia Open (2018).',
            result: 'Research journal award (The Best Research Award), Soccer Open+L/W, 2nd Korea Creative Coding Contest (National Assembly member’s award, Aug 2018, Hanbat Univ.), research journal award, 3rd Korea Creative Coding Contest (Aug 2019, Guri), competed at RoboCup Junior Australia Open (2018)',
            stack: 'C/C++ (Arduino), Arduino IDE, Autodesk 3D design, circuit (PCB) design',
        },
        items: [
            { roles: [], ko: { area: '설계, 제작', problem: '', cause: '', solution: 'Autodesk로 로봇을 3D 설계하고 회로를 설계해 전자기판(PCB)으로 주문 제작했습니다. 테크니컬노트에 부품 선정과 성능 검사, 외형 설계, PCB, 조립 과정을 정리했습니다.', result: '' }, en: { area: 'Design', problem: '', cause: '', solution: 'Modeled the robot in Autodesk 3D and ordered custom PCBs; documented part selection and testing, chassis design, PCB, and assembly in the technical note.', result: '' } },
            { roles: [], ko: { area: '모터 고장', problem: '뒤쪽 모터가 수동 조작으로도 움직이지 않았습니다.', cause: '모터드라이버와 모터를 잇는 선의 나사 고정부가 들떠 접촉이 불량했습니다.', solution: '연결을 다시 고정하고, 다른 회로도 같은 문제가 없는지 점검 목록에 올렸습니다.', result: '' }, en: { area: 'Motor failure', problem: 'The rear motor did not move even under manual control.', cause: 'The screw terminal joining the motor driver and motor had worked loose.', solution: 'Re-secured the connection and added the other circuits to an inspection list.', result: '' } },
            { roles: [], ko: { area: '움직임 함수', problem: '로봇 움직임이 의도대로 나오지 않았습니다.', cause: 'move 함수의 변수가 잘못 들어가 있었습니다.', solution: '변수를 고쳐 모든 움직임이 정상으로 동작하는 것을 확인했습니다.', result: '' }, en: { area: 'Movement function', problem: 'The robot did not move as intended.', cause: 'A variable in the move function was wrong.', solution: 'Fixed the variable and confirmed every movement worked.', result: '' } },
            { roles: [], ko: { area: '센서와 제어', problem: '', cause: '', solution: '아두이노에서 C/C++로 지자기(IMU) 센서와 포트 레지스터를 다루고, IR 센서 여러 개로 공의 위치를 파악하는 알고리즘을 익혀 모터, IMU, 버튼, LED, CdS 센서 코드를 한 프로그램에서 동시에 실행했습니다.', result: '' }, en: { area: 'Sensors and control', problem: '', cause: '', solution: 'In C/C++ on Arduino, handled the IMU and port registers, learned to locate the ball with multiple IR sensors, and ran motor, IMU, button, LED, and CdS code together in one program.', result: '' } },
        ],
    },
    {
        id: 'csharp-chat',
        sort: 202006,
        school: true,
        ko: {
            title: 'C# 교내 채팅 프로그램',
            desc: '휴대폰이 없는 기숙사형 학교에서 같은 교내 와이파이의 노트북끼리 대화하는 채팅 프로그램',
            role: '개인, C#',
            period: '2020',
            why: '정보교과 심화과목에서 만든 프로그램입니다. 기숙사형 학교라 휴대폰이 없어 카카오톡 같은 메신저를 쓸 수 없었지만, 학생들이 같은 교내 와이파이를 쓰고 전교생이 노트북을 갖고 있다는 점에 주목해 노트북끼리 대화할 수 있는 채팅 프로그램을 만들었습니다.',
            result: '',
            stack: 'C#, Visual Studio 2019',
        },
        en: {
            title: 'C# campus chat program',
            desc: 'A chat program for laptops on the same campus Wi-Fi at a boarding school without phones',
            role: 'Solo, C#',
            period: '2020',
            why: 'Built in an advanced informatics course. At a boarding school without phones, students could not use messengers like KakaoTalk, but everyone shared the campus Wi-Fi and owned a laptop, so I built a chat program for laptops on that network.',
            result: '',
            stack: 'C#, Visual Studio 2019',
        },
        items: [
            { roles: [], ko: { area: '개발', problem: '', cause: '', solution: '블로그에 공개된 C# 채팅 예제를 참고해, 같은 와이파이 안에 있는 사람만 숫자 6자리를 입력해 채팅방에 들어올 수 있게 만들었습니다.', result: '' }, en: { area: 'Development', problem: '', cause: '', solution: 'Following a C# chat tutorial from a blog, made a chat room that only people on the same Wi-Fi can join by entering a 6-digit number.', result: '' } },
        ],
    },
    {
        id: 'hanareum-site',
        images: [
            { src: '/portfolio/hanareum/main.webp', ko: '메인 화면', en: 'Main page' },
            { src: '/portfolio/hanareum/signin.webp', ko: '로그인', en: 'Sign in' },
            { src: '/portfolio/hanareum/signup.webp', ko: '회원가입 (기수 선택)', en: 'Sign up with cohort selection' },
            { src: '/portfolio/hanareum/hanmaum.webp', ko: '한마음 (동문 인터뷰) 소개', en: 'Hanmaum alumni interview series' },
        ],
        links: [
            { href: 'https://hanalum-dev.github.io/about', ko: '한아름 소개와 연혁', en: 'About Hanareum and its history' },
        ],
        sort: 202001,
        school: true,
        link: 'https://github.com/hanalum-dev',
        ko: {
            title: '한아름 - 한민고 동문 커뮤니티 사이트 개발 참여',
            desc: '재학생, 졸업생, 교직원이 게시물을 올리고 네트워킹하는 한민고 동문 커뮤니티 사이트',
            role: '재학생 팀원, 프론트엔드, HTML, CSS, JS',
            period: '2019.05 ~ 2020.01',
            why: '한민고 재학생과 졸업생은 주로 익명 게시판(대나무숲)에서 소통했는데, 인신공격성 글이 올라오고 재학생과 졸업생 사이에 마찰이 생기기도 했습니다. 한아름은 재학생, 졸업생, 교직원이 함께 쓰는 동문 커뮤니티 사이트로, 게시물을 올리고 서로 네트워킹하면서도 적당한 선을 지키는 소통 창구를 목표로 했습니다.',
            result: '',
            stack: 'HTML, CSS, JavaScript',
        },
        en: {
            title: 'Hanareum - Hanmin High School alumni community site',
            desc: 'A Hanmin High School alumni community site where students, graduates, and staff post and network',
            role: 'Student team member, frontend, HTML, CSS, JS',
            period: 'May 2019 – Jan 2020',
            why: 'Hanmin students and alumni mostly talked on an anonymous board, where personal attacks appeared and friction arose between students and graduates. Hanareum is an alumni community site for students, graduates, and staff, built as a place to post and network while keeping conversations civil.',
            result: '',
            stack: 'HTML, CSS, JavaScript',
        },
        items: [
            { roles: [], ko: { area: '프론트엔드', problem: '', cause: '', solution: '로그인 후 보이는 메인 홈페이지 디자인을 HTML, CSS, JS로 만드는 작업에 참여했습니다.', result: '' }, en: { area: 'Frontend', problem: '', cause: '', solution: 'Helped build the post-login main page design in HTML, CSS, and JS.', result: '' } },
        ],
    },
];

export default resumeProjects;

// 직무에 맞춰 프로젝트 순서를 만든다: 대표 3개 → 직무 order → 나머지 최신순 → 고등학교 프로젝트.
export function orderProjects(list, role) {
    const byId = new Map(list.map((p) => [p.id, p]));
    const picked = [];
    const take = (id) => {
        const p = byId.get(id);
        if (p && !picked.includes(p)) picked.push(p);
    };
    role.featured.forEach(take);
    const featuredCount = picked.length;
    role.order.forEach((id) => { if (!byId.get(id)?.school) take(id); });
    [...list].filter((p) => !p.school).sort((a, b) => b.sort - a.sort).forEach((p) => take(p.id));
    [...list].filter((p) => p.school).sort((a, b) => b.sort - a.sort).forEach((p) => take(p.id));
    return { featured: picked.slice(0, featuredCount), rest: picked.slice(featuredCount) };
}

// 직무의 areas 순서(기획, 개발, PM 등)로 항목을 다시 늘어놓는다. 같은 순위면 직무 태그가 맞는 항목, 그다음 적은 순서.
// 기본 직무는 적은 순서를 유지한다. '단독 기획', '마케팅, 분석'처럼 여러 말이 붙은 area는 가장 앞선 말로 순위를 정한다.
export function orderItems(items, role) {
    if (!role.areas) return items;
    const rank = (item) => {
        const area = item.area?.ko || item.ko?.area || '';
        const ranks = role.areas.map((name, i) => (area.includes(name) ? i : Infinity));
        return Math.min(role.areas.length, ...ranks);
    };
    return items
        .map((item, index) => ({ item, index, rank: rank(item), tagged: item.roles?.includes(role.key) ? 0 : 1 }))
        .sort((a, b) => a.rank - b.rank || a.tagged - b.tagged || a.index - b.index)
        .map(({ item }) => item);
}
