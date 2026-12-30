import { notFound } from 'next/navigation';
import { projects } from '@/lib/project-index';
import { Actions, Capture } from '@/components/Portfolio';
import { FrameComparison } from '@/components/FrameComparison';
import EfvetExplorer from '@/components/EfvetExplorer';
import { resolveSlug } from './slugs';

const headings = [
  ['problem', 'The problem'], ['challenge', 'The hard part'],
  ['proof', 'Reproducible proof'], ['limit', 'What it does not do'],
] as const;

function note(text: string) {
  return text.split('`').map((part, i) => i % 2 ? <code key={i}>{part}</code> : part);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: requested } = await params;
  const slug = resolveSlug(requested);
  if (!slug) notFound();
  const project = projects[slug];
  if (slug !== requested) {
    const href = `/projects/${slug}/`;
    return <div className="portfolio-shell inner-page">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <a href={href}>Continue to {project.name}</a>
    </div>;
  }
  return (
    <article className="portfolio-shell inner-page detail">
      <header>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <Actions slug={slug} detail />
      </header>
      {slug === 'efvet' ? <EfvetExplorer /> : slug === 'frame-triage' ? <FrameComparison /> : (
        <figure className="case-visual">
          {project.demo ? <a href={project.demo.href} aria-label={project.demo.label}><Capture slug={slug} size="wide" /></a>
            : <Capture slug={slug} size="wide" />}
        </figure>
      )}
      {slug === 'lmms-nebula' && <figure className="native-loop">
        <figcaption>Low Tide Relay, recorded in LMMS</figcaption>
        <audio controls preload="none" aria-label="Listen to Low Tide Relay">
          <source src="/studies/low-tide-relay.m4a" type="audio/mp4" />
          <source src="/labs/lmms-session/low-tide-relay.ogg" type="audio/ogg" />
        </audio>
      </figure>}
      <div className="notes">
        {headings.map(([key, title]) => {
          const content = project[key];
          return <section key={key}>
            <h2>{title}</h2>
            {Array.isArray(content)
              ? <ul>{content.map(item => <li key={item}>{note(item)}</li>)}</ul>
              : <p>{note(content)}</p>}
          </section>;
        })}
      </div>
    </article>
  );
}
