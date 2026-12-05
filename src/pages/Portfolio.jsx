import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import portfolioProjects from '../data/portfolioProjects';
import resumeProjects, { orderProjects } from '../data/resumeProjects';
import resumeBriefs from '../data/resumeBriefs';
import roles, { roleByKey } from '../data/roles';
import '../App.css';
import './resume.css';

const richById = new Map(portfolioProjects.map((p) => [p.id, p]));

// 분류: 팀 / 개인 / 회사 / 대학교 / 고등학교
const KINDS = ['team', 'personal', 'work', 'univ', 'school'];
const KIND_BY_ID = {
    buddybird: 'team', alledin: 'team', distrip: 'team',
    'mini-crm': 'work', 'recording-module': 'work', 'ai-agent-workflow': 'work', 'ai-education': 'work', 'teacher-agent': 'work', 'univ-counseling': 'work',
    'iot-raspberrypi': 'univ',
};
const kindOf = (p) => (p.school ? 'school' : KIND_BY_ID[p.id] || 'personal');

// 목록 카드: 제목 / 프로젝트 설명 / 역할과 기술 스택
function Item({ project, lang, copy }) {
    const c = project[lang];
    const rich = richById.get(project.id);
    const desc = resumeBriefs[project.id]?.[lang]?.lead || c.desc;
    return (
        <article className="portfolio-list-item">
            <div>
                <div className="portfolio-list-titlerow">
                    <h2><Link to={`/portfolio/${project.id}`}>{c.title}</Link></h2>
                    <span className="portfolio-list-period">{c.period}</span>
                </div>
                {desc && <p className="portfolio-list-desc">{desc}</p>}
                <div className="portfolio-list-meta">
                    <p className="portfolio-list-role">{c.role}</p>
                    {c.stack && <p className="portfolio-list-stack">{c.stack}</p>}
                </div>
            </div>
            <div className="portfolio-index-actions">
                {(rich?.pdf || project.pdf)?.[lang] && <a className="portfolio-pdf-link" href={(rich?.pdf || project.pdf)[lang]} download>{copy.download} ↓</a>}
                <Link className="portfolio-view-link" to={`/portfolio/${project.id}`}>{copy.view} →</Link>
            </div>
        </article>
    );
}

export default function Portfolio() {
    const { lang } = useLanguage();
    const [searchParams, setSearchParams] = useSearchParams();
    const role = roleByKey(searchParams.get('role'));
    const { featured, rest } = orderProjects(resumeProjects, role);

    const copy = lang === 'en'
        ? {
            allYears: 'All', schoolYear: 'High school', byYear: 'By year', byKind: 'Project type',
            views: { featured: 'Featured', all: 'All', team: 'Team', personal: 'Personal', work: 'Work', univ: 'University', school: 'High school' }, univTitle: 'University projects', seeAll: 'See all projects',
            all: 'Download featured portfolio PDF', view: 'Read project', download: 'Download PDF', viewAs: 'View by role',
            featured: 'Featured', more: 'More projects', schoolTitle: 'High school projects',
        }
        : {
            allYears: '전체', schoolYear: '고등학교', byYear: '연도별 보기', byKind: '프로젝트 분류',
            views: { featured: '대표 프로젝트', all: '전체', team: '팀', personal: '개인', work: '회사', univ: '대학교', school: '고등학교' }, univTitle: '대학교 프로젝트', seeAll: '전체 프로젝트 보기',
            all: '대표 포트폴리오 PDF 다운로드', view: '프로젝트 보기', download: 'PDF 다운로드', viewAs: '직무별 보기',
            featured: '대표 프로젝트', more: '프로젝트', schoolTitle: '고등학교 프로젝트',
        };

    const setParams = (changes) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(changes).forEach(([name, value]) => { if (value === null) next.delete(name); else next.set(name, value); });
        setSearchParams(next, { replace: true });
    };
    const setParam = (name, value) => setParams({ [name]: value });

    const yearOf = (p) => (p.school ? 'school' : String(Math.floor(p.sort / 100)));
    const years = [...new Set(resumeProjects.filter((p) => !p.school).map(yearOf))].sort((a, b) => b.localeCompare(a));
    const yearParam = searchParams.get('year');
    const year = yearParam === 'school' || years.includes(yearParam) ? yearParam : null;
    // 처음 열면 대표 프로젝트 3개만. 전체, 팀, 개인, 회사 및 학교로 바꿀 수 있음
    const kindParam = searchParams.get('kind');
    const view = ['all', ...KINDS].includes(kindParam) ? kindParam : 'featured';
    const byKind = (p) => !KINDS.includes(view) || kindOf(p) === view;

    const yearProjects = year ? [...featured, ...rest].filter((p) => yearOf(p) === year && byKind(p)).sort((a, b) => b.sort - a.sort) : [];
    const groups = view === 'featured' ? [{ key: 'featured', title: copy.featured, items: featured }] : [
        { key: 'featured', title: copy.featured, items: featured.filter(byKind) },
        { key: 'more', title: copy.more, items: rest.filter((p) => !['univ', 'school'].includes(kindOf(p)) && byKind(p)) },
        { key: 'univ', title: copy.univTitle, items: rest.filter((p) => kindOf(p) === 'univ' && byKind(p)) },
        { key: 'school', title: copy.schoolTitle, items: rest.filter((p) => p.school && byKind(p)) },
    ].filter((g) => g.items.length > 0);

    return (
        <main className="portfolio-index page-content">
            <header className="portfolio-index-header">
                <div className="portfolio-index-top">
                    <div className="portfolio-kinds" role="group" aria-label={copy.byKind}>
                        {['featured', 'all', ...KINDS].map((k) => {
                            const active = k === view && !(k === 'featured' && year);
                            return (
                                <button key={k} type="button" className={active ? 'rs-chip active' : 'rs-chip'} aria-pressed={active} onClick={() => setParams(k === 'featured' ? { kind: null, year: null } : { kind: k })}>
                                    {copy.views[k]}
                                </button>
                            );
                        })}
                    </div>
                    <a className="portfolio-all-download" href={lang === 'en' ? '/portfolio/RepresentativePortfolio_EN.pdf?v=20261205' : '/portfolio/RepresentativePortfolio.pdf?v=20261205'} download>{copy.all} ↓</a>
                </div>
                <div className="rs-roles portfolio-roles" role="group" aria-label={copy.viewAs}>
                    <span className="rs-roles-label">{copy.viewAs}</span>
                    {roles.map((r) => (
                        <button key={r.key} type="button" className={r.key === role.key ? 'rs-chip active' : 'rs-chip'} aria-pressed={r.key === role.key} onClick={() => setParam('role', r.key === 'default' ? null : r.key)}>
                            {r.label[lang]}
                        </button>
                    ))}
                </div>
                <div className="rs-roles portfolio-roles" role="group" aria-label={copy.byYear}>
                    <span className="rs-roles-label">{copy.byYear}</span>
                    {[null, ...years, 'school'].map((y) => (
                        <button key={y || 'all'} type="button" className={y === year ? 'rs-chip active' : 'rs-chip'} aria-pressed={y === year} onClick={() => setParams({ year: y, kind: view === 'featured' && y ? 'all' : kindParam })}>
                            {y === null ? copy.allYears : y === 'school' ? copy.schoolYear : y}
                        </button>
                    ))}
                </div>
            </header>

            {year ? (
                <>
                    <h2 className="portfolio-group-title">{year === 'school' ? copy.schoolTitle : year}</h2>
                    <div className="portfolio-list">
                        {yearProjects.map((p) => <Item key={p.id} project={p} lang={lang} copy={copy} />)}
                    </div>
                </>
            ) : (
                <>
                    {groups.map((g) => (
                        <section key={g.key}>
                            <h2 className="portfolio-group-title">{g.title}</h2>
                            <div className="portfolio-list">
                                {g.items.map((p) => <Item key={p.id} project={p} lang={lang} copy={copy} />)}
                            </div>
                        </section>
                    ))}
                    {view === 'featured' && (
                        <button type="button" className="portfolio-see-all" onClick={() => setParam('kind', 'all')}>{copy.seeAll} →</button>
                    )}
                </>
            )}
        </main>
    );
}
