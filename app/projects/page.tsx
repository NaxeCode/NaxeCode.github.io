import { PortfolioTour } from '@/components/PortfolioTour';
import { DigestFeature, StudyPair, SimulationStudies, MoreWork, ProjectArchive } from '@/components/Portfolio';
import { studies } from '@/lib/case-studies';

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
        <StudyPair projects={studies.slice(0, 2)} />
        <DigestFeature />
      </section>
      <PortfolioTour />
      <SimulationStudies />
      <MoreWork />
      <ProjectArchive />
    </div>
  );
}
