// 이력서, 포트폴리오에서 고를 수 있는 지원 직무.
// featured: 이력서 1장과 포트폴리오 맨 위에 올릴 대표 프로젝트 3개 (id는 projectCatalog의 id)
// bullets: 1장 대표 프로젝트마다 보일 항목 수 (없으면 5)
// areas: 프로젝트 안 항목(기획, 개발, PM 등)을 이 순서로 보여 준다. 기본 직무는 적은 순서 그대로
// resume: 이력서 프로젝트 칸에 넣을 것만 (나머지는 포트폴리오에만). order: 포트폴리오에서 대표 3개 다음에 보일 순서. 여기에 없는 프로젝트는 최신순으로 뒤에 붙고, 고등학교 프로젝트는 항상 맨 뒤.
const roles = [
    {
        key: 'default',
        resume: ['univ-counseling', 'ai-agent-workflow', 'ai-education', 'light-crm', 'recording-module', 'pomopet'],
        label: { ko: '기본', en: 'General' },
        title: { ko: '소프트웨어 엔지니어', en: 'Software Engineer' },
        skills: 'Java (Spring Boot, JPA), Python (FastAPI), C, React Native (Expo), React.js, MySQL, AWS (EC2, RDS, ECS, SQS, S3)',
        featured: ['buddybird', 'mini-crm', 'alledin'],
        bullets: 6,
        order: [],
    },
    {
        key: 'pm',
        resume: ['teacher-agent', 'univ-counseling', 'ai-education', 'recording-module', 'pomopet'],
        summary: { ko: 'BuddyBird 3인 팀 팀장으로 문제 정의부터 출시, 마케팅, 분석까지 맡아 60개국, 누적 다운로드 2,000건 서비스로 키웠습니다. 인턴 때는 영업팀의 하루 5시간 전화 관리를 알림톡 Mini-CRM으로 2~3시간으로 줄였습니다.', en: 'As team lead of BuddyBird, I took it from problem definition through launch, marketing, and analytics to 60 countries and 2,000 downloads. As an intern I replaced 5 hours a day of phone follow-ups with a KakaoTalk Mini-CRM, down to 2–3 hours.' },
        label: { ko: 'PM', en: 'PM' },
        title: { ko: 'PM (프로덕트 매니저)', en: 'Product Manager' },
        skills: 'Jira, Notion, Slack, Figma, GA4, Looker Studio, ai-canvas.io (AI Agent workflow), Claude Code, Codex',
        featured: ['buddybird', 'mini-crm', 'ai-agent-workflow'],
        order: ['teacher-agent', 'univ-counseling', 'ai-education', 'recording-module', 'light-crm', 'alledin', 'distrip'],
        areas: ['기획', 'PM', '마케팅', '분석', '데이터', 'QA', '배포', '개발', '프론트엔드', '앱', '풀스택', '백엔드', 'AI 모델'],
    },
    {
        key: 'tpm',
        resume: ['univ-counseling', 'ai-agent-workflow', 'pomopet', 'alledin'],
        summary: { ko: 'BuddyBird 3인 팀 팀장으로 앱, 서버, AI 일정을 함께 진행하며 EAS, GitHub Actions, Maestro로 빌드, 테스트, 배포를 자동화했습니다. 판정에 수백 초가 걸리는 AI 서버는 응답 실패 시 데이터가 손실되지 않도록 SQS 큐로 연결했습니다.', en: 'Leading BuddyBird’s team of three, I ran app, server, and AI work together and automated build, test, and release with EAS, GitHub Actions, and Maestro. I connected the slow AI judging server through SQS so failed responses do not lose user data.' },
        label: { ko: 'TPM', en: 'TPM' },
        title: { ko: 'TPM (테크니컬 프로그램 매니저)', en: 'Technical Program Manager' },
        skills: 'Jira, GitHub Actions, EAS, Maestro (E2E), AWS (ECS, SQS, S3), Pulumi, Python (FastAPI), React Native (Expo), GA4',
        featured: ['buddybird', 'mini-crm', 'recording-module'],
        order: ['univ-counseling', 'ai-agent-workflow', 'teacher-agent', 'ai-education', 'alledin', 'light-crm'],
        areas: ['PM', '기획', '배포', 'QA', '백엔드', '앱', '개발', 'AI 모델', '데이터', '프론트엔드', '풀스택', '마케팅'],
    },
    {
        key: 'ai',
        resume: ['univ-counseling', 'teacher-agent', 'mini-crm'],
        summary: { ko: 'BuddyBird에서 분리 모델 3종이 앵무새 흉내까지 지우는 문제를 판별 방식으로 바꿔 풀었습니다. Perch 2.0 임베딩 기반 판별 모델로 논문 2편이 수상했고 PyTorch Day Korea 2026에서 발표했으며, 모델을 SQS, ECS 판정 서버로 실서비스에 올렸습니다.', en: 'At BuddyBird I solved separation models erasing parrot imitations by switching to classification. The Perch 2.0 embedding classifier won awards for two papers, was presented at PyTorch Day Korea 2026, and runs in production on an SQS and ECS judging server.' },
        label: { ko: 'AI Engineer', en: 'AI Engineer' },
        title: { ko: 'AI 엔지니어', en: 'AI Engineer' },
        skills: 'Python (FastAPI), C, Perch 2.0, Silero VAD, WebRTC AEC3, AWS (ECS, SQS, S3), ai-canvas.io',
        featured: ['buddybird', 'ai-education', 'ai-agent-workflow'],
        order: ['teacher-agent', 'univ-counseling', 'mini-crm', 'alledin'],
        areas: ['AI 모델', '데이터', '앱', '백엔드', '개발', '풀스택', '프론트엔드', '기획', 'PM', 'QA', '배포', '마케팅'],
    },
    {
        key: 'fullstack',
        resume: ['univ-counseling', 'mini-crm', 'boj-fetch', 'alledin'],
        summary: { ko: 'React Native 앱, FastAPI 서버, AI 모델까지 BuddyBird 전 구간을 만들어 60개국에 출시했습니다. React.js와 Spring Boot로 경량형 CRM을 기획부터 배포까지 혼자 만들어 KCC 2025에서 발표했습니다.', en: 'I built BuddyBird end to end, from the React Native app to the FastAPI server and AI model, and shipped it in 60 countries. I also built a lightweight CRM alone with React.js and Spring Boot, from planning to deployment, and presented it at KCC 2025.' },
        label: { ko: 'Full-stack', en: 'Full-stack' },
        title: { ko: '풀스택 엔지니어', en: 'Full-stack Engineer' },
        skills: 'Java (Spring Boot, JPA), Python (FastAPI), C, React.js, React Native (Expo), WebRTC, MySQL, AWS (EC2, RDS, ECS, SQS, S3)',
        featured: ['buddybird', 'light-crm', 'recording-module'],
        order: ['univ-counseling', 'mini-crm', 'alledin', 'buddybird-api-java', 'distrip', 'boj-fetch'],
        areas: ['풀스택', '앱', '프론트엔드', '백엔드', '개발', '기획', 'AI 모델', '데이터', '배포', 'QA', 'PM', '마케팅'],
    },
    {
        key: 'backend',
        resume: ['buddybird-api-java', 'univ-counseling', 'distrip', 'mini-crm'],
        summary: { ko: 'Java, Spring Boot로 Alledin, 경량형 CRM 서버를 만들었고, 운영 중인 BuddyBird 모바일 API를 Spring Boot, JPA로 다시 구현했습니다. BuddyBird에서는 SQS 큐로 AI 판정 서버를 연결해 60개국 서비스를 운영하고 있습니다.', en: 'I built Alledin and a lightweight CRM in Java and Spring Boot, and reimplemented BuddyBird’s live mobile API with Spring Boot and JPA. At BuddyBird I connected the AI judging server through SQS for a service running in 60 countries.' },
        label: { ko: 'Backend', en: 'Backend' },
        title: { ko: '백엔드 엔지니어 (Java)', en: 'Backend Engineer (Java)' },
        skills: 'Java (Spring Boot, Spring Security, JPA), Python (FastAPI), C, MySQL, PostgreSQL, AWS (EC2, RDS, ECS, SQS, S3), Docker, GitHub Actions',
        featured: ['buddybird', 'alledin', 'light-crm'],
        order: ['buddybird-api-java', 'distrip', 'mini-crm', 'iot-raspberrypi'],
        areas: ['백엔드', '데이터', '풀스택', '개발', 'AI 모델', '앱', '프론트엔드', '배포', 'QA', '기획', 'PM', '마케팅'],
    },
    {
        key: 'qa',
        resume: ['pomopet', 'alledin', 'light-crm'],
        summary: { ko: 'BuddyBird에서 출시 전 기능 시나리오를 직접 정의하고 PR 머지 전 Maestro E2E를 자동 실행했습니다. 간헐적으로 실패하던 E2E는 에뮬레이터 이미지를 바꿔 5개 중 5개 통과로 만들었고, 사용자 문의는 실서비스에서 재현해 수정했습니다.', en: 'At BuddyBird I defined pre-release scenarios and ran Maestro E2E before every PR merge. I fixed flaky E2E runs by changing the emulator image, reaching 5 of 5 passing flows, and reproduced user-reported bugs in production before fixing them.' },
        label: { ko: 'QA', en: 'QA' },
        title: { ko: 'QA 엔지니어', en: 'QA Engineer' },
        skills: 'Maestro (E2E), Android Emulator, GitHub Actions, EAS, TestFlight, Google Play, Jira',
        featured: ['buddybird', 'mini-crm', 'recording-module'],
        order: ['alledin', 'light-crm'],
        areas: ['QA', '배포', '개발', '앱', '프론트엔드', '풀스택', '백엔드', '기획', 'PM', 'AI 모델', '데이터', '마케팅'],
    },
];

export const roleByKey = (key) => roles.find((role) => role.key === key) || roles[0];

export default roles;
