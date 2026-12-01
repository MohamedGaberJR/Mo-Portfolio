import React from 'react';
import { Briefcase, Calendar, Building2, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';
import ScrollReveal from './ScrollReveal';
import './Experience.css';

export default function Experience({ onNavigateProject }) {
  return (
    <section id="experience" className="experience-section">
      <div className="container experience-container">
        <div className="trace-anchor" data-id="experience" id="anchor-experience"></div>

        <ScrollReveal>
          <span className="eyebrow-crimson">02 // EXPERIENCE LOGS</span>
          <h2 className="section-title title-crimson">Experience &amp; Training</h2>
          <p className="experience-intro">
            Hands-on roles spanning in-company IT &amp; digital solutions, end-to-end freelance full-stack builds, Figma-first client web design, and structured banking training.
          </p>
        </ScrollReveal>

        <div className="experience-timeline">
          {experienceData.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={0.06 * idx}>
              <article className="exp-card">
                <div className="exp-node-marker" aria-hidden="true">
                  <span className="exp-node-dot" />
                </div>

                <div className="exp-frame-bar">
                  <span className="exp-type-badge">{exp.type}</span>
                  <span className="exp-period">
                    <Calendar size={12} />
                    {exp.period}
                  </span>
                </div>

                <div className="exp-card-body">
                  <div className="exp-card-header">
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      <Building2 size={14} />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <p className="exp-summary">{exp.summary}</p>

                  <ul className="exp-highlights">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="exp-highlight-item">
                        <CheckCircle2 size={14} className="exp-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="exp-footer">
                    <div className="exp-tags">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="exp-tag">{tag}</span>
                      ))}
                    </div>

                    {exp.projectId && onNavigateProject && (
                      <button
                        type="button"
                        className="exp-project-link"
                        onClick={() => onNavigateProject(exp.projectId)}
                      >
                        <Briefcase size={13} />
                        <span>{exp.projectLinkLabel || 'Inspect Project & Photos'}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

