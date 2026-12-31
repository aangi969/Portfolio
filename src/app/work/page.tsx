import type { Metadata } from 'next';
import SelectedWorkList from '@/components/SelectedWorkList';

export const metadata: Metadata = {
  title: 'Work — Aangi Shah',
  description:
    'Explore web, mobile, and branding case studies by Aangi Shah including Scholarflex, VezGo, Product system, VezGo Admin, Exotic360, and ExoStock.',
};

export default function WorkPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="page-header reveal" style={{ marginBottom: 'var(--space-8)' }}>
          <span className="section-label">01 / Selected work</span>
          <h1 className="page-title">Work with purpose.</h1>
          <p className="page-intro">
            Product interfaces, mobile journeys and identity systems. Explore the case studies, filter by discipline, or view the portfolio structure.
          </p>
        </div>

        <SelectedWorkList />
      </div>
    </section>
  );
}
