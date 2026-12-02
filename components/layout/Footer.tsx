import { loadProfile } from '@/lib/data-loader';

export function Footer() {
  const { contact } = loadProfile();
  return (
    <footer className="portfolio-shell site-footer">
      <nav aria-label="Contact and profiles">
        <a href={`mailto:${contact.email}`}>Email</a>
        <a href={contact.github}>GitHub</a>
        <a href={contact.linkedin}>LinkedIn</a>
        <a href={contact.x}>X</a>
      </nav>
    </footer>
  );
}
