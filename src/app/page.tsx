import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Layers3, PenTool } from 'lucide-react';
import Link from 'next/link';
import BuddyAvatar from '@/components/BuddyAvatar';
import CopyEmailButton from '@/components/CopyEmailButton';
import InteractiveIntroTabs from '@/components/InteractiveIntroTabs';
import PromptLab from '@/components/PromptLab';
import SelectedWorkList from '@/components/SelectedWorkList';

const disciplines = [
  { number: '01', title: 'Product & UX', icon: Layers3, description: 'Complex workflows, simple experiences.', tags: ['Research & flows', 'Figma prototypes', 'Design systems'] },
  { number: '02', title: 'Visual & brand', icon: PenTool, description: 'Distinct identities built to work across formats.', tags: ['Brand identity', 'Typography', 'Digital campaigns'] },
  { number: '03', title: 'Design × technology', icon: Braces, description: 'Engineering awareness from concept to handoff.', tags: ['Responsive UI', 'React', 'Design-to-code'] },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section portfolio-hero" aria-labelledby="hero-title">
        <div className="container hero-editorial-layout">
          <div className="hero-editorial-copy">
            <div className="hero-kicker">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Independent thinking. Collaborative design.</span>
            </div>
            <p className="hero-name-line">Hello, I&apos;m Aangi Shah <span aria-hidden="true">✳</span></p>
            <h1 id="hero-title" className="hero-display">
              Thoughtful design.<br />
              <em>Clearer digital</em><br />
              experiences.
            </h1>
            <p className="hero-sub-text">
              A UI/UX designer with a B.Tech in Information Technology, turning complex software,
              design systems and brand identities into intuitive experiences.
            </p>
            <div className="hero-cta-group">
              <a href="#selected-work" className="btn-primary-cta">Explore my work <ArrowDown size={17} /></a>
              <Link href="/contact" className="btn-secondary-cta">Let&apos;s talk <ArrowUpRight size={17} /></Link>
            </div>
            <div className="hero-profile-details">
              <span><span className="meta-indicator" /> Open to design opportunities</span>
              <span>Anand, Gujarat · India</span>
            </div>
          </div>
          <div className="hero-avatar-panel" aria-label="Interactive designer avatar">
            <div className="hero-panel-top">
              <div>
                <span className="panel-overline">THE PERSONAL SIDE</span>
                <h2>Meet Buddy.</h2>
              </div>
              <span className="panel-index" aria-hidden="true">01<span>/</span>01</span>
            </div>
            <div className="hero-avatar-inner">
              <div className="avatar-orbit" aria-hidden="true"><span /><span /><span /></div>
              <BuddyAvatar />
            </div>
            <div className="hero-panel-bottom"><span>Designed to feel human.</span><span className="panel-status"><i /> Interactive</span></div>
          </div>
        </div>
        <div className="container hero-bottom-rule">
          <span>PRODUCT DESIGN &amp; DIGITAL CRAFT</span>
          <span>PORTFOLIO <i /> 2026</span>
        </div>
      </section>

      <section id="selected-work" className="container portfolio-work-section">
        <div className="section-header-row">
          <div>
            <span className="section-label">01 / Featured projects</span>
            <h2 className="editorial-heading">Work with <em>purpose.</em></h2>
          </div>
          <div className="section-header-aside">
            <p>From learning platforms and mobile journeys to complex management systems, a selection of my product design work.</p>
            <Link href="/work" className="btn-text-link">All projects <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <SelectedWorkList featuredOnly />
      </section>

      <section className="portfolio-about-band">
        <div className="container about-editorial-grid">
          <div>
            <span className="section-label">02 / A little about me</span>
            <h2 className="editorial-heading">A designer with<br /><em>an IT mindset.</em></h2>
            <p className="section-lead">I believe a great interface connects what people need with what technology can actually deliver.</p>
            <Link href="/about" className="btn-text-link">Get to know me <ArrowUpRight size={16} /></Link>
          </div>
          <InteractiveIntroTabs />
        </div>
        <div className="container capability-section">
          <div className="capabilities-grid-layout">
            {disciplines.map(({number,title,icon:Icon,description,tags}) => (
              <article className="capability-card" key={number}>
                <div className="capability-card-top"><span className="capability-icon"><Icon size={23} strokeWidth={1.6} /></span><span className="section-label">{number}</span></div>
                <h3>{title}</h3><p>{description}</p>
                <ul className="capability-block-list">{tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container component-lab-section">
        <div className="playground-grid">
          <div className="playground-info">
            <span className="section-label">03 / Component lab</span>
            <h2 className="editorial-heading">Ideas in <em>action.</em></h2>
            <p className="section-lead">A working AI prompt input component, designed around familiar interaction patterns and reusable UI tokens.</p>
            <div className="playground-features">
              <div className="playground-feature-item"><span className="playground-feature-icon" /><span>Auto-growing textarea with keyboard submission</span></div>
              <div className="playground-feature-item"><span className="playground-feature-icon" /><span>Attachment states with clear removal</span></div>
              <div className="playground-feature-item"><span className="playground-feature-icon" /><span>Built on a consistent visual system</span></div>
            </div>
            <Link href="/visual-design" className="btn-text-link">Explore visual design <ArrowRight size={16} /></Link>
          </div>
          <PromptLab />
        </div>
      </section>

      <section className="container home-contact-section">
        <div className="contact-magazine-layout">
          <span className="section-label">04 / Get in touch</span>
          <h2>Let&apos;s make something <em>good.</em></h2>
          <div className="contact-magazine-meta">
            <div className="contact-meta-desc">
              <p>Have a product role, project or creative collaboration in mind? I&apos;d love to hear about it.</p>
              <CopyEmailButton />
            </div>
            <div className="contact-links-grid">
              <Link href="/contact" className="contact-bold-link">Start a conversation <ArrowUpRight size={18} /></Link>
              <a href="https://www.linkedin.com/in/aangishah969/" target="_blank" rel="noopener noreferrer" className="contact-bold-link">LinkedIn <ArrowUpRight size={16} /></a>
              <a href="https://github.com/aangi969" target="_blank" rel="noopener noreferrer" className="contact-bold-link">GitHub <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
