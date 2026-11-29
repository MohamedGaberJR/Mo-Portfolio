import React from 'react';
import {
  ArrowUpRight,
  Database,
  FileText,
  Gamepad2,
  Globe,
  Images,
  Palette,
  ShoppingBag
} from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project, onNavigateProject }) {
  if (!project) return null;

  const renderIcon = () => {
    switch (project.id) {
      case 'pdpl-game':
        return <Gamepad2 size={20} className="card-header-icon" />;
      case 'mg-trade':
        return <Globe size={20} className="card-header-icon" />;
      case 'ecommerce-php':
        return <ShoppingBag size={20} className="card-header-icon" />;
      case 'tradelink':
        return <Database size={20} className="card-header-icon" />;
      case 'uiux-portfolios':
        return <Palette size={20} className="card-header-icon" />;
      default:
        return <FileText size={20} className="card-header-icon" />;
    }
  };

  const showcases = project.showcases || [];
  const photoCount =
    showcases.length > 0
      ? showcases.reduce((sum, s) => sum + (s.gallery?.length || 0), 0)
      : project.gallery?.length || 0;
  const slotCount =
    showcases.length > 0
      ? showcases.reduce((sum, s) => sum + (s.photoSlots?.length || 0), 0)
      : project.photoSlots?.length || 0;

  return (
    <article
      className="project-card project-card--interactive"
      onClick={() => onNavigateProject?.(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigateProject?.(project.id);
        }
      }}
    >
      {/* Decorative PCB corner brackets */}
      <span className="card-corner corner-tl"></span>
      <span className="card-corner corner-tr"></span>
      <span className="card-corner corner-bl"></span>
      <span className="card-corner corner-br"></span>

      {/* Travelling laser trace line (CSS pulse) */}
      <div className="card-pulse-line"></div>

      <div className="card-header">
        <div className="card-header-left">
          {renderIcon()}
          <span className="card-badge">{project.badge || project.id.toUpperCase()}</span>
        </div>
        <span className="card-gallery-pill">
          <Images size={12} />
          {photoCount > 0 ? `${photoCount} PHOTO${photoCount > 1 ? 'S' : ''}` : `${slotCount} SLOTS`}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{project.title}</h3>
        <h4 className="card-subtitle">{project.subtitle}</h4>

        <div className="card-role">
          <span className="role-lbl">ROLE:</span> {project.role}
        </div>

        {project.noticeTag && (
          <div className="card-notice-pill">
            <span className="card-notice-dot" />
            <span>{project.noticeTag}</span>
          </div>
        )}

        <p className="card-description">{project.description}</p>

        <ul className="card-bullets">
          {project.bullets.slice(0, 3).map((bullet, idx) => (
            <li key={idx} className="card-bullet-item">
              <span className="card-bullet-dot"></span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-footer">
        <div className="card-tags">
          {project.tech.map((tag) => (
            <span key={tag} className="card-tag">{tag}</span>
          ))}
        </div>

        <div className="card-cta-row">
          <span className="card-cta-text">
            Open Project Page &amp; Gallery <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}
