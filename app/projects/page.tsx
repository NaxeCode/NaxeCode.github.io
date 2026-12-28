import Link from 'next/link';
import { PortfolioTour } from '@/components/PortfolioTour';
import { selectedProjects } from '@/lib/project-index';
import { studies } from '@/lib/case-studies';
import { loadProjects } from '@/lib/data-loader';

export const metadata = {
  title: 'Projects | Aladdin Ali',
  description: 'Software projects and experiments by Aladdin Ali.',
};

export default function ProjectsPage() {
  const selected = new Set(selectedProjects.map(project => project.slug));
  const projects = [
    ...selectedProjects,
    ...studies.filter(study => !selected.has(study.slug)).map(study => ({ ...study, demo: study.lab })),
  ];
  const catalog = new Set(projects.map(project => project.slug));
  const otherProjects = loadProjects().filter(project => !catalog.has(project.slug));
  return (
    <article className="portfolio-shell reading-page">
      <h1>Projects</h1>
      <ul className="project-list">
        {projects.map(project => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`} data-track="project_click" data-track-label={project.name}>{project.name}</Link>
            <a className="demo-link" href={project.demo} data-track="project_click" data-track-label={`${project.name} - Demo`}>{project.action}</a>
          </li>
        ))}
      </ul>
      <h2>More work</h2>
      <ul className="project-list">
        {otherProjects.map(project => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`} data-track="project_click" data-track-label={project.title}>{project.title}</Link>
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
