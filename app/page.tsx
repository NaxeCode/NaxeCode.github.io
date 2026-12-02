import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { Background, DigestFeature, Flagships } from '@/components/Portfolio';

export default function HomePage() {
  return (
    <div className="portfolio-shell">
      <header className="portfolio-intro">
        <div>
          <p className="intro-byline">
            Software engineer in South Florida
          </p>
          <h1>Aladdin Ali</h1>
        </div>
        <div className="intro-prose">
          <p>
            I’ve been making games since 2015. My day jobs have taken me from graphics engines to banking software.
          </p>
          <div className="intro-actions">
            <Link className="text-action" href="/projects/#tour">
              <Play aria-hidden="true" size={14} />
              Watch the tour (40s)
            </Link>
            <Link className="text-action" href="/about/">
              About me
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </header>
      <section id="projects" className="selected-work" aria-labelledby="selected-title">
        <div className="group-line">
          <h2 id="selected-title">Selected work</h2>
          <Link href="/projects/">
            All projects
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <Flagships />
        <DigestFeature />
      </section>
      <Background />
    </div>
  );
}
