import { loadExperience } from '@/lib/data-loader';

export const metadata = {
  title: 'Background | Aladdin Ali',
  description:
    'My work in backend software and game graphics.',
};

export default function AboutPage() {
  const experience = loadExperience();
  return (
    <article className="portfolio-shell reading-page">
      <header className="page-intro">
        <h1>About me</h1>
        <p>
          I’m a software engineer. I’ve built banking integrations and scheduling tools. At Sandbox Network I worked with artists to figure out why a visual effect was slowing a game down.
        </p>
      </header>
      <section className="about-story">
        <h2>Game music</h2>
        <div>
          <p>
            I wanted to write music for a game in code, so I added a way for scripts to edit a song in LMMS.
          </p>
          <a className="text-action" href="/labs/lmms-session/">
            Play the loop
          </a>
        </div>
      </section>
      <section className="career-list" id="experience">
        <h2>Experience</h2>
        {experience.map((item) => (
          <section className="career-row" key={item.company}>
            <div>
              <h3>{item.company}</h3>
              <span>
                {item.role} / {item.period}
              </span>
            </div>
            <div>
              {item.bullets.map((bullet) => (
                <p key={bullet}>{bullet}</p>
              ))}
            </div>
          </section>
        ))}
      </section>
    </article>
  );
}
