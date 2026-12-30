import { ProjectCard } from '@/components/Portfolio';
import { featured, supporting } from '@/lib/project-index';

export const metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <div className="portfolio-shell home" id="projects">
      <div className="card-grid" aria-label="Selected projects" role="region">
        <ProjectCard slug="efvet" size="lead" />
        {featured.map(slug => <ProjectCard key={slug} slug={slug} />)}
        {supporting.map(slug => <ProjectCard key={slug} slug={slug} size="third" />)}
      </div>
    </div>
  );
}
