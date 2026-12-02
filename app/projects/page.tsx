import Link from 'next/link';
import { PortfolioTour } from '@/components/PortfolioTour';
import { studies } from '@/lib/case-studies';
import { loadProjects } from '@/lib/data-loader';

export const metadata = {
  title: 'Projects | Aladdin Ali',
  description: 'Software projects and experiments by Aladdin Ali.',
};

export default function ProjectsPage() {
  const otherProjects = loadProjects().filter(project => !studies.some(study => study.slug === project.slug));
  return (
    <article className="portfolio-shell reading-page">
      <h1>Projects</h1>
      <ul className="project-list">
        {studies.map(study => (
          <li key={study.slug}>
            <Link href={`/projects/${study.slug}/`}>{study.name}</Link>
            <a className="demo-link" href={study.lab}>{study.action}</a>
          </li>
        ))}
      </ul>
      <h2>More work</h2>
      <ul className="project-list">
        {otherProjects.map(project => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
            <span>{project.summary}</span>
          </li>
        ))}
        <li>
          <a href="https://github.com/NaxeCode/heatshift">Kruu</a>
          <a className="demo-link" href="https://github.com/NaxeCode/heatshift/releases/tag/hackathon-demo-2026-10-10">Watch Faye’s scheduling demo</a>
        </li>
      </ul>
      <PortfolioTour />
    </article>
  );
}
