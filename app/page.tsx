import Link from 'next/link';
import { loadProfile } from '@/lib/data-loader';
import { selectedProjects } from '@/lib/project-index';

export default function HomePage() {
  const { name, about } = loadProfile();
  return (
    <article className="portfolio-shell home">
      <header id="about">
        <h1>{name}</h1>
        <div id="journey">
          {about.map(line => <p key={line}>{line}</p>)}
        </div>
      </header>

      <section id="projects" aria-labelledby="home-projects">
        <h2 id="home-projects">Projects</h2>
        <ul className="project-list">
          {selectedProjects.map(project => (
            <li key={project.slug}>
              {project.openLab
                ? <a href={project.demo} data-track="project_click" data-track-label={`${project.name} - Lab`}>{project.name}</a>
                : <Link href={`/projects/${project.slug}/`} data-track="project_click" data-track-label={project.name}>{project.name}</Link>}
              <span>{project.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav className="home-links" aria-label="More about my work">
        <Link href="/projects/">All projects</Link>
        <Link id="experience" href="/about/">About me</Link>
      </nav>
    </article>
  );
}
