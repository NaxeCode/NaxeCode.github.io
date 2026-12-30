import { loadProjects } from '@/lib/data-loader';

const projects = loadProjects();

function feature(slug: string, description?: string) {
  const project = projects.find(item => item.slug === slug);
  if (!project) throw new Error(`Missing project: ${slug}`);

  return {
    slug,
    name: project.title,
    description: description ?? project.summary,
    openLab: false,
    demo: project.demo ?? (project.sourcePublished ? project.github : undefined),
    action: project.demo ? 'Live site' : 'GitHub',
  };
}

export const selectedProjects = [
  feature('efvet', 'Static linter that catches unsafe Entity Framework Core and SQL migrations before deployment.'),
  feature('feedbrief', 'C# RSS briefing service with per source circuit breakers and an idempotent email outbox.'),
  feature('clearledger', 'Bank transaction sync and receipt reconciliation built with Plaid, PostgreSQL, and Drizzle.'),
  feature('watchlog', 'Media tracker for movies, games, and books with shareable URL filters.'),
  feature('activitymux', 'Desktop app that switches your Discord status automatically based on running processes.'),
];

export const portfolioProjects = [...selectedProjects, feature('minnen')];
