'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PORTFOLIO_PROJECTS, type ProjectCategory } from '@/data/projects';
import PortfolioStructureExplorer from './PortfolioStructureExplorer';
import { ProjectThumbnail } from './ProjectThumbnails';

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Web', 'Mobile', 'Branding'];

function cardSpanClass(idx: number, featuredOnly: boolean): string {
  if (featuredOnly) {
    if (idx === 0) return 'project-spotlight';
    return idx === 1 ? 'project-span-7' : 'project-span-5';
  }
  if (idx === 0) return 'project-spotlight';
  const cycle = (idx - 1) % 4;
  if (cycle === 0) return 'project-span-7';
  if (cycle === 1) return 'project-span-5';
  if (cycle === 2) return 'project-span-5';
  return 'project-span-7';
}

export default function SelectedWorkList({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'sitemap'>('grid');
  const projects = featuredOnly
    ? PORTFOLIO_PROJECTS.filter((p) => p.featured)
    : filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      {!featuredOnly && (
        <div className="work-toolbar">
          <div className="archive-filters" aria-label="Filter projects">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat && viewMode === 'grid'}
                className={`filter-btn ${filter === cat && viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => {
                  setFilter(cat);
                  setViewMode('grid');
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="work-view-switch" aria-label="Work view mode">
            <button
              type="button"
              className={`filter-btn ${viewMode === 'grid' ? 'active' : ''}`}
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              Case studies
            </button>
            <button
              type="button"
              className={`filter-btn ${viewMode === 'sitemap' ? 'active' : ''}`}
              aria-pressed={viewMode === 'sitemap'}
              onClick={() => setViewMode('sitemap')}
            >
              Structure &amp; sitemap
            </button>
          </div>
        </div>
      )}

      {!featuredOnly && viewMode === 'sitemap' ? (
        <PortfolioStructureExplorer />
      ) : (
        <div className={`project-showcase-list ${featuredOnly ? 'featured-projects' : ''}`}>
          {projects.map((project, idx) => (
            <article key={project.id} className={`project-card-editorial ${cardSpanClass(idx, featuredOnly)}`}>
              <Link href={`/work/${project.slug}`} className="project-card-link">
                <div className="project-visual-wrapper">
                  <ProjectThumbnail slug={project.slug} />
                </div>
                <div className="project-info-wrapper">
                  <div className="project-meta-top">
                    <span className="project-num-label">
                      <span
                        className="project-accent-swatch"
                        style={{ backgroundColor: project.accentHex }}
                        aria-hidden="true"
                      />
                      {project.index} / {project.note}
                    </span>
                    <span className="project-year-label">{project.category}</span>
                  </div>
                  <div className="project-title-row">
                    <h3 className="project-title">{project.name}</h3>
                  </div>
                  <p className="project-desc">{project.solution}</p>
                  <div className="project-tag-list">
                    <span className="tag-pill">{project.type}</span>
                    {project.screens.slice(0, 2).map((s) => (
                      <span key={s} className="tag-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="project-link-cta">
                    View case study <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
