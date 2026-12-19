import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../App.css';
import './resume.css';
import { useLanguage } from '../i18n/LanguageContext';
import roles, { roleByKey } from '../data/roles';
import resumeProjects, { orderItems, orderProjects } from '../data/resumeProjects';
import resumeData from '../data/resumeData';
import resumeBriefs from '../data/resumeBriefs';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

// 같은 영역(백엔드 등)의 항목은 한 번만 라벨을 달고 묶는다. 순서는 첫 등장 위치를 따른다.
function groupByArea(bullets) {
    const groups = [];
    bullets.forEach((b) => {
        const g = b.area && groups.find((x) => x.area?.ko === b.area.ko);
        if (g) g.items.push(b);
        else groups.push({ area: b.area, items: [b] });
    });
    return groups;
}

function FeaturedProject({ project, lang, role, labels, limit = 5 }) {
    const c = project[lang];
    const brief = resumeBriefs[project.id];
    const bullets = orderItems(brief.bullets, role).slice(0, limit);
    return (
        <article className="rs-project">
            <header className="rs-project-head">
                <h3>
                    {c.title}
                    {brief[lang].team && <span className="rs-project-role"> | {brief[lang].team}</span>}
                    <Link className="rs-link no-print" to={`/portfolio/${project.id}`}>{labels.more} →</Link>
                </h3>
                <span className="rs-period">{c.period}</span>
            </header>
            <p className="rs-lead">{brief[lang].lead || brief[lang].line}</p>
            {bullets.length > 0 && (
                <ul className="rs-items">
                    {groupByArea(bullets).map((g) => (
                        g.items.length === 1 || !g.area ? (
                            g.items.map((b) => (
                                <li key={b.ko}>{b.area && <><b className="rs-bullet-role">{b.area[lang]}</b>: </>}{b[lang]}</li>
                            ))
                        ) : (
                            <li key={g.area.ko}>
                                <b className="rs-bullet-role">{g.area[lang]}</b>
                                <ul className="rs-subitems">
                                    {g.items.map((b) => <li key={b.ko}>{b[lang]}</li>)}
                                </ul>
                            </li>
                        )
                    ))}
                </ul>
            )}
            <p className="rs-stack rs-print-hide"><b>{labels.stack}</b> {c.stack}</p>
        </article>
    );
}

function CompactProject({ project, lang, labels }) {
    const c = project[lang];
    return (
        <li className="rs-row">
            <span>
                <b>{c.title}</b>: {resumeBriefs[project.id][lang].line}
                <Link className="rs-link no-print" to={`/portfolio/${project.id}`}>{labels.more} →</Link>
            </span>
            <span className="rs-period">{c.period}</span>
        </li>
    );
}

export default function Resume() {
    const { lang } = useLanguage();
    const [searchParams, setSearchParams] = useSearchParams();
    const role = roleByKey(searchParams.get('role'));
    const [picking, setPicking] = useState(false);
    const [pendingPrint, setPendingPrint] = useState(false);
    const dialogRef = useRef(null);

    const d = resumeData[lang];
    const s = d.sections;
    const { featured } = orderProjects(resumeProjects, role);
    // 이력서에는 직무별로 고른 프로젝트만, 고등학교는 RAPID만 넣는다. 전체 목록은 포트폴리오에 있다.
    const byId = new Map(resumeProjects.map((p) => [p.id, p]));
    const projects = role.resume.map((id) => byId.get(id)).filter((p) => p && !featured.includes(p));
    const schoolProjects = ['robot-rapid'].map((id) => byId.get(id)).filter(Boolean);

    const selectRole = (key) => {
        const next = new URLSearchParams(searchParams);
        if (key === 'default') next.delete('role'); else next.set('role', key);
        setSearchParams(next, { replace: true });
    };

    const printAs = (key) => {
        selectRole(key);
        setPicking(false);
        setPendingPrint(true);
        if (window.gtag) window.gtag('event', 'save_resume_pdf', { language: lang, role: key });
    };

    // 고른 직무로 다시 그린 뒤에 인쇄한다. 파일 이름이 직무를 따라가도록 잠시 제목을 바꾼다.
    useEffect(() => {
        if (!pendingPrint) return undefined;
        const previous = document.title;
        document.title = `${d.name}_${lang === 'en' ? 'Resume' : '이력서'}_${role.label.en}`;
        const frame = requestAnimationFrame(() => {
            window.print();
            document.title = previous;
            setPendingPrint(false);
        });
        return () => cancelAnimationFrame(frame);
    }, [pendingPrint, role, d.name, lang]);

    useEffect(() => {
        if (!picking) return undefined;
        dialogRef.current?.querySelector('button')?.focus();
        const onKey = (event) => { if (event.key === 'Escape') setPicking(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [picking]);

    return (
        <div className="page-content resume">
            <div className="rs-toolbar no-print">
                <div className="rs-roles" role="group" aria-label={d.ui.viewAs}>
                    <span className="rs-roles-label">{d.ui.viewAs}</span>
                    {roles.map((r) => (
                        <button
                            key={r.key}
                            type="button"
                            className={r.key === role.key ? 'rs-chip active' : 'rs-chip'}
                            aria-pressed={r.key === role.key}
                            onClick={() => selectRole(r.key)}
                        >
                            {r.label[lang]}
                        </button>
                    ))}
                </div>
                <button type="button" className="print-button" onClick={() => setPicking(true)}>🖨️ {d.ui.printAs(role.label[lang])}</button>
            </div>

            {picking && (
                <div className="rs-modal-backdrop no-print" onClick={() => setPicking(false)}>
                    <div className="rs-modal" role="dialog" aria-modal="true" aria-labelledby="rs-pick-title" ref={dialogRef} onClick={(event) => event.stopPropagation()}>
                        <h2 id="rs-pick-title">{d.ui.pick}</h2>
                        <p className="rs-modal-current">{d.ui.current}: <b>{role.label[lang]}</b> ({role.title[lang]})</p>
                        <div className="rs-modal-roles">
                            {roles.map((r) => (
                                <button key={r.key} type="button" className={r.key === role.key ? 'rs-chip active' : 'rs-chip'} onClick={() => printAs(r.key)}>
                                    <span className="rs-modal-role">{r.label[lang]}</span>
                                    <span className="rs-modal-role-title">{r.title[lang]}</span>
                                </button>
                            ))}
                        </div>
                        <button type="button" className="rs-cancel" onClick={() => setPicking(false)}>{d.ui.cancel}</button>
                    </div>
                </div>
            )}

            <header className="rs-header rs-print-only">
                <h1 className="rs-name rs-print-only">{d.name}</h1>
                <p className="rs-title">{role.title[lang]}</p>
                <p className="rs-contact rs-print-only">
                    <a href="mailto:hjjung1220@gmail.com">hjjung1220@gmail.com</a>
                    {' | '}<a href="https://github.com/kes02" {...ext}>github.com/kes02</a>
                    {' | '}<a href="https://kes02.github.io" {...ext}>kes02.github.io</a>
                </p>
            </header>

            {/* 1장: 기술과 대표 프로젝트 */}
            <section className="rs-section">
                <h2>{d.labels.skills}</h2>
                <p className="rs-skill-line">{role.skills}</p>
            </section>

            <section className="rs-section">
                <h2>{s.featured}</h2>
                {featured.map((p) => <FeaturedProject key={p.id} project={p} lang={lang} role={role} labels={d.labels} limit={role.bullets || 5} />)}
            </section>

            {/* 2장부터: 경력, 그 밖의 프로젝트, 수상, 학력 */}
            <section className="rs-section rs-page-start">
                <h2>{s.experience}</h2>
                <ul className="rs-list">
                    {d.experience.map((e) => (
                        <li key={e.title + e.period} className="rs-row">
                            <span><b>{e.org} {e.title}</b>: {e.summary}</span>
                            <span className="rs-period">{e.period}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rs-section">
                <h2>{s.projects}</h2>
                {projects.map((p) => <FeaturedProject key={p.id} project={p} lang={lang} role={role} labels={d.labels} limit={99} />)}
            </section>

            <section className="rs-section">
                <h2>{s.school}</h2>
                <ul className="rs-list">{schoolProjects.map((p) => <CompactProject key={p.id} project={p} lang={lang} labels={d.labels} />)}</ul>
            </section>

            <section className="rs-section">
                <h2>{s.awards}</h2>
                <ul className="rs-list">
                    {d.awards.map((award) => {
                        const a = typeof award === 'string' ? award : award.text;
                        const href = typeof award === 'string' ? null : award.href;
                        const m = a.match(/^(.*) \(([^()]*)\)$/);
                        return (
                            <li key={a} className="rs-row">
                                <span>{m ? m[1] : a}{href && <a className="rs-link no-print" href={href} {...ext}>{d.labels.source} ↗</a>}</span>
                                {m && <span className="rs-period">{m[2]}</span>}
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section className="rs-section">
                <h2>{s.papers}</h2>
                <ul className="rs-list">
                    {d.papers.map((p) => (
                        <li key={p.href}>{p.text} <a className="rs-link no-print" href={p.href} {...ext}>({d.labels.paper})</a></li>
                    ))}
                </ul>
            </section>

            <section className="rs-section">
                <h2>{s.openSource}</h2>
                <p className="rs-os-head">
                    <b><a href={d.openSource.href} {...ext}>{d.openSource.name}</a></b>: {d.openSource.summary}
                </p>
                <ul className="rs-list">
                    {d.openSource.prs.map((pr) => (
                        <li key={pr.n} className="rs-row">
                            <span><a href={`${d.openSource.href}/pull/${pr.n}`} {...ext}>#{pr.n}</a> {pr.text}</span>
                            <span className="rs-period">{pr.date}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rs-section">
                <h2>{s.activities}</h2>
                <ul className="rs-list">
                    {d.activities.map((a) => (
                        <li key={a.title} className="rs-row">
                            <span><b>{a.title}</b>{a.detail ? `: ${a.detail}` : ''}</span>
                            <span className="rs-period">{a.period}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rs-section">
                <h2>{s.certs}</h2>
                <p className="rs-inline">{d.certs.join(', ')}</p>
            </section>

            <section className="rs-section">
                <h2>{s.education}</h2>
                <ul className="rs-list">
                    {d.education.map((e) => (
                        <li key={e.school} className="rs-row">
                            <span><b>{e.school}</b>, {e.detail}</span>
                            <span className="rs-period">{e.period}</span>
                        </li>
                    ))}
                </ul>
            </section>


        </div>
    );
}
