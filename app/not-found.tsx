import Link from 'next/link';

export default function NotFound() {
  return (
    <article className="portfolio-shell reading-page">
      <h1>Page not found</h1>
      <nav className="home-links" aria-label="Other pages">
        <Link href="/">Home</Link>
        <Link href="/projects/">Projects</Link>
      </nav>
    </article>
  );
}
