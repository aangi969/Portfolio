import type { Metadata } from 'next';
import ExperienceTimeline from '@/components/ExperienceTimeline';

export const metadata: Metadata = {
  title: 'Experience — Aangi Shah',
  description: 'Professional experience and academic milestones of Product Designer Aangi Shah.',
};

export default function ExperiencePage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="page-header reveal" style={{ marginBottom: 'var(--space-10)' }}>
          <span className="section-label">02 / Background</span>
          <h1 className="page-title">The path to design.</h1>
          <p className="page-intro">
            Experience, education and technical programs that shape my approach. Open each milestone to see the details.
          </p>
        </div>

        <ExperienceTimeline />
      </div>
    </section>
  );
}
