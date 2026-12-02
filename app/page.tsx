import Link from 'next/link';

export default function HomePage() {
  return (
    <article className="portfolio-shell home">
      <header id="about">
        <h1>Aladdin Ali</h1>
        <p id="journey">
          I’m a software engineer. I build backend tools in C#. On the side I tinker with 3D simulation and game graphics.
        </p>
      </header>

      <section id="projects" aria-labelledby="home-projects">
        <h2 id="home-projects">Projects</h2>
        <ul className="project-list">
          <li><a href="/labs/photon-trail/">Photon Trail</a><span>Match bank charges to receipts.</span></li>
          <li><a href="/labs/rigid-body/">Tumble Bench</a><span>Spin a 3D rotor and watch it flip.</span></li>
          <li><a href="/labs/frame-triage/">Frame Triage</a><span>Find what changed between two renders.</span></li>
          <li><Link href="/projects/cosmic-digest/">Cosmic Digest</Link><span>See where a local AI model misread the news.</span></li>
        </ul>
      </section>

      <nav className="home-links" aria-label="More about my work">
        <Link href="/projects/">All projects</Link>
        <Link id="experience" href="/about/">About me</Link>
      </nav>
    </article>
  );
}
