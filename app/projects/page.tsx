import { PortfolioTour } from '@/components/PortfolioTour';
import { DigestFeature, Flagships, SimulationStudies, MoreWork, ProjectArchive } from '@/components/Portfolio';

export const metadata = {
  title: 'Projects | Aladdin Ali',
  description:
    'Try my graphics, banking, AI and music projects in your browser.',
};

export default function ProjectsPage() {
  return (
    <div className="portfolio-shell">
      <header className="page-intro">
        <h1>Projects</h1>
      </header>
      <section aria-label="Selected work">
        <Flagships />
        <DigestFeature />
      </section>
      <PortfolioTour />
      <SimulationStudies />
      <MoreWork />
      <ProjectArchive />
    </div>
  );
}
