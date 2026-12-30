'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import profile from '@/data/profile.json';

export default function Header() {
  const path = usePathname();
  const { name, contact } = profile;
  const home = path === '/';
  return (
    <header className={`portfolio-shell masthead${home ? ' introduction' : ''}`}>
      {home ? <h1>{name}</h1> : <Link className="byline" href="/">{name}</Link>}
      <nav aria-label="Main navigation">
        <Link href="/projects/" aria-current={path === '/projects/' ? 'page' : undefined}>Projects</Link>
        <Link href="/about/" aria-current={path === '/about/' ? 'page' : undefined}>About</Link>
        <a href={contact.github}>GitHub</a>
        <a href={contact.linkedin}>LinkedIn</a>
        <a href={`mailto:${contact.email}`}>Email</a>
      </nav>
      {home && <p>I’m a software engineer in South Florida.<br />I build banking software and tools for developers, mostly in C# and .NET.</p>}
    </header>
  );
}
