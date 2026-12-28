import Image from 'next/image';
import { FrameComparison } from '@/components/FrameComparison';
import type { CaseStudy } from '@/lib/case-studies';

export function StudyVisual({ study }: { study: CaseStudy }) {
  if (study.slug === 'frame-triage') return <FrameComparison />;
  return (
    <a href={study.lab} data-track="project_click" data-track-label={`${study.name} - Lab image`} aria-label={`Open the ${study.name} demo`}>
      <Image
        className="study-shot"
        src={study.image!}
        alt={study.alt!}
        width={1080}
        height={670}
        priority
        sizes="(max-width: 680px) 100vw, 640px"
      />
    </a>
  );
}
