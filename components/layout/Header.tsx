'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const path = usePathname() || '/';
  if (path === '/') return null;

  return (
    <header className="portfolio-shell masthead">
      <nav aria-label="Main navigation">
        <Link href="/">Aladdin Ali</Link>
        <Link href="/projects/" aria-current={path.startsWith('/projects') ? 'page' : undefined}>Projects</Link>
        <Link href="/about/" aria-current={path.startsWith('/about') ? 'page' : undefined}>About</Link>
        <Link href="/contact/" aria-current={path.startsWith('/contact') ? 'page' : undefined}>Contact</Link>
      </nav>
    </header>
  );
}
