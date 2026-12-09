import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import resumeProjects from '../data/resumeProjects';
import resumeBriefs from '../data/resumeBriefs';
import { roleByKey } from '../data/roles';
import '../App.css';
import './posts.css';

const ARCHIVE_BASE = `${process.env.PUBLIC_URL}/velog`;
const PREVIEW_COUNT = 3;

// 첫 화면: 한 줄 소개 → 대표 프로젝트 3개 → 최근 글 3개
const defaultRole = roleByKey('default');
const projectById = new Map(resumeProjects.map((p) => [p.id, p]));
const featured = defaultRole.featured.map((id) => projectById.get(id)).filter(Boolean);

export default function Home() {
    const { lang } = useLanguage();
    const [state, setState] = useState({ status: 'loading', posts: [] });

    useEffect(() => {
        let cancelled = false;
        fetch(`${ARCHIVE_BASE}/index.json`)
            .then((response) => {
                if (!response.ok) throw new Error(`index ${response.status}`);
                return response.json();
            })
            .then((index) => {
                const posts = [...index].sort((a, b) => b.date.localeCompare(a.date)).slice(0, PREVIEW_COUNT);
                if (!cancelled) setState({ status: 'ready', posts });
            })
            .catch(() => { if (!cancelled) setState({ status: 'error', posts: [] }); });
        return () => { cancelled = true; };
    }, []);

    const copy = lang === 'en'
        ? {
            label: 'About me',
            intro: [
                'I started programming with C in high school and graduated from Ajou University in Software and Computer Engineering (Advanced Track).',
                'After 10 months at a startup, I completed the 17th Software Maestro program, where I built BuddyBird, a parrot speech-training app I run for users in 70 countries.',
                'My favorite quote is Steve Jobs’s “You have to trust that the dots will somehow connect in your future.” Working with Arduino C/C++ in my high school soccer robot club is what let me do well on a Raspberry Pi IoT project in my university System Programming course.',
                'So C, Python, Java, and even Swift: I am not a picky eater when it comes to languages. I care about open source, and coffee chats are always welcome ☕',
            ],
            projects: 'Featured projects', allProjects: 'All projects', title: 'Recent blog posts', all: 'All blog posts', loading: 'Loading…', error: 'Could not load posts.', velog: 'Open velog' }
        : {
            label: '소개',
            intro: [
                '고등학교 때 C언어로 프로그래밍을 시작해 아주대학교 소프트웨어 및 컴퓨터공학(심화과정)으로 졸업했습니다.',
                '스타트업에서 10개월간 일한 뒤 소프트웨어 마에스트로 17기를 수료했습니다. 이 과정에서 앵무새 말 학습 앱 BuddyBird를 만들어 운영하고 있으며, 70개국 사용자가 쓰고 있습니다.',
                '좋아하는 말은 스티브 잡스의 "You have to trust that the dots will somehow connect in your future"입니다. 고등학교 축구로봇 동아리에서 아두이노 C/C++을 다뤄 본 덕분에 대학교 시스템 프로그래밍 및 실습 수업의 라즈베리파이 IoT 프로젝트도 잘 해낼 수 있었습니다.',
                '그래서 C, Python, Java는 물론이고 Swift까지, 언어는 편식하지 않습니다. 오픈소스 기여에 관심이 많고, 커피챗은 언제나 환영입니다 ☕',
            ],
            projects: '대표 프로젝트', allProjects: '포트폴리오 전체 보기', title: '최근 블로그 글', all: '전체 블로그 보기', loading: '불러오는 중…', error: '글을 불러오지 못했습니다.', velog: 'velog에서 보기' };

    return (
        <div className="page-content posts-page home-preview">
            <section className="home-intro">
                <p className="home-intro-role">{copy.label}</p>
                {copy.intro.map((line) => <p key={line} className="home-intro-summary">{line}</p>)}
            </section>

            <section className="home-section">
                <div className="home-section-head">
                    <h2 className="posts-heading">{copy.projects}</h2>
                    <Link className="home-all-posts" to="/portfolio?kind=all">{copy.allProjects} →</Link>
                </div>
                <ul className="home-projects">
                    {featured.map((p) => (
                        <li key={p.id}>
                            <Link to={`/portfolio/${p.id}`} className="home-project-link">
                                <span className="home-project-title">{p[lang].title}</span>
                                <span className="home-project-lead">{resumeBriefs[p.id]?.[lang]?.lead || p[lang].desc}</span>
                                <span className="home-project-role">{p[lang].role}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="home-section">
                <div className="home-section-head">
                    <h2 className="posts-heading">{copy.title}</h2>
                    <Link className="home-all-posts" to="/posts">{copy.all} →</Link>
                </div>

                {state.status === 'loading' && <p className="posts-status">{copy.loading}</p>}
                {state.status === 'error' && (
                    <p className="posts-status">
                        {copy.error} <a href="https://velog.io/@kes02/posts" target="_blank" rel="noopener noreferrer">{copy.velog}</a>
                    </p>
                )}

                {state.status === 'ready' && (
                    <ul className="posts-list">
                        {state.posts.map((post) => (
                            // 제목, 날짜, 요약, 태그를 항상 4칸으로 둬서 옆 카드와 줄을 맞춤
                            <li key={post.slug} className="posts-item home-post">
                                <Link to={`/posts/${post.slug}`} className="posts-item-link">
                                    <span className="posts-item-title">{post.title}</span>
                                </Link>
                                <span className="posts-item-date">{post.date}</span>
                                <p className="posts-item-summary">{post.summary}</p>
                                <p className="posts-item-tags">
                                    {(post.tags || []).map((name) => <span key={name} className="posts-item-tag">#{name}</span>)}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
