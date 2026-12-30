import { getStudy } from "@/lib/case-studies";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, loadCopy } from "@/lib/data-loader";
import { OutboundLink } from "@/components/TrackedLink";
import { IdentityRow } from "@/components/IdentityRow";
import { getBrand } from "@/lib/brand";
import { LEGACY_SLUG_MAP } from "./slugs";

const watchlistShots = [
  { src: '/projects/landing-header.png', alt: 'watchlog landing page' },
  { src: '/projects/demo-your-collection.png', alt: 'watchlog collection view' },
];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: requested } = await params;
  const slug = LEGACY_SLUG_MAP.get(requested) ?? requested;
  const study = getStudy(slug);
  if (study) return <CaseStudyPage study={study} />;
  const project = getProjectBySlug(slug);
  const copy = loadCopy();

  if (!project) {
    notFound();
  }

  const stack = [
    { label: copy.projectsDetail.stack.frontend, items: project.stack?.frontend },
    { label: copy.projectsDetail.stack.backend, items: project.stack?.backend },
    { label: copy.projectsDetail.stack.database, items: project.stack?.database },
    { label: copy.projectsDetail.stack.tools, items: project.stack?.tools },
  ].filter((group) => group.items && group.items.length > 0);
  const isWatchlist = project.slug === "watchlog";

  return (
    <div className="portfolio-shell archive-project">
      <article className="section-fade space-y-8">
        <header className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <IdentityRow brand={getBrand(project)} title={project.title} as="h1" titleClassName="text-3xl" />
            <span className="meta pt-2">{project.year}</span>
          </div>
          <p className="lead">{project.summary}</p>
          {(project.demo || (project.sourcePublished && project.github)) && (
            <div className="flex flex-wrap gap-3">
              {project.sourcePublished && project.github && (
                <OutboundLink href={project.github} label={`${project.title} GitHub`} className="project-action">
                  {copy.projectsDetail.viewCode}
                </OutboundLink>
              )}
              {project.demo && (
                <OutboundLink href={project.demo} label={`${project.title} live site`} className="project-action">
                  {copy.projectsDetail.liveSite}
                </OutboundLink>
              )}
            </div>
          )}
        </header>

        {isWatchlist && (
          <div className="grid gap-4 sm:grid-cols-2">
            {watchlistShots.map((shot) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={1200}
                height={675}
                sizes="(max-width: 640px) 100vw, 380px"
                priority
                className="w-full rounded-lg border border-border/60 object-cover"
              />
            ))}
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <section className="entry space-y-3">
            <ul className="body list-disc space-y-2 pl-5 marker:text-border">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="entry space-y-3">
          <h2 className="eyebrow">{copy.projectsDetail.description}</h2>
          <p className="body">{project.description}</p>
        </section>

        {stack.length > 0 && (
          <section className="entry grid gap-6 sm:grid-cols-2">
            {stack.map((group) => (
              <div key={group.label} className="space-y-2">
                <h3 className="eyebrow">{group.label}</h3>
                <ul className="body space-y-1">
                  {group.items!.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {isWatchlist && (
          <section className="entry space-y-3">
            <h2 className="eyebrow">Architecture</h2>
            <Image
              src="/projects/cosmic-watchlist-architecture.png"
              alt="watchlog architecture diagram"
              className="fade-quick w-full rounded-lg border border-border/60 object-cover"
              width={1200}
              height={675}
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </section>
        )}

        <section className="entry space-y-3">
          <h2 className="eyebrow">{copy.projectsDetail.tags}</h2>
          <p className="tags">
            {project.tags.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </p>
        </section>
      </article>
    </div>
  );
}
