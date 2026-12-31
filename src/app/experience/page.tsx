import type { Metadata } from 'next';
import ExperienceTimeline from '@/components/ExperienceTimeline';

export const metadata: Metadata = {
  title: 'Experience — Aangi Shah',
  description: 'Professional experience and academic milestones of Product Designer Aangi Shah.',
};

export default function ExperiencePage() {
  return (
    <section className="page-section-top">
      <div className="container experience-split-grid">
        <div className="experience-aside">
          <span className="section-label">02 / Background</span>
          <h1 className="page-title">Experience &amp; education</h1>
          <p className="page-intro">
            Internships, university study, and technical programs that shape how I design and ship software. Open any
            milestone to see details.
          </p>

          <dl className="hero-spec-list" style={{ marginTop: 'var(--space-8)' }}>
            <div>
              <dt>Latest role</dt>
              <dd>UI/UX Intern · Tech Elecon</dd>
            </div>
            <div>
              <dt>Degree</dt>
              <dd>B.Tech IT · MBIT-CVM</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd className="tabular">2023—2026</dd>
            </div>
          </dl>
        </div>

        <div>
          <ExperienceTimeline />
        </div>
      </div>
    </section>
  );
}
