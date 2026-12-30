import Link from 'next/link';
import { ProjectCard } from '@/components/Portfolio';
import { experiments, gallery, projects } from '@/lib/project-index';

export const metadata = {
  title: 'Projects | Aladdin Ali',
  description: 'Software projects and interactive labs by Aladdin Ali.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return (
    <div className="portfolio-shell inner-page">
      <h1>Projects</h1>
      <div className="card-grid">
        {gallery.map(slug => <ProjectCard key={slug} slug={slug} />)}
      </div>
      <section className="experiments">
        <h2>Experiments</h2>
        {experiments.map(slug => <Link key={slug} href={`/projects/${slug}/`}>{projects[slug].name}</Link>)}
      </section>
      <p className="archive-links"><a href="https://github.com/NaxeCode/heatshift">Kruu</a> · Outdoor scheduling for Miami crews.</p>
      <p className="archive-links"><Link href="/projects/frame-triage/">Frame Triage</Link> · {projects['frame-triage'].summary}</p>
    </div>
  );
}
