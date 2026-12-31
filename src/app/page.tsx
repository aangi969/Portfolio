import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Layers3, PenTool } from 'lucide-react';
import Link from 'next/link';
import BuddyAvatar from '@/components/BuddyAvatar';
import CopyEmailButton from '@/components/CopyEmailButton';
import InteractiveIntroTabs from '@/components/InteractiveIntroTabs';
import PantoneTokenInspector from '@/components/PantoneTokenInspector';
import PromptLab from '@/components/PromptLab';
import SelectedWorkList from '@/components/SelectedWorkList';
import { PORTFOLIO_PROJECTS } from '@/data/projects';

const disciplines = [
  {
    number: '01',
    title: 'Product & UX',
    icon: Layers3,
    description: 'Complex workflows turned into clear user journeys',
    tags: ['Research & flows', 'Figma prototypes', 'Design systems'],
  },
  {
    number: '02',
    title: 'Visual & brand',
    icon: PenTool,
    description: 'Distinct identities built across print and web',
    tags: ['Brand identity', 'Typography', 'Digital campaigns'],
  },
  {
    number: '03',
    title: 'Design & engineering',
    icon: Braces,
    description: 'Component systems translated from Figma to React',
    tags: ['Responsive UI', 'React', 'Design-to-code'],
  },
];

const HERO_JUMP_SLUGS = new Set(['scholarflex', 'vezgo', 'product', 'arunika']);

export default function HomePage() {
  const heroIndexProjects = PORTFOLIO_PROJECTS.filter((p) => HERO_JUMP_SLUGS.has(p.slug));
  const archiveLedgerProjects = PORTFOLIO_PROJECTS.filter((p) => !p.featured);

  return (
    <>
      <section className="hero-section portfolio-hero" aria-labelledby="hero-title">
        <div className="container hero-spread-grid">
          <div className="hero-editorial-copy">
            <div className="hero-top-meta">
              <span className="hero-kicker">Aangi Shah — UI/UX &amp; Product Designer</span>
              <span className="hero-coords tabular">Anand, IN · 22.56°N</span>
            </div>

            <h1 id="hero-title" className="hero-display">
              Thoughtful design for clearer software
            </h1>

            <p className="hero-sub-text">
              A UI/UX designer with a B.Tech in Information Technology, shaping complex workflows,
              design systems, and brand identities into intuitive products.
            </p>

            <div className="hero-cta-group">
              <a href="#selected-work" className="btn-primary-cta">
                Explore work <ArrowDown size={16} strokeWidth={1.5} />
              </a>
              <Link href="/contact" className="btn-secondary-cta">
                Let&apos;s talk <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="hero-index-strip" aria-label="Featured case study shortcuts">
              {heroIndexProjects.map((project) => (
                <Link key={project.id} href={`/work/${project.slug}`} className="hero-index-item">
                  <span className="hero-index-num tabular">{project.index}</span>
                  <span className="hero-index-name">
                    <span
                      className="project-accent-swatch"
                      style={{ backgroundColor: project.accentHex }}
                      aria-hidden="true"
                    />
                    {project.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="hero-avatar-rail" aria-label="Interactive designer avatar and studio specs">
            <div className="buddy-drafting-frame">
              <span className="drafting-tick tl" aria-hidden="true" />
              <span className="drafting-tick tr" aria-hidden="true" />
              <span className="drafting-tick bl" aria-hidden="true" />
              <span className="drafting-tick br" aria-hidden="true" />

              <div className="buddy-frame-header">
                <span className="tabular">Specimen 00 / Buddy</span>
                <span className="buddy-live-meta">
                  <span className="meta-indicator" aria-hidden="true" />
                  Open to design roles
                </span>
              </div>

              <BuddyAvatar />
            </div>

            <dl className="hero-spec-list">
              <div>
                <dt>Focus</dt>
                <dd>Product UI &amp; systems</dd>
              </div>
              <div>
                <dt>Workflow</dt>
                <dd>Figma to React</dd>
              </div>
              <div>
                <dt>Shortcuts</dt>
                <dd>
                  <span className="keycap">W</span> <span className="keycap">A</span> <span className="keycap">E</span>{' '}
                  <span className="keycap">C</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="selected-work" className="container portfolio-work-section">
        <div className="section-header-row">
          <div>
            <span className="section-label">01 / Featured projects</span>
            <h2 className="editorial-heading">Selected work</h2>
          </div>
          <div className="section-header-aside">
            <p>Learning platforms, mobile journeys, and multi-role management systems.</p>
            <Link href="/work" className="btn-text-link">
              All {PORTFOLIO_PROJECTS.length} projects <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <SelectedWorkList featuredOnly />

        <div className="work-ledger" aria-label="Additional projects">
          <div className="work-ledger-head">
            <span className="section-label">More case studies ({archiveLedgerProjects.length})</span>
            <Link href="/work" className="btn-text-link">
              Open full index <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="work-ledger-list">
            {archiveLedgerProjects.map((project) => (
              <li key={project.id}>
                <Link href={`/work/${project.slug}`} className="work-ledger-row">
                  <span className="work-ledger-num tabular">{project.index}</span>
                  <span className="work-ledger-name">
                    <span
                      className="project-accent-swatch"
                      style={{ backgroundColor: project.accentHex }}
                      aria-hidden="true"
                    />
                    {project.name}
                  </span>
                  <span className="work-ledger-note">{project.note}</span>
                  <span className="work-ledger-cat">{project.category}</span>
                  <span className="work-ledger-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="portfolio-about-band">
        <div className="container about-interlock-grid">
          <div className="about-left-column">
            <div>
              <span className="section-label">02 / Background</span>
              <h2 className="editorial-heading">Design grounded in engineering</h2>
              <p className="section-lead">
                A great interface connects what people need with what technology can reliably deliver.
              </p>
              <Link href="/about" className="btn-text-link">
                About me <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="discipline-ledger">
              {disciplines.map(({ number, title, icon: Icon, description, tags }) => (
                <article className="discipline-row" key={number}>
                  <div className="discipline-row-head">
                    <span className="discipline-row-index tabular">{number}</span>
                    <h3>{title}</h3>
                    <span className="capability-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.5} />
                    </span>
                  </div>
                  <p>{description}</p>
                  <ul className="capability-block-list">
                    {tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="about-right-column">
            <InteractiveIntroTabs />
            <PantoneTokenInspector />
          </div>
        </div>
      </section>

      <section className="container component-lab-section">
        <div className="workbench-frame">
          <div className="playground-info">
            <span className="section-label">03 / Component lab</span>
            <h2 className="editorial-heading">Interactive prompt input</h2>
            <p className="section-lead">
              A working AI prompt bar built around familiar keyboard patterns and reusable UI tokens.
            </p>
            <div className="playground-features">
              <div className="playground-feature-item">
                <span className="playground-feature-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={1.5} />
                </span>
                <span>Auto-growing textarea with Enter to send</span>
              </div>
              <div className="playground-feature-item">
                <span className="playground-feature-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={1.5} />
                </span>
                <span>Attachment chips with single-click removal</span>
              </div>
              <div className="playground-feature-item">
                <span className="playground-feature-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={1.5} />
                </span>
                <span>Consistent spacing and focus tokens</span>
              </div>
            </div>
            <Link href="/visual-design" className="btn-text-link">
              Explore visual design <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="workbench-lab-pane">
            <PromptLab />
          </div>
        </div>
      </section>

      <section className="container home-contact-section">
        <div className="contact-magazine-layout">
          <div className="contact-top-row">
            <div>
              <span className="section-label">04 / Contact</span>
              <h2>Start a conversation</h2>
            </div>
            <CopyEmailButton />
          </div>

          <div className="contact-magazine-meta">
            <div className="contact-meta-desc">
              <p>Have a product role, project, or collaboration in mind? Reach out directly.</p>
            </div>
            <div className="contact-links-grid">
              <Link href="/contact" className="contact-bold-link">
                Contact form <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
              <a
                href="https://www.linkedin.com/in/aangishah969/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-bold-link"
              >
                LinkedIn <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
              <a
                href="https://github.com/aangi969"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-bold-link"
              >
                GitHub <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
