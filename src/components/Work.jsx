import React, { useState } from 'react';
import { projects } from '../data/projects';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';
import ScrollReveal from './ScrollReveal';
import './Work.css';

const FILTER_OPTIONS = [
  { id: 'all', label: 'ALL CHIPS' },
  { id: 'full-stack', label: 'FULL-STACK' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'systems', label: 'SYSTEMS' }
];

export default function Work({ onNavigateProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured && !p.hideFromWork);
  const filteredProjects =
    activeFilter === 'all'
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="work-section">
      <div className="container">
        <ScrollReveal>
          <span className="eyebrow">03 // PORTFOLIO CHIPS</span>
          <h2 className="section-title">Projects &amp; Builds</h2>
          <p className="work-intro">
            Select any project to open its dedicated page with full system breakdowns, screenshots, and visual galleries.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="featured-wrapper">
            <FeaturedProject
              project={featuredProject}
              onNavigateProject={onNavigateProject}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="other-projects-header">
            <span className="sub-eyebrow">ADDITIONAL BOARD REGISTERS</span>
            <div className="header-divider-line"></div>
            <div className="work-filter-tabs" role="tablist" aria-label="Filter projects by category">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === opt.id}
                  className={`work-filter-btn ${activeFilter === opt.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={0.05 + index * 0.05}>
              <ProjectCard
                project={project}
                onNavigateProject={onNavigateProject}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
