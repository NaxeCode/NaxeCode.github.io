import { loadExperience } from '@/lib/data-loader';

export const metadata = {
  title: 'Background | Aladdin Ali',
  description:
    'My engineering work for banks, game studios and small businesses, including independent software projects.',
};

export default function AboutPage() {
  const experience = loadExperience();
  return (
    <article className="portfolio-shell reading-page">
      <header className="page-intro">
        <h1>About me</h1>
        <p>
          I work mostly in C#, .NET and React. I’m particularly interested in how engineers can use AI to build software while maintaining control over its quality and behavior.
        </p>
      </header>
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
    </article>
  );
}
