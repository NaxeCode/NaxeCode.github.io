import { loadProfile } from '@/lib/data-loader';

export const metadata = {
  title: 'Contact | Aladdin Ali',
  description: 'Email Aladdin Ali.',
};

export default function ContactPage() {
  const { contact } = loadProfile();
  return (
    <div className="portfolio-shell reading-page contact-page">
      <header className="page-intro">
        <h1>Email me</h1>
      </header>
      <a className="contact-address" data-track="contact_click" data-track-label="Email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
    </div>
  );
}
