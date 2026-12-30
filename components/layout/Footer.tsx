import Link from 'next/link';

export function Footer() {
  return (
    <footer className="portfolio-shell site-footer">
      <nav aria-label="More about my work">
        <Link href="/projects/">All projects</Link>
        <Link href="/about/">About me</Link>
      </nav>
    </footer>
  );
}
