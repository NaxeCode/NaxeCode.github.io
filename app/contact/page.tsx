import { loadProfile } from '@/lib/data-loader';

export const metadata = {
  title: 'Contact | Aladdin Ali',
  description: 'Contact Aladdin Ali about applied AI, .NET and graphics engineering.',
};

export default function ContactPage() {
  const { contact } = loadProfile();
  return (
    <div className="portfolio-shell reading-page contact-page">
      <header className="page-intro">
        <h1>Email me</h1>
        <p>
          I’m in South Florida and open to relocating within the US for the right role.
        </p>
      </header>
      <a className="contact-address" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
    </div>
  );
}
