import type { Metadata } from 'next';
import PantoneTokenInspector from '@/components/PantoneTokenInspector';

export const metadata: Metadata = {
  title: 'About — Aangi Shah',
  description: 'Aangi Shah, a Product Designer combining structured technology systems thinking with visual art direction.',
};

export default function AboutPage() {
  return (
    <section className="page-section-top">
      <div className="container">
        <div className="about-interlock-grid about-page-grid">
          <div className="about-sticky-col">
            <span className="section-label">About / Aangi Shah</span>
            <h1 className="page-title">
              Design with empathy,
              <br />
              build with clarity
            </h1>
            <p className="page-intro">
              I&apos;m a UI/UX designer and B.Tech Information Technology graduate based in Anand, Gujarat. My technical
              background shapes how I approach digital products: understanding the problem, simplifying workflows, and
              creating consistent experiences that can be built cleanly.
            </p>

            <aside className="about-lead-panel" style={{ marginTop: 'var(--space-8)' }}>
              <span className="section-label">Approach</span>
              <blockquote className="about-quote">
                Good design bridges what people need with what technology can reliably deliver.
              </blockquote>
              <p>Product design · Design systems · Visual communication · Design-to-code</p>
            </aside>
          </div>

          <div className="about-right-column">
            <div className="discipline-ledger">
              <div className="discipline-row">
                <div className="discipline-row-head">
                  <span className="discipline-row-index tabular">01</span>
                  <h3>Design</h3>
                </div>
                <ul className="capability-block-list">
                  <li>UI/UX</li>
                  <li>Product design</li>
                  <li>Wireframing</li>
                  <li>Prototyping</li>
                  <li>Design systems</li>
                </ul>
              </div>

              <div className="discipline-row">
                <div className="discipline-row-head">
                  <span className="discipline-row-index tabular">02</span>
                  <h3>Visual</h3>
                </div>
                <ul className="capability-block-list">
                  <li>Brand identity</li>
                  <li>Typography</li>
                  <li>Layout</li>
                  <li>Digital design</li>
                  <li>Art direction</li>
                </ul>
              </div>

              <div className="discipline-row">
                <div className="discipline-row-head">
                  <span className="discipline-row-index tabular">03</span>
                  <h3>Technology</h3>
                </div>
                <ul className="capability-block-list">
                  <li>Frontend awareness</li>
                  <li>React</li>
                  <li>AI</li>
                  <li>Design and development</li>
                </ul>
              </div>
            </div>

            <PantoneTokenInspector />
          </div>
        </div>

        <div className="border-line" style={{ margin: 'var(--space-12) 0' }} />

        <span className="section-label reveal">Studio details</span>
        <div className="details-section-grid reveal delay-1">
          <div className="details-block">
            <h4>Based in</h4>
            <p>Anand, Gujarat, India</p>
          </div>

          <div className="details-block">
            <h4>Currently exploring</h4>
            <p>Product design</p>
            <p>Design systems</p>
            <p>AI and design</p>
            <p>Creative technology</p>
          </div>

          <div className="details-block">
            <h4>Available for</h4>
            <p>Product design</p>
            <p>UI/UX</p>
            <p>Visual design</p>
            <p>Creative opportunities</p>
          </div>
        </div>
      </div>
    </section>
  );
}
