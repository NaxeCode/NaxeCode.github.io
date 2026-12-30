import Link from 'next/link';
import { portfolioProjects } from '@/lib/project-index';
import { studies } from '@/lib/case-studies';

export const metadata = {
  title: 'Projects | Aladdin Ali',
  description: 'Software projects and interactive labs by Aladdin Ali.',
};

const labs = studies.filter(study => !portfolioProjects.some(project => project.slug === study.slug));

export default function ProjectsPage() {
  return (
    <article className="portfolio-shell reading-page">
      <h1>Projects</h1>
      <ul className="project-list">
        {portfolioProjects.map(project => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`} data-track="project_click" data-track-label={project.name}>{project.name}</Link>
            <span>
              {project.description}{' '}
              {project.demo && (
                <a className="demo-link" href={project.demo} data-track="project_click" data-track-label={`${project.name} ${project.action}`}>{project.action}</a>
              )}
            </span>
          </li>
        ))}
        <li>
          <a href="https://github.com/NaxeCode/heatshift">Kruu</a>
          <span>Schedules outdoor work for Miami crews using local weather forecasts.</span>
        </li>
      </ul>
      <h2>Interactive labs</h2>
      <ul className="project-list">
        {labs.map(study => (
          <li key={study.slug}>
            <Link href={`/projects/${study.slug}/`} data-track="project_click" data-track-label={study.name}>{study.name}</Link>
            <a className="demo-link" href={study.lab} data-track="project_click" data-track-label={`${study.name} lab`}>{study.action}</a>
          </li>
        ))}
      </ul>
    </article>
  );
}
