import type { Metadata } from 'next';
import { projects } from '@/lib/project-index';
import { LEGACY_SLUG_MAP, resolveSlug } from './slugs';

export function generateStaticParams() {
  return [...Object.keys(projects), ...LEGACY_SLUG_MAP.keys()].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = resolveSlug((await params).slug);
  if (!slug) return {};
  const { name, summary: description, alt } = projects[slug];
  const title = `${name} | Aladdin Ali`;
  const url = `/projects/${slug}/`;
  const images = [{ url: `/cards/${slug}-og.jpg`, width: 1200, height: 750, alt }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: slug === 'frame-triage' ? { index: false } : undefined,
  };
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
