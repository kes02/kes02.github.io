// 1장 이력서용 한 줄 요약. 자세한 배경, 문제, 해결은 resumeProjects.js(포트폴리오 상세)에 있다.
// lead: 대표 프로젝트 첫 줄(무엇을, 어떤 자리에서) / line: 대표가 아닐 때 한 줄 / bullets: 대표일 때 3개까지 (문제 → 해결 → 결과)
const resumeBriefs = {
    buddybird: {
        ko: {
            lead: '보호자가 집을 비운 동안 앵무새에게 보호자 목소리로 단어를 들려주고 따라 한 소리를 기록하는 앱. Google Play, App Store 출시, 누적 다운로드 2,000건, DAU 50명, 60개국',
            line: 'Google Play, App Store 출시, 누적 다운로드 2,000건, DAU 50명, 60개국, 앵무새 소리 판별 모델 개발',
        },
        en: {
            lead: 'An app that plays words to parrots in the owner’s voice while they are away and records the imitations. Live on Google Play and the App Store: 2,000 downloads, 50 DAU, 60 countries',
            line: 'Shipped on Google Play and the App Store (2,000 downloads, 50 DAU, 60 countries); built the parrot-sound classifier',
        },
        bullets: [
            { roles: ['ai'], ko: '분리 모델 3종이 앵무새 흉내까지 지우는 문제 → Perch 2.0 임베딩, 로지스틱 회귀 판별 모델로 전환해 학습에 없던 녹음에서 흉내 16/16건, 사람 음성 122/129건 구분 (논문 2편 수상)', en: 'Separation models erased the imitations too → switched to a Perch 2.0 embedding + logistic regression classifier that separated 16/16 imitations and 122/129 human-voice clips on unseen recordings (2 award-winning papers)' },
            { roles: ['fullstack', 'ai'], ko: '앱 재생음이 앵무새 발화로 기록되는 문제 → Silero VAD와 iOS, Android 하드웨어 AEC, WebRTC AEC3 네이티브 모듈을 통합해 재생음 에코 제거', en: 'App playback was recorded as the parrot’s voice → integrated Silero VAD with hardware AEC and WebRTC AEC3 native modules on iOS and Android to remove the echo' },
            { roles: ['backend', 'tpm', 'fullstack'], ko: '한 건에 수백 초 걸리는 판정, 응답 실패 시 데이터 손실 위험 → gRPC 대신 SQS 큐로 API, AI 서버를 연결하고 FastAPI ai-api를 ECS에 배포', en: 'Judgments took hundreds of seconds and a failed response could lose data → connected API and AI servers through SQS instead of gRPC and deployed the FastAPI ai-api on ECS' },
            { roles: ['qa', 'tpm'], ko: 'E2E 간헐적 실패(Firebase 초기화로 에뮬레이터 부팅 지연) → 기본 AOSP 이미지로 바꿔 통과 플로우 3/5 → 5/5, PR 머지 전 Maestro 자동 실행', en: 'Flaky E2E runs (Firebase init slowed emulator boot) → moved to the plain AOSP image, raising passing flows from 3/5 to 5/5, and ran Maestro before every PR merge' },
            { roles: ['pm', 'tpm'], ko: '3인 팀 진행 관리, 팀원과 AI 에이전트(Claude Code, Codex)가 같은 규칙으로 작업하도록 공용 스킬, 규칙 저장소와 저장소별 AGENTS.md 작성', en: 'Ran the 3-person team and wrote a shared skills/rules repo and per-repo AGENTS.md so teammates, Claude Code, and Codex follow the same rules' },
            { roles: ['pm'], ko: '인스타그램, 스레드, X 주간 카드뉴스로 팔로워 1,000명 이상 채널 운영, GA4, Looker Studio로 유입과 사용 흐름 측정', en: 'Grew channels past 1,000 followers with weekly card news on Instagram, Threads, and X; measured acquisition and usage in GA4 and Looker Studio' },
            { roles: ['qa'], ko: '앵무새 종 입력 오류 사용자 문의 → 실서비스에서 재현 후 수정', en: 'User-reported species input bug → reproduced in production and fixed' },
        ],
    },
    'buddybird-api-java': {
        ko: {
            lead: 'BuddyBird 모바일 API를 Java, Spring Boot로 다시 구현한 개인 학습 프로젝트 (실서비스 서버는 FastAPI)',
            line: 'BuddyBird 모바일 API를 Spring Boot, JPA, PostgreSQL로 재구현 (SQS worker, 중복 요청 방지, 통합 테스트)',
        },
        en: {
            lead: 'A personal learning project that reimplements the BuddyBird mobile API in Java and Spring Boot (production runs on FastAPI)',
            line: 'Reimplemented the BuddyBird mobile API with Java, Spring Boot, JPA, and PostgreSQL (SQS workers, idempotency filter, integration tests)',
        },
        bullets: [
            { roles: ['backend'], ko: '로그인, 학습 세션, 녹음, 펫캠, 피드, 리더보드 등 모바일 API를 Spring Data JPA, PostgreSQL로 재구현', en: 'Reimplemented the mobile API (login, sessions, recordings, pet camera, feed, leaderboard) with Spring Data JPA and PostgreSQL' },
            { roles: ['backend'], ko: '앱 재시도로 같은 요청이 두 번 처리될 위험 → 사용자와 Idempotency-Key 조합에 잠금을 걸고 요청 실행과 응답 기록을 한 트랜잭션으로 묶어 같은 키에는 저장된 응답 반환, 실패 응답은 저장하지 않고 DB 장애 시 503', en: 'App retries could process the same request twice → locked on user + Idempotency-Key and wrapped execution and response recording in one transaction, replaying stored responses, never storing failures, and returning 503 on DB errors' },
            { roles: ['backend'], ko: '녹음 삭제와 순서 변경이 동시에 오면 충돌 → 단어 조회에 PESSIMISTIC_WRITE 잠금. 펫캠 영상 교체도 이전 파일 삭제 표시와 동시 요청을 막고 롤백, 동시성 테스트 추가', en: 'Concurrent recording deletes and reorders conflicted → PESSIMISTIC_WRITE lock on the word; pet camera video replacement also marks the old file and blocks concurrent requests, with rollback and concurrency tests' },
            { roles: ['backend', 'qa'], ko: '페이지 offset 정수 오버플로를 400 입력 오류로 처리, 공지 이미지 하나가 없어도 목록 조회가 실패하지 않게 수정, 오류 응답의 HTTP 헤더 보존', en: 'Returned 400 for page offset integer overflow, kept announcement lists working when an image is missing, and preserved HTTP headers on error responses' },
            { roles: ['backend'], ko: 'SQS 큐 worker로 업로드 확정, 긴급 알림, 푸시 발송, 소리 판별 결과, 탈퇴 단계를 처리하고 재시도 대상 재전달', en: 'Handled upload confirmation, emergency alerts, push delivery, sound results, and withdrawal steps in SQS workers with redelivery' },
        ],
    },
    pomopet: {
        ko: {
            lead: '올린 캐릭터를 도트 펫으로 키우고, 공부하지 않으면 펫이 잠드는 macOS 메뉴바 포모도로 타이머',
            line: '올린 캐릭터를 도트 펫으로 키우는 macOS 메뉴바 포모도로 앱, Homebrew 배포와 Sparkle 자동 업데이트 (Swift)',
        },
        en: {
            lead: 'A macOS menu bar Pomodoro timer that turns your uploaded character into a pixel pet that sleeps when you skip studying',
            line: 'macOS menu bar Pomodoro app that raises your uploaded character as a pixel pet; Homebrew and Sparkle auto-update (Swift)',
        },
        bullets: [
            { roles: ['pm', 'fullstack'], ko: '정해진 펫만 고르는 기존 앱 → 올린 이미지를 도트 펫으로 변환하고, 집중하지 않은 날은 흑백으로 잠들게 해 스트릭을 공부 동기로 설계', en: 'Existing apps offered only built-in pets → uploaded images become pixel pets that sleep on days without focus, making the streak the motivation' },
            { roles: ['fullstack', 'qa'], ko: '다른 앱이 공유 저장 파일(default.store)을 덮어써 기록이 사라짐 → SwiftData 저장소를 전용 경로로 분리, 기존 기록 자동 이관, 파일이 손상돼도 크래시 없이 실행', en: 'Another app overwrote the shared default.store and wiped records → moved SwiftData to a dedicated path, migrated old records automatically, and survived corrupted files without crashing' },
            { roles: ['fullstack', 'qa'], ko: '집중 중 타이머를 25분에서 50분으로 바꾸면 실제 25분이 50분으로 기록되던 문제 수정, 메뉴바 창을 열지 않고 시작한 세션이 저장되지 않던 문제는 SwiftData 연결을 앱 시작 시점으로 옮겨 해결', en: 'Fixed sessions logging 50 minutes when the timer changed from 25 to 50 mid-focus, and saved sessions started without opening the popover by connecting SwiftData at launch' },
            { roles: ['pm', 'qa'], ko: '사용 흐름을 보고 기준 변경: 헷갈리던 하루 목표 세션 수 제거, 자동 시작 카운트다운 3초 → 5초, 5분 이상 집중하면 중단해도 기록, 재시작 후 남은 시간부터 이어짐', en: 'Changed rules from usage: removed confusing daily session goals, lengthened the auto-start countdown from 3 to 5 seconds, kept 5+ minute partial focus, and resumed sessions after restart' },
            { roles: ['tpm', 'pm'], ko: '릴리스 스크립트로 DMG 빌드, GitHub Release, Sparkle EdDSA 서명, Homebrew cask 갱신을 한 번에 처리하고 릴리스 태그를 main에 고정하는 브랜치 가드 추가, v1.7.0까지 배포', en: 'One release script handles DMG build, GitHub Release, Sparkle EdDSA signing, and Homebrew cask updates, with a branch guard pinning tags to main; shipped through v1.7.0' },
        ],
    },
    'mini-crm': {
        ko: {
            lead: '영업관리팀이 외부 영업 인원을 전화로 관리하던 업무를 대체한 저비용 CRM. 영업팀 평가 "기존 CRM보다 간단하고 직관적"',
            line: '영업 인원 관리 시간 하루 5시간 이상 → 2~3시간, 구글 시트, Apps Script, 카카오 알림톡',
        },
        en: {
            lead: 'A low-cost CRM that replaced phone-based management of field sales staff',
            line: 'Cut daily sales-staff management from 5+ hours to 2–3 hours with Google Sheets, Apps Script, and KakaoTalk notifications',
        },
        bullets: [
            { roles: ['pm', 'tpm'], ko: '하루 5시간 이상 걸리던 전화 관리 → 시트 메뉴에서 카카오 알림톡(영업, 일정, 미팅) 발송, 하루 2~3시간으로 반복 업무 50% 이상 단축', en: '5+ hours a day of phone follow-ups → KakaoTalk notifications (sales, schedules, meetings) sent from a sheet menu, down to 2–3 hours (50%+ less repetitive work)' },
            { roles: ['tpm', 'backend', 'fullstack'], ko: 'CRM 5~10곳에 알림톡 기능 부재, 서버안은 인턴 종료 후 유지보수 어려움 → 구글 시트 DB, Apps Script로 0원에 가까운 비용, 비개발자 유지보수 구조', en: 'None of 5–10 CRMs had KakaoTalk notifications, and an AWS server would be unmaintained after the internship → Google Sheets as the DB with Apps Script, near-zero cost, maintainable by non-developers' },
            { roles: ['fullstack', 'pm', 'qa'], ko: '연령대 높은 사용자 → 글자 크기 확대, 고객, 브랜치 ID 매핑 맞춤 HTML 폼, 제출 시 고객 데이터 자동 업데이트', en: 'Older users → larger type and personalized HTML forms mapped by customer and branch ID that update customer data on submit; sales team called it simpler than the old CRM' },
        ],
    },
    alledin: {
        ko: {
            lead: '사용자 알레르기 정보로 프랜차이즈 메뉴와 주변 식당을 찾아 주는 모바일 서비스',
            line: '검색 1회 약 1분 걸리던 반복 조회 제거, 프랜차이즈 알레르기 데이터 약 1만 건 구축',
        },
        en: {
            lead: 'A mobile service that finds franchise menus and nearby restaurants that match a user’s allergies',
            line: 'Removed repeated queries behind 1-minute searches; built ~10,000 franchise allergen records',
        },
        bullets: [
            { roles: ['backend', 'fullstack', 'qa'], ko: '식당 검색 1회 약 1분(메뉴마다 알레르기 재조회) → 알레르기 정보를 한 번만 조회해 재사용하도록 Service 로직을 바꿔 불필요한 DB 왕복 제거', en: 'Each search took ~1 minute (allergies re-read per menu) → loaded allergies once and reused them in the service layer, removing redundant DB round trips' },
            { roles: ['backend', 'pm', 'tpm'], ko: '식약처에 업체별 알레르기 데이터가 없음 → 업체 대표 이메일로 직접 요청해 가맹점 100개 이상 프랜차이즈 약 1만 건 확보, 정리, AWS RDS 관리', en: 'No per-company allergen data existed at the ministry → requested it directly from companies and cleaned ~10,000 records from 100+ branch franchises into AWS RDS' },
            { roles: ['backend', 'pm'], ko: 'Spring Boot 예외 응답을 Exception Enum으로 통일, Figma로 MVP 와이어프레임 설계', en: 'Standardized Spring Boot error responses with an Exception Enum; drew MVP wireframes in Figma' },
        ],
    },
    'light-crm': {
        ko: {
            lead: '개인, 소규모(1~5인) 영업팀을 위한 경량형 CRM 웹 서비스',
            line: 'Salesforce, HubSpot, monday 조사 후 핵심 기능만 담은 CRM 설계, 개발, 배포, KCC 2025 발표',
        },
        en: {
            lead: 'A lightweight CRM web service for 1–5 person sales teams',
            line: 'Scoped a CRM to core features after reviewing Salesforce, HubSpot, and monday; built, deployed, and presented at KCC 2025',
        },
        bullets: [
            { roles: ['backend', 'fullstack'], ko: '여러 사용자가 같은 고객 데이터를 다룸 → Spring Security, JWT 인증과 계정별 Role로 조회 범위를 제한하고 하위 권한의 Role 변경 차단', en: 'Several users shared customer data → Spring Security and JWT auth with account roles that limit access and block lower roles from changing roles' },
            { roles: ['backend', 'qa'], ko: '생성할 때만 중복을 검사해 수정으로 이미 있는 이메일, 고객사명으로 바꿀 수 있던 버그 → 수정에도 같은 존재 검사 추가', en: 'Duplicates were checked only on create, so updates could reuse an existing email or company name → added the same check to updates' },
            { roles: ['backend'], ko: '접촉 일정(contactAt) 기준 매일 오전 8시에 당일 일정(고객사, 담당자 연락처, 유형, 메모)을 Spring Mail로 한 번에 발송', en: 'Every day at 8 AM, emails the day’s contacts (company, contact details, type, notes) based on contactAt with Spring Mail' },
            { roles: ['backend', 'fullstack'], ko: 'GET 요청에 RequestBody를 쓰는 것이 불안정해 조회 API를 POST로 변경, 상세 수정에 필요한 id를 응답 DTO에 추가', en: 'GET with a request body was unreliable → moved lookups to POST and added ids the edit page needed to response DTOs' },
            { roles: ['fullstack', 'pm'], ko: 'React.js 목록, 슬라이드 상세 패널과 Spring Boot, JPA, MySQL API를 AWS EC2, RDS에 배포, KCC 2025 발표', en: 'React.js list and slide-out panel with a Spring Boot, JPA, MySQL API on AWS EC2 and RDS; presented at KCC 2025' },
        ],
    },
    'recording-module': {
        ko: {
            lead: '외부 녹화 서비스의 유료 광고와 사용자별 이슈를 없애기 위해 만든 자사 화면/음성 녹화 모듈',
            line: 'MediaStream API, React.js로 화면, 캠, 음성 녹화 구현, 예상 1주 → 4일, 회사 시스템 반영',
        },
        en: {
            lead: 'An in-house screen and voice recorder built to replace an external service with paid ads and per-user issues',
            line: 'Screen, webcam, and voice recording with MediaStream API and React.js; one-week estimate done in 4 days and shipped',
        },
        bullets: [
            { roles: ['fullstack', 'tpm'], ko: '외부 녹화 서비스의 유료 광고, 사용자별 이슈 → MediaStream API, React.js로 화면, 얼굴, 목소리 녹화와 다운로드 구현, 예상 1주 개발을 4일에 완료', en: 'External recorder showed paid ads and per-user issues → built screen, webcam, and voice recording with download in MediaStream API and React.js in 4 days against a one-week estimate' },
            { roles: ['qa', 'fullstack'], ko: '화면, 캠 동시 녹화 시 마이크 중복 입력 → audioPlay 태그로 제어. mp4 재생 불가, 변환 지연 → webm 유지 결정', en: 'Duplicate mic input when recording screen and webcam → controlled with the audioPlay tag; mp4 was unplayable or slow to convert → kept webm' },
            { roles: ['tpm', 'pm'], ko: '개발팀에 인수인계 후 회사 시스템에 반영, 외부 녹화 서비스를 자사 모듈로 교체', en: 'Handed over to the dev team and shipped, replacing the external recorder' },
        ],
    },
    'ai-agent-workflow': {
        ko: {
            lead: '노코드 AI 플랫폼 ai-canvas.io에서 B2B 고객이 바로 쓰는 기업용 AI Agent workflow 21종 기획, 개발 (10종 애플리케이션 배포)',
            line: '요약, Q&A 채팅, 생성, 모니터링으로 나눈 기업용 AI Agent workflow 21종 기획, 개발, 10종 애플리케이션 배포 (ai-canvas.io)',
        },
        en: {
            lead: 'Planned and built 21 business AI Agent workflows on the no-code platform ai-canvas.io (10 deployed as applications)',
            line: '21 business AI Agent workflows across summaries, Q&A chat, generation, and monitoring; 10 deployed as apps (ai-canvas.io)',
        },
        bullets: [
            { roles: ['pm', 'ai'], ko: '회의 음성 → STT → 요약 → 담당자 메일, 정책, 시장 동향, 감사보고서, ESG 공시 요약 에이전트', en: 'Meeting audio → STT → summary → email, plus agents summarizing policy, markets, audit reports, and ESG disclosures' },
            { roles: ['pm', 'ai', 'fullstack'], ko: 'PDF 규정집을 올리고 채팅으로 묻는 내부규정, 복리후생 Q&A와 교육, 온보딩 코치, 대화 요약과 체크리스트 제공', en: 'Chat agents for internal rules and benefits from an uploaded PDF and for onboarding, with conversation summaries and checklists' },
            { roles: ['pm'], ko: '고객이 단계별로 익히도록 템플릿마다 핵심 기능과 기본 템플릿 2단계 구성, 금융시장 리스크 트래커는 매일 오전 8시 30분 자동 실행', en: 'Two levels per template so customers learn step by step; the financial risk tracker runs daily at 8:30 AM' },
        ],
    },
    'ai-education': {
        ko: {
            lead: '학생이 AI의 회귀와 분류를 웹에서 직접 실습하는 AI 실험실 31종 (초급용, 심화용)',
            line: 'AI 실험실 31종(회귀, 분류), 1개 시교육청과 수도권 대학 1곳 교양과목 공식 교육 도구로 채택',
        },
        en: {
            lead: '31 AI labs where students practice regression and classification on the web (beginner and advanced)',
            line: '31 regression and classification labs; adopted by a city education office and a university course',
        },
        bullets: [
            { roles: ['ai', 'pm'], ko: '키, 칼로리, 강수 확률 등 회귀 실험실과 버섯 독성, 손글씨, 표정, 소리 등 분류 실험실 31종을 초급용, 심화용으로 구성', en: '31 regression (height, calories, rain) and classification (mushrooms, handwriting, emotions, sounds) labs in beginner and advanced versions' },
            { roles: ['ai', 'fullstack'], ko: 'ai-canvas.io 모델과 HTML/CSS/JS 대시보드를 연동해 결과를 실시간 시각화', en: 'Connected ai-canvas.io models to HTML/CSS/JS dashboards that visualize results in real time' },
            { roles: ['ai', 'pm'], ko: '2025 하반기 교육 컨퍼런스 출품, 1개 시교육청과 대학 1곳 공식 교육 도구로 채택, 고교학점제용 엔진 고장 예지 보전, 당뇨병 예측 수업 설계', en: 'Shown at a 2025 education conference and adopted by a city education office and a university; designed engine-failure and diabetes prediction classes' },
        ],
    },
    'teacher-agent': {
        ko: {
            lead: '교사의 반복 문서와 학생, 학부모 관리 업무를 줄이는 AI Agent workflow 17종 (8종 애플리케이션 배포)',
            line: '세특 자동 생성기, 가정통신문, 학부모 상담 관리, 학생 성적 AI 분석 등 교사용 AI Agent workflow 17종, 8종 배포',
        },
        en: {
            lead: '17 AI Agent workflows that cut teachers’ repetitive documents and student and parent management (8 deployed)',
            line: '17 teacher workflows including record comments, newsletters, parent meetings, and grade analysis; 8 deployed',
        },
        bullets: [
            { roles: ['pm', 'ai'], ko: '세특 자동 생성기, 가정통신문, 수업 계획서, 회의록 요약, 다문화 가정 문자 템플릿 생성기', en: 'Generators for record comments, newsletters, lesson plans, minutes, and messages for multicultural families' },
            { roles: ['pm', 'fullstack'], ko: '학부모 상담 일정을 구글 시트, 캘린더로 관리하고 AI로 요약, 학생 의견 창구는 매일 오전 3시 자동 수집', en: 'Parent meetings on Google Sheets and Calendar with AI summaries; student feedback collected daily at 3 AM' },
            { roles: ['pm'], ko: '처음 쓰는 교사도 따라오도록 핵심 기능, 기본, 전문가, 바로 사용하기 4단계 템플릿 구성', en: 'Four template levels (core, basic, expert, ready-to-use) so first-time teachers can follow along' },
        ],
    },
    'univ-counseling': {
        ko: {
            lead: '대학 교수와 학생의 상담을 실시간 채팅으로 기록하고 상담 KPI를 관리하는 시스템',
            line: 'Firebase 실시간 상담 채팅, STT와 AI 상담 분석 보고서, 교수별 통계와 KPI 목표 관리자 대시보드 (3개 화면 배포)',
        },
        en: {
            lead: 'A system that records professor-student counseling in real-time chat and manages counseling KPIs',
            line: 'Real-time counseling chat on Firebase, STT and AI counseling reports, and an admin dashboard for per-professor stats and KPIs (3 apps)',
        },
        bullets: [
            { roles: ['fullstack', 'backend'], ko: '비밀번호 로그인 후 채팅방 목록에서 들어가는 실시간 상담 채팅을 Firebase Realtime Database로 구현, 종료 시 만족도 조사', en: 'Real-time counseling chat on Firebase Realtime Database with password login and room list; satisfaction survey at the end' },
            { roles: ['ai', 'fullstack'], ko: '대면 상담은 음성 인식(STT)으로 기록하고, 대화를 내려받아 AI 상담 분석 보고서 생성', en: 'Recorded in-person sessions with STT and generated AI counseling reports from downloaded conversations' },
            { roles: ['pm', 'fullstack'], ko: '교수별 상담 통계, 상담 목표치(KPI) 설정, 채팅방 관리, 이메일 템플릿과 발송 스케줄러를 갖춘 관리자 대시보드', en: 'Admin dashboard with per-professor stats, KPI targets, chat room management, and email templates with a scheduler' },
        ],
    },
    distrip: {
        ko: { lead: '여행지를 정하지 못한 사용자가 사진으로 장소를 찾고 저장하는 웹 서비스', line: '재방문 시 같은 사진 반복 → 마지막 조회 위치 저장으로 해결, 관광지 데이터 약 1,000건 구축' },
        en: { lead: 'A web service for finding and saving destinations through photos', line: 'Fixed repeated photos for returning users by storing the last viewed index; built ~1,000 tourism records' },
        bullets: [
            { roles: ['backend'], ko: '재방문 사용자에게 같은 사진 반복 → 미리 섞은 목록과 마지막 조회 위치를 저장해 다음 사진부터 노출', en: 'Returning users saw repeated photos → stored a shuffled order and last index to resume at the next photo' },
            { roles: ['backend'], ko: '한국관광공사 관광지 데이터 약 1,000건 수집, 전처리, AWS RDS 운영', en: 'Collected and cleaned ~1,000 Korea Tourism Organization records on AWS RDS' },
        ],
    },
    'boj-fetch': {
        ko: { lead: '스터디원이 풀지 않은 백준 문제를 조건에 맞게 출제하고, 정해진 주기에 메일로 보내 주는 서비스', line: '스터디원이 이미 푼 문제를 뺀 백준 문제 출제와 메일 구독 (Supabase, GitHub Actions), 백준 종료로 2026.04 서비스 종료' },
        en: { lead: 'Picks Baekjoon problems no study member has solved and mails them on a schedule', line: 'Unsolved-problem picker with mail subscriptions (Supabase, GitHub Actions); shut down in Apr 2026 when Baekjoon closed' },
        bullets: [
            { roles: ['fullstack', 'pm'], ko: '스터디 문제 고르기와 풀이 여부 확인이 번거로움 → 백준 아이디만으로 이미 푼 문제를 빼고 티어, 태그, 문제 수 조건으로 무작위 출제', en: 'Picking problems and checking who solved what was tedious → random picks by tier, tags, and count, excluding problems members already solved' },
            { roles: ['fullstack', 'backend'], ko: '매번 사이트에 들어와야 함 → 백엔드 서버 없이 Supabase와 GitHub Actions로 난이도, 태그, 주기를 고르는 메일 구독 구현', en: 'Users had to visit every time → mail subscriptions by tier, tags, and frequency with Supabase and GitHub Actions, no backend server' },
            { roles: ['backend', 'tpm'], ko: 'GitHub Actions cron이 15~20분 늦게 돌아 발송 시각이 어긋남 → 시각 대신 last_sent_date로 발송 상태를 관리', en: 'GitHub Actions cron ran 15–20 minutes late → tracked send state with last_sent_date instead of the clock' },
            { roles: ['backend', 'qa'], ko: 'Supabase 무료 플랜 인증 메일 제한으로 429 오류, 잘못된 이메일 등록 위험 → Confirm Email 조절, 이메일 인증 후에만 DB 반영', en: 'Free-tier auth mail limits caused 429s and bad emails could register → tuned Confirm Email and saved only verified subscriptions' },
        ],
    },
    'time-mirror': {
        ko: { lead: '처음 세운 계획과 바뀐 계획을 비교해 기록하는 PWA', line: '계획과 실제를 비교하는 PWA, 회원가입 없이 기기에 저장 (JavaScript, Vercel)' },
        en: { lead: 'A PWA that compares original plans with revised ones', line: 'PWA comparing plans with what happened, stored on device without sign-up (JavaScript, Vercel)' },
        bullets: [],
    },
    'random-date': {
        ko: { lead: '지하철 노선, 역, 할 일을 차례로 뽑는 랜덤 데이트 웹', line: '노선, 역, 할 일 랜덤 뽑기 웹, lovable과 Gemini로 만든 코드를 직접 수정해 배포 (Vercel)' },
        en: { lead: 'A web app that picks a subway line, station, and activity at random', line: 'Random line, station, and activity picker; edited lovable and Gemini output myself and deployed on Vercel' },
        bullets: [],
    },
    'gpt-excel': {
        ko: { lead: '엑셀 행마다 GPT API로 설명 열을 채우는 자동화', line: 'pandas로 읽은 엑셀의 행마다 GPT API 답변으로 description 열 자동 생성 (Python)' },
        en: { lead: 'Automation that fills an Excel description column with the GPT API', line: 'Filled a description column for every Excel row with GPT answers via pandas (Python)' },
        bullets: [],
    },
    'telegram-bot': {
        ko: { lead: '원하는 학교 공지만 알려 주는 봇', line: '원하는 학교 공지만 알림, 디스코드 봇이 정기 알림에 맞지 않아 텔레그램 봇(Node.js)으로 전환' },
        en: { lead: 'A bot that alerts only the school notices I want', line: 'Alerts only selected school notices; moved from a Discord bot to a Telegram bot (Node.js) for scheduled alerts' },
        bullets: [],
    },
    'iot-raspberrypi': {
        ko: { lead: '라즈베리파이 기반 무인 공간 인원수 집계, 환기 시스템', line: '압력, 초음파 센서 이중 구조로 인원 집계, 소켓 통신으로 외부 확인 (C, 라즈베리파이)' },
        en: { lead: 'Raspberry Pi occupancy and ventilation system', line: 'Counted people with pressure + ultrasonic sensors and exposed counts over sockets and port forwarding (C, 3 Raspberry Pis)' },
        bullets: [],
    },
    'robot-rapid': {
        ko: { lead: '', line: 'Autodesk 3D, 회로(PCB) 설계, 아두이노 C/C++ 제어. 2018 한국창의코딩대회 연구일지상(국회의원상), 호주 로보컵 오픈(멜버른) 출전' },
        en: { lead: '', line: 'Autodesk 3D design, circuit/PCB design, and Arduino control in C/C++; research journal award at the 2018 Korea Creative Coding Contest; competed at RoboCup Junior Australia Open (Melbourne)' },
        bullets: [],
    },
    'csharp-chat': {
        ko: { lead: '', line: '휴대폰 없는 기숙사 학교에서 같은 와이파이 안의 학생만 숫자 6자리로 들어오는 채팅방을 만들어 연락 수단 마련 (C#)' },
        en: { lead: '', line: 'Chat room that students on the same Wi-Fi join with a 6-digit number, for a phone-free boarding school (C#)' },
        bullets: [],
    },
    'hanareum-site': {
        ko: { lead: '', line: '재학생과 졸업생이 소통하는 동문 커뮤니티의 재학생 팀원, 로그인 후 메인 홈페이지 디자인 개발 참여 (HTML, CSS, JS)' },
        en: { lead: '', line: 'Student team member of the alumni community; built the post-login main page design (HTML, CSS, JS)' },
        bullets: [],
    },
};

export default resumeBriefs;
