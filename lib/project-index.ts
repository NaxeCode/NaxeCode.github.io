import { getStudy } from '@/lib/case-studies';
import { getProjectBySlug } from '@/lib/data-loader';

function feature(slug: string, description: string, openLab = false) {
  const study = getStudy(slug);
  const project = study ? undefined : getProjectBySlug(slug);
  const name = study?.name ?? project?.title;
  const demo = study?.lab ?? project?.demo;
  if (!name || !demo) throw new Error(`Missing featured project or demo: ${slug}`);

  return { slug, name, description, demo, action: study?.action ?? 'Open live site', openLab };
}

// Both entry points use the same shortlist. Keep the full catalog on /projects/.
export const selectedProjects = [
  feature('photon-trail', 'Two $54.70 charges. Which one matches the receipt?', true),
  feature('cosmic-digest', 'See how an AI quoted a report but missed the correction.'),
  feature('stargazers-cosmic-watchlist', 'Keep track of what you watch, play and read.'),
  feature('schedule-rehearsal', 'What happens to a 9 a.m. job when the clocks change?'),
  feature('frame-triage', 'Find what changed between two renders.', true),
];
