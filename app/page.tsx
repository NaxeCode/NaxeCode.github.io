import Link from 'next/link';

export default function HomePage() {
  return (
    <article className="portfolio-shell home">
      <header id="about">
        <h1>Aladdin Ali</h1>
        <p id="journey">
          I’m a software engineer in South Florida. I’ve been making games since 2015.
        </p>
      </header>

      <section id="projects" aria-labelledby="home-projects">
        <h2 id="home-projects">Projects</h2>
        <ul className="project-list">
          <li><Link href="/projects/minnen/">Minnen</Link><span>A game about night terrors.</span></li>
          <li><a href="/labs/frame-triage/">Frame Triage</a><span>Find what changed between two renders.</span></li>
          <li><a href="/labs/photon-trail/">Photon Trail</a><span>Match bank charges to receipts.</span></li>
          <li><Link href="/projects/cosmic-digest/">Cosmic Digest</Link><span>A news briefing I built in C#.</span></li>
        </ul>
      </section>

      <nav className="home-links" aria-label="More about my work">
        <Link href="/projects/">All projects</Link>
        <Link id="experience" href="/about/">About me</Link>
      </nav>
    </article>
  );
}
