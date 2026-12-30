import { projects, type Slug } from '@/lib/project-index';

const half = '(min-width: 1216px) 548px, (min-width: 1024px) calc(50vw - 60px), (min-width: 700px) calc(50vw - 44px), calc(100vw - 40px)';
const sizes = {
  lead: '(min-width: 1216px) 652px, (min-width: 1024px) 54vw, (min-width: 700px) calc(100vw - 64px), calc(100vw - 40px)',
  half,
  third: `(min-width: 1216px) 356px, (min-width: 1024px) calc(33vw - 48px), ${half}`,
  wide: '(min-width: 1216px) 1120px, (min-width: 1024px) calc(100vw - 96px), (min-width: 700px) calc(100vw - 64px), calc(100vw - 40px)',
};

type Size = keyof typeof sizes;

export function Capture({ slug, size }: { slug: Slug; size: Size }) {
  const path = `/cards/${slug}`;
  const lead = size === 'lead';
  return (
    // The static export ships these three crops without an image server.
    // eslint-disable-next-line @next/next/no-img-element
    <img className="capture" src={`${path}-800.webp`} alt={projects[slug].alt}
      srcSet={`${path}-480.webp 480w, ${path}-800.webp 800w, ${path}-1440.webp 1440w`}
      sizes={size === 'third' && slug === 'activitymux' ? `(min-width: 700px) and (max-width: 1023px) calc(100vw - 64px), ${sizes.third}` : sizes[size]}
      width={1440} height={900} loading={lead ? 'eager' : 'lazy'}
      fetchPriority={lead ? 'high' : undefined} />
  );
}

export function Actions({ slug, detail = false }: { slug: Slug; detail?: boolean }) {
  const { name, demo, repo } = projects[slug];
  const action = !detail && (slug === 'activitymux' || slug === 'minnen')
    ? { label: 'Project details', href: `/projects/${slug}/` } : demo;
  return (
    <div className="project-actions">
      {action && <a href={action.href} data-track="project_click" data-track-label={`${name} ${action.label}`}>{action.label}</a>}
      {detail && slug === 'photon-trail' && <a href="/labs/photon-trail/?review=CP-276">Counterform review</a>}
      <a href={`https://github.com/NaxeCode/${repo}`} aria-label={`Source for ${name}`} data-track="project_click" data-track-label={`${name} source`}>Source</a>
    </div>
  );
}

export function ProjectCard({ slug, size = 'half' }: { slug: Slug; size?: Size }) {
  const project = projects[slug];
  const lead = size === 'lead';
  return (
    <article className={`project-card card-${size}`}>
      <Capture slug={slug} size={size} />
      <div className="card-copy">
        <h2><a href={`/projects/${slug}/`} data-track="project_click" data-track-label={project.name}>{project.name}</a></h2>
        <p>{project.summary}</p>
        {lead && <p className="result">176 tests passed. I reviewed 91 migrations from six public repositories. The explorer compares 7 errors in the unsafe example with none in the staged change.</p>}
        <p className="stack">{project.stack}</p>
        <Actions slug={slug} />
      </div>
    </article>
  );
}
