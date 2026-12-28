import type { CaseStudy } from '@/lib/case-studies';
import { StudyVisual } from './Portfolio';

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <article className="portfolio-shell reading-page case-page">
      <header>
        <h1>{study.name}</h1>
        <p>{study.summary}</p>
        <a href={study.lab} data-track="project_click" data-track-label={`${study.name} - Lab`}>{study.action}</a>
      </header>
      <figure className="case-visual">
        <StudyVisual study={study} />
        <figcaption>{study.caption}</figcaption>
      </figure>
      {study.slug === 'lmms-nebula' && (
        <figure className="native-loop">
          <figcaption>Low Tide Relay, recorded in LMMS (10s)</figcaption>
          <audio controls preload="none" aria-label="Listen to Low Tide Relay">
            <source src="/studies/low-tide-relay.m4a" type="audio/mp4" />
            <source src="/labs/lmms-session/low-tide-relay.ogg" type="audio/ogg" />
          </audio>
        </figure>
      )}
      {study.sections.map(section => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
          {section.link && <a href={section.link.href} data-track="project_click" data-track-label={`${study.name} - ${section.link.label}`}>{section.link.label}</a>}
        </section>
      ))}
      {study.sources.length > 0 && (
        <section>
          <h2>Source code</h2>
          <ul className="sources">
            {study.sources.map(source => (
              <li key={source.href}>
                <a href={source.href} data-track="project_click" data-track-label={`${study.name} - ${source.title}`}>{source.title}</a>
                <p>{source.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
