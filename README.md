# kes02.github.io

정희진(Heejin Jung)의 이력서·포트폴리오 웹사이트 — **https://kes02.github.io**

A bilingual (Korean / English) résumé & portfolio single-page app, deployed to GitHub Pages.

## Features

- 🌐 **KO / EN toggle** — the whole site in both languages (choice persists; `?lang=en` gives a shareable English link)
- 📄 **Print-ready résumé** — the "Save as PDF" button renders a clean 1–2 page document via `@media print`
- 🗂️ **Portfolio** — project write-ups with downloadable PDFs
- 📊 **Anonymous analytics** — Google Analytics 4 (page views + a `save_resume_pdf` event)

## Tech stack

- React 19 (Create React App)
- react-router-dom 7
- gh-pages (deployment)

## Getting started

```bash
npm install
npm start        # dev server → http://localhost:3000
```

## Build & deploy

```bash
npm run build    # production build → build/
npm run deploy   # build + publish to the gh-pages branch (served by GitHub Pages)
```

## Velog sync

맥의 launchd 작업(`com.lumos.velog-sync`)이 매월 1일 10:00에 `src/scripts/syncVelog.js`를 실행해 velog GraphQL API(v3)에서 글을 가져온다.

- `public/velog/*.md` — 전체 글 본문 백업 (프런트매터 + markdown)
- `public/velog/index.json` — 전체 글 목록 (사이트가 미리보기에서 읽는다)
- `src/data/velog.json` — 사이드바에 노출할 최신 5개

사이드바의 글 제목을 누르면 velog로 나가지 않고 `/posts/:slug`에서 백업본을 바로 읽는다. 내용이 바뀐 게 없으면 커밋하지 않으므로, velog 글이 바뀌었을 때만 커밋이 생긴다. 변경이 있으면 `main`에 푸시하고, `.github/workflows/deploy.yml`이 빌드해 `gh-pages`에 배포한다.

- 바로 동기화하고 배포: `~/.local/share/velog-sync/run.sh` (실행 스크립트와 로그 `sync.log`는 이 맥에만 있고 레포에는 없다)
- 커밋 없이 파일만 갱신: `node src/scripts/syncVelog.js`

`.github/workflows/velog-sync.yml`은 velog가 GitHub Actions의 요청을 403으로 거절해 GitHub에서 비활성화했다.

## Structure

```
public/
  index.html                 # GA4 gtag + SPA 딥링크 복원
  404.html                   # GitHub Pages SPA 라우트 폴백
  velog/                     # velog 글 백업 + index.json (동기화 스크립트가 생성)
  portfolio/                 # portfolio PDFs
src/
  App.jsx                    # routes + GA4 page_view tracking
  components/Navbar.jsx      # navigation + language toggle + velog feed
  data/velog.json            # 최신 velog 글 (동기화 스크립트가 생성)
  i18n/LanguageContext.jsx   # KO/EN state (localStorage + ?lang=)
  pages/
    Home.jsx      / HomeEn.jsx
    Resume.jsx    / ResumeEn.jsx     # print-optimized résumé
    Portfolio.jsx / PortfolioEn.jsx
    Post.jsx                   # velog 글 미리보기 (/posts/:slug)
  scripts/syncVelog.js       # velog 수집 스크립트
```

## Branching

- `main` — source of truth
- `gh-pages` — built output published by `npm run deploy` (do not edit by hand)
