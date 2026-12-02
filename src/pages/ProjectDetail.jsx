import { Link, Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import portfolioProjects from '../data/portfolioProjects';
import resumeProjects from '../data/resumeProjects';
import '../App.css';

export default function ProjectDetail() {
    const { projectId } = useParams();
    const { lang } = useLanguage();
    const rich = portfolioProjects.find(item => item.id === projectId);
    const base = resumeProjects.find(item => item.id === projectId);

    if (!rich && !base) return <Navigate to="/portfolio" replace />;

    const r = base?.[lang];
    const content = rich ? rich[lang] : {
        title: r.title,
        subtitle: '',
        summary: r.why,
        period: r.period,
        role: r.role,
        result: r.result,
        stack: r.stack ? r.stack.split(', ') : [],
    };
    const copy = lang === 'en'
        ? { back: 'Portfolio', pdf: 'Download PDF', features: 'What it does', work: 'My contribution', why: 'Background', solved: 'Problem solving', photos: 'Photos', links: 'Related links', awards: 'Awards and results', others: 'Planning and implementation', problem: 'Problem', cause: 'Cause', solution: 'Solution', result: 'Result', built: 'Built', stack: 'Technology', architecture: 'System architecture', paper: 'Read paper', link: 'Visit' }
        : { back: '포트폴리오', pdf: 'PDF 다운로드', features: '주요 기능', work: '담당한 일', why: '프로젝트 배경', solved: '문제 해결', photos: '사진', links: '관련 링크', awards: '수상과 결과', others: '기획과 구현', problem: '문제', cause: '원인', solution: '해결', result: '결과', built: '구현', stack: '기술 스택', architecture: '시스템 구조', paper: '논문 보기', link: '바로가기' };

    // 문제 해결 칸에는 문제가 기록된 개발 항목만 둔다. 기획, PM, 마케팅과 문제 없는 구현은 따로 모은다.
    const isPlanning = item => /기획|PM|마케팅/.test(item.ko.area);
    const all = base ? base.items : [];
    const items = all.filter(item => item.ko.problem && !isPlanning(item)).map(item => item[lang]);
    const others = all.filter(item => !item.ko.problem || isPlanning(item)).map(item => item[lang]);
    const external = rich?.external || base?.link;
    const pdf = (rich?.pdf || base?.pdf)?.[lang];

    return (
        <main className="portfolio-detail page-content">
            <Link className="portfolio-back no-print" to="/portfolio">← {copy.back}</Link>
            <header className="portfolio-detail-header">
                <div>
                    <h1>{content.title}</h1>
                    {content.subtitle && <p className="portfolio-detail-subtitle">{content.subtitle}</p>}
                    {rich && <p className="portfolio-detail-summary">{content.summary}</p>}
                </div>
                <dl className="portfolio-meta">
                    <div><dt>{lang === 'en' ? 'Period' : '기간'}</dt><dd>{content.period}</dd></div>
                    <div><dt>{lang === 'en' ? 'Role' : '역할'}</dt><dd>{content.role}</dd></div>
                </dl>
            </header>

            {content.result && !base?.school && <p className="portfolio-result">{content.result}</p>}

            {(pdf || external || rich?.paper) && <div className="portfolio-detail-actions no-print">
                {pdf && <a className="portfolio-primary-link" href={pdf} download>{copy.pdf} ↓</a>}
                {external && <a href={external} target="_blank" rel="noopener noreferrer">{content.externalLabel || copy.link} ↗</a>}
                {rich?.paper && <a href={rich.paper} target="_blank" rel="noopener noreferrer">{copy.paper} ↗</a>}
            </div>}

            {rich?.image && <figure className={`portfolio-visual portfolio-visual-${rich.id}`}><img src={typeof rich.image === 'string' ? rich.image : rich.image[lang]} alt={content.subtitle || content.title} /></figure>}

            {base?.images?.length > 0 && <section className="portfolio-gallery">
                <h2>{copy.photos}</h2>
                <div className="portfolio-gallery-grid">
                    {base.images.map(img => (
                        <figure key={img.src}>
                            <img src={img.src} alt={img[lang]} loading="lazy" />
                            <figcaption>{img[lang]}</figcaption>
                        </figure>
                    ))}
                </div>
                {base.imageNote && <p className="portfolio-gallery-note">{base.imageNote[lang]}</p>}
            </section>}

            {r?.why && <section className="portfolio-why">
                <h2>{copy.why}</h2>
                <p>{r.why}</p>
            </section>}

            {items.length > 0 && <section className="portfolio-solved">
                <h2>{copy.solved}</h2>
                <div className="portfolio-solved-list">
                    {items.map((item, index) => (
                        <article key={item.area + index}>
                            <h3>{item.area}</h3>
                            <dl>
                                {item.problem && <div><dt>{copy.problem}</dt><dd>{item.problem}</dd></div>}
                                {item.cause && <div><dt>{copy.cause}</dt><dd>{item.cause}</dd></div>}
                                <div><dt>{copy.solution}</dt><dd>{item.solution}</dd></div>
                                {item.result && <div><dt>{copy.result}</dt><dd>{item.result}</dd></div>}
                            </dl>
                        </article>
                    ))}
                </div>
            </section>}

            {others.length > 0 && <section className="portfolio-others">
                <h2>{copy.others}</h2>
                <ul>
                    {others.map((item, index) => (
                        <li key={item.area + index}>
                            <b>{item.area}</b> {item.problem && `${item.problem} `}{item.solution}{item.result && ` (${item.result})`}
                        </li>
                    ))}
                </ul>
            </section>}

            {rich && <div className="portfolio-detail-grid">
                <section>
                    <h2>{copy.features}</h2>
                    <ul>{content.features.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
                <section>
                    <h2>{copy.work}</h2>
                    <ul>{content.work.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
            </div>}

            {content.details && <section className="portfolio-story">
                <h2>{lang === 'en' ? 'Process and decisions' : '구현 과정과 판단'}</h2>
                <div className="portfolio-story-grid">{content.details.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
            </section>}

            {content.review && <section className="portfolio-review">
                <div className="portfolio-review-heading"><h2>{content.review.title}</h2><span>{content.review.period}</span></div>
                <p>{content.review.intro}</p>
                <div className="portfolio-review-metrics">
                    {content.review.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
                </div>
                <h3>{content.review.pipelineTitle}</h3>
                <ol>{content.review.pipeline.map(step => <li key={step}>{step}</li>)}</ol>
                <p>{content.review.validation}</p>
                <p className="portfolio-review-note">{content.review.next}</p>
            </section>}

            {rich?.diagram && <section className="portfolio-architecture"><h2>{copy.architecture}</h2><img src={rich.diagram} alt={`${content.title} ${copy.architecture}`} /></section>}

            {content.result && base?.school && <section className="portfolio-awards">
                <h2>{/상|위|Award|place/.test(content.result) ? copy.awards : copy.result}</h2>
                <ul>{content.result.split(/, (?=[^)]*(?:\(|$))/).map(item => <li key={item}>{item}</li>)}</ul>
            </section>}

            {base?.links?.length > 0 && <section className="portfolio-links">
                <h2>{copy.links}</h2>
                <ul>{base.links.map(l => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l[lang]} ↗</a></li>)}</ul>
            </section>}

            {content.stack?.length > 0 && <section className="portfolio-stack">
                <h2>{copy.stack}</h2>
                <ul>{content.stack.map(item => <li key={item}>{item}</li>)}</ul>
            </section>}
        </main>
    );
}
