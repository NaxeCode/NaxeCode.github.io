import { loadProfile } from '@/lib/data-loader';

export function Footer() {
  const { contact } = loadProfile();
  return (
    <footer className="portfolio-shell site-footer">
      <nav aria-label="Contact and profiles">
        <a href={`mailto:${contact.email}`} data-track="contact_click" data-track-label="Email">Email</a>
        <a href={contact.github} data-track="contact_click" data-track-label="GitHub profile">GitHub</a>
        <a href={contact.linkedin} data-track="contact_click" data-track-label="LinkedIn">LinkedIn</a>
        <a href={contact.x} data-track="contact_click" data-track-label="X">X</a>
      </nav>
    </footer>
  );
}
