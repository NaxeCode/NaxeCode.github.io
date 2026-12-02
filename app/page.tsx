import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import { Background, StudyPair } from '@/components/Portfolio';
import { FrameComparison } from '@/components/FrameComparison';
import { studies } from '@/lib/case-studies';

export default function HomePage() {
  const [frame, photon, digest] = studies;
  return (
    <div className="portfolio-shell">
      <header className="portfolio-intro">
        <div className="intro-prose">
          <h1>Aladdin Ali</h1>
          <p className="intro-role">Software engineer in South Florida</p>
          <p className="intro-story">
            I’ve been making games since 2015. My day jobs have taken me from graphics engines to banking software.
          </p>
          <div className="intro-actions">
            <Link className="tour-action" href="/projects/#tour">
              <Play aria-hidden="true" size={14} /> Watch the tour (40s)
            </Link>
            <Link className="text-action" href="/about/">About me</Link>
          </div>
        </div>
        <figure className="intro-demo">
          <FrameComparison />
          <figcaption>
            <div>
              <Link href={`/projects/${frame.slug}/`}>{frame.name}</Link>
              <p>Drag to find the missing ring.</p>
            </div>
            <a href={frame.lab}>Open lab <ArrowUpRight size={15} aria-hidden="true" /></a>
          </figcaption>
        </figure>
      </header>
      <section id="projects" className="selected-work" aria-labelledby="selected-title">
        <div className="group-line">
          <h2 id="selected-title">Selected work</h2>
          <Link href="/projects/">All projects</Link>
        </div>
        <StudyPair projects={[photon, digest]} />
      </section>
      <Background />
    </div>
  );
}
