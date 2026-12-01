import React, { useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Car,
  CheckSquare,
  Compass,
  ExternalLink,
  FileText,
  Images,
  Package,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  User,
  Wrench
} from 'lucide-react';
import './FeaturedProject.css';

const ROLE_PHONES = [
  {
    id: 'customer',
    label: 'Customer',
    title: 'CarKit',
    subtitle: 'CUSTOMER VIEW',
    status: '24/7 LIVE',
    footerTag: 'CUSTOMER VIEW',
    caption: 'Parts, Rescue & Upgrades',
    accent: '#d946b8',
    accentRgb: '217, 70, 184',
    bezelBg: 'linear-gradient(160deg, #270b38 0%, #0d0318 65%, #070110 100%)',
    screenBg: 'linear-gradient(180deg, #130424 0%, #090212 100%)',
    cardBg: 'rgba(34, 9, 58, 0.72)'
  },
  {
    id: 'provider',
    label: 'Provider',
    title: 'CarKit',
    subtitle: 'PROVIDER VIEW',
    status: 'ONLINE',
    footerTag: 'PROVIDER VIEW',
    caption: 'Bookings, Teams & KPIs',
    accent: '#10b981',
    accentRgb: '16, 185, 129',
    bezelBg: 'linear-gradient(160deg, #0b3327 0%, #041611 65%, #020b08 100%)',
    screenBg: 'linear-gradient(180deg, #062119 0%, #03110d 100%)',
    cardBg: 'rgba(10, 44, 34, 0.72)'
  },
  {
    id: 'vendor',
    label: 'Vendor',
    title: 'CarKit',
    subtitle: 'VENDOR VIEW',
    status: 'SYNCED',
    footerTag: 'VENDOR VIEW',
    caption: 'Inventory, Orders & Sales',
    accent: '#38bdf8',
    accentRgb: '56, 189, 248',
    bezelBg: 'linear-gradient(160deg, #0d2552 0%, #051128 65%, #020814 100%)',
    screenBg: 'linear-gradient(180deg, #071936 0%, #040d1f 100%)',
    cardBg: 'rgba(13, 35, 74, 0.72)'
  }
];

const PIPELINE_STEPS = [
  { num: '01', label: '50+ UI/UX' },
  { num: '02', label: 'Applied Admin Web' },
  { num: '03', label: '1 App · 3 Role Views' },
  { num: '04', label: 'Team Docs' }
];

function RoleMockupScreen({ role }) {
  if (role.id === 'customer') {
    return (
      <div className="ck-mock-body">
        <div className="ck-mock-banner">
          <div className="ck-mock-banner-top">
            <span className="ck-mock-eyebrow">ROADSIDE RESCUE</span>
            <span className="ck-mock-pill">24/7</span>
          </div>
          <svg viewBox="0 0 180 54" className="ck-mock-car-svg" aria-hidden="true">
            <line x1="8" y1="46" x2="172" y2="46" stroke="rgba(217, 70, 184, 0.25)" strokeWidth="1" strokeDasharray="5 3" />
            <path
              d="M 24 37 Q 31 24, 48 21 L 74 20 Q 86 11, 108 13 L 136 18 Q 154 21, 160 32 L 160 40 Q 152 43, 140 43 L 38 43 Q 27 43, 24 37 Z"
              fill="rgba(217, 70, 184, 0.14)"
              stroke="#d946b8"
              strokeWidth="1.5"
            />
            <circle cx="52" cy="41" r="7.5" fill="#0d0318" stroke="#e8ddf7" strokeWidth="1.2" />
            <circle cx="134" cy="41" r="7.5" fill="#0d0318" stroke="#e8ddf7" strokeWidth="1.2" />
          </svg>
        </div>

        <div className="ck-mock-quick-row">
          <div className="ck-mock-quick-btn">
            <Car size={11} />
            <span>Parts</span>
          </div>
          <div className="ck-mock-quick-btn">
            <Wrench size={11} />
            <span>Service</span>
          </div>
          <div className="ck-mock-quick-btn">
            <Sparkles size={11} />
            <span>Upgrade</span>
          </div>
        </div>

        <div className="ck-mock-card">
          <div className="ck-mock-card-row">
            <span className="ck-mock-card-title">Ceramic Brake Kit</span>
            <span className="ck-mock-badge">OEM</span>
          </div>
          <div className="ck-mock-card-sub">
            <span>EGP 3,100</span>
            <ShoppingCart size={10} />
          </div>
        </div>

        <div className="ck-mock-nav">
          <Compass size={11} className="is-lit" />
          <Wrench size={11} />
          <ShoppingCart size={11} />
          <User size={11} />
        </div>
      </div>
    );
  }

  if (role.id === 'provider') {
    return (
      <div className="ck-mock-body">
        <div className="ck-mock-banner">
          <div className="ck-mock-banner-top">
            <span className="ck-mock-eyebrow">BOOKING GROWTH</span>
            <span className="ck-mock-pill">+34%</span>
          </div>
          <svg viewBox="0 0 180 54" className="ck-mock-chart-svg" aria-hidden="true">
            <defs>
              <linearGradient id="ck-prov-area" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 10 44 C 35 42, 48 28, 72 30 C 96 32, 112 16, 136 18 C 150 19, 162 10, 172 8 L 172 50 L 10 50 Z"
              fill="url(#ck-prov-area)"
            />
            <path
              d="M 10 44 C 35 42, 48 28, 72 30 C 96 32, 112 16, 136 18 C 150 19, 162 10, 172 8"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="172" cy="8" r="3" fill="#6ee7b7" />
          </svg>
        </div>

        <div className="ck-mock-kpi-row">
          <div className="ck-mock-kpi">
            <strong>28</strong>
            <span>Jobs</span>
          </div>
          <div className="ck-mock-kpi">
            <strong>4.9</strong>
            <span>Rating</span>
          </div>
          <div className="ck-mock-kpi">
            <strong>6</strong>
            <span>Crew</span>
          </div>
        </div>

        <div className="ck-mock-card">
          <div className="ck-mock-card-row">
            <span className="ck-mock-card-title">Roadside Oil &amp; Tire</span>
            <span className="ck-mock-badge">ACTIVE</span>
          </div>
          <div className="ck-mock-card-sub">
            <span>Crew #04 Dispatched</span>
            <Activity size={10} />
          </div>
        </div>

        <div className="ck-mock-nav">
          <Activity size={11} className="is-lit" />
          <Wrench size={11} />
          <Calendar size={11} />
          <ShieldCheck size={11} />
        </div>
      </div>
    );
  }

  return (
    <div className="ck-mock-body">
      <div className="ck-mock-banner">
        <div className="ck-mock-banner-top">
          <span className="ck-mock-eyebrow">MONTHLY REVENUE</span>
          <span className="ck-mock-pill">+22%</span>
        </div>
        <div className="ck-mock-revenue">EGP 11,230</div>
        <div className="ck-mock-bars" aria-hidden="true">
          <span style={{ height: '42%' }} />
          <span style={{ height: '65%' }} />
          <span style={{ height: '54%' }} />
          <span style={{ height: '82%' }} />
          <span style={{ height: '70%' }} />
          <span className="is-peak" style={{ height: '96%' }} />
        </div>
      </div>

      <div className="ck-mock-card">
        <div className="ck-mock-card-row">
          <span className="ck-mock-card-title">Air Filter Pro</span>
          <span className="ck-mock-badge">IN STOCK</span>
        </div>
        <div className="ck-mock-card-sub">
          <span>24 Units · Auto Sync</span>
          <Package size={10} />
        </div>
      </div>

      <div className="ck-mock-card">
        <div className="ck-mock-card-row">
          <span className="ck-mock-card-title">Order #CK-408</span>
          <span className="ck-mock-badge">SHIPPED</span>
        </div>
        <div className="ck-mock-card-sub">
          <span>EGP 2,450</span>
          <TrendingUp size={10} />
        </div>
      </div>

      <div className="ck-mock-nav">
        <BarChart3 size={11} className="is-lit" />
        <Package size={11} />
        <ShoppingCart size={11} />
        <User size={11} />
      </div>
    </div>
  );
}

export default function FeaturedProject({ project, onNavigateProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    dx: 0,
    didDrag: false
  });

  if (!project) return null;

  const activeRole = ROLE_PHONES[activeIndex];

  const getSlotClass = (idx) => {
    const diff = (idx - activeIndex + ROLE_PHONES.length) % ROLE_PHONES.length;
    if (diff === 0) return 'is-front';
    if (diff === 1) return 'is-right';
    return 'is-left';
  };

  const handleStagePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
      didDrag: false
    };
  };

  const handleStagePointerMove = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    state.dx = dx;

    if (!state.didDrag && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      state.didDrag = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    if (state.didDrag) {
      const clamped = Math.max(-44, Math.min(44, dx * 0.45));
      setDragOffsetX(clamped);
    }
  };

  const handleStagePointerEnd = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const { dx, didDrag } = state;
    state.active = false;
    state.pointerId = null;
    setIsDragging(false);
    setDragOffsetX(0);

    if (didDrag) {
      if (dx <= -32) {
        setActiveIndex((prev) => (prev + 1) % ROLE_PHONES.length);
      } else if (dx >= 32) {
        setActiveIndex((prev) => (prev - 1 + ROLE_PHONES.length) % ROLE_PHONES.length);
      }
      window.setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 60);
    }
  };

  const handlePhoneClick = (idx) => {
    if (dragStateRef.current.didDrag) return;
    if (idx === activeIndex) {
      onNavigateProject?.(project.id);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <div className="featured-project-container">
      {/* Dynamic trace anchor for Work / CarKit */}
      <div className="trace-anchor" data-id="work" id="anchor-work"></div>

      <div className="featured-grid">
        {/* Left: Interactive 3D Fanned Tri-Phone Mockup Stage */}
        <div
          className="featured-visual"
          style={{
            '--ck-active-accent': activeRole.accent,
            '--ck-active-rgb': activeRole.accentRgb,
            '--ck-drag-x': `${dragOffsetX}px`
          }}
        >
          <div
            className={`ck-fan-stage ${isDragging ? 'is-dragging' : ''}`}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerEnd}
            onPointerCancel={handleStagePointerEnd}
          >
            <div className="ck-stage-spotlight" aria-hidden="true" />

            {ROLE_PHONES.map((role, idx) => {
              const slotClass = getSlotClass(idx);
              const isFront = slotClass === 'is-front';

              return (
                <button
                  key={role.id}
                  type="button"
                  className={`ck-fan-phone ${slotClass}`}
                  style={{
                    '--phone-accent': role.accent,
                    '--phone-rgb': role.accentRgb,
                    '--phone-bezel': role.bezelBg,
                    '--phone-screen': role.screenBg,
                    '--phone-card': role.cardBg,
                    '--float-delay': `${idx * -1.4}s`
                  }}
                  onClick={() => handlePhoneClick(idx)}
                  aria-label={
                    isFront
                      ? `Open ${project.title} project page and gallery`
                      : `Preview ${role.label} app view`
                  }
                >
                  <div className="ck-fan-float">
                    <div className="ck-fan-island">
                      <span className="ck-fan-camera" />
                    </div>

                    <div className="ck-fan-bezel">
                      <div className="ck-mock-statusbar">
                        <span>9:41</span>
                        <span className="ck-mock-signal-bars">
                          <i /><i /><i />
                        </span>
                      </div>

                      <div className="ck-mock-apphead">
                        <div className="ck-mock-app-titles">
                          <strong>{role.title}</strong>
                          <span>{role.subtitle}</span>
                        </div>
                        <span className="ck-mock-live">{role.status}</span>
                      </div>

                      <RoleMockupScreen role={role} />

                      {isFront && (
                        <div className="ck-fan-footer-bar">
                          <span className="ck-fan-caption">{role.caption}</span>
                          <span className="ck-fan-open-chip">
                            <ArrowUpRight size={11} />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Minimalist Interactive Control Strip */}
          <div className="ck-stage-controls">
            <div className="ck-role-switcher" role="tablist" aria-label="Select CarKit mobile app role">
              {ROLE_PHONES.map((role, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`ck-role-tab ${isSelected ? 'is-active' : ''}`}
                    style={{
                      '--tab-accent': role.accent,
                      '--tab-rgb': role.accentRgb
                    }}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="ck-role-dot" />
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="ck-stage-hint">Swipe or drag screens to slide between views · Tap front phone for gallery</span>
          </div>
        </div>

        {/* Right: Clean Editorial Story + 4-Stage Pipeline */}
        <div className="featured-info">
          <div className="featured-header-row">
            <span className="eyebrow-featured">FEATURED SYSTEM CHIP</span>
            {project.period && (
              <span className="featured-period-pill">
                <Calendar size={12} />
                <span>{project.period}</span>
              </span>
            )}
          </div>

          <h3 className="project-title">{project.title}</h3>
          <h4 className="project-subtitle">{project.subtitle}</h4>

          {/* Sleek Minimal 4-Stage Build Pipeline */}
          <div className="ck-pipeline-strip" aria-label="CarKit build stages">
            {PIPELINE_STEPS.map((step, i) => (
              <React.Fragment key={step.num}>
                <div className="ck-pipeline-node">
                  <span className="ck-pipe-num">{step.num}</span>
                  <span className="ck-pipe-label">{step.label}</span>
                </div>
                {i < PIPELINE_STEPS.length - 1 && <span className="ck-pipe-line" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>

          <div className="role-badge">
            <span className="role-label">ROLE:</span>
            <span className="role-value">{project.role}</span>
          </div>

          <p className="project-description">{project.description}</p>

          <ul className="project-bullets">
            {project.bullets.map((bullet, idx) => (
              <li key={idx} className="bullet-item">
                <CheckSquare size={14} className="bullet-icon" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="tech-tags">
            {project.tech.map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>

          <div className="project-links">
            {onNavigateProject && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigateProject(project.id)}
              >
                <Images size={14} /> Project Page &amp; Gallery
              </button>
            )}
            <a
              href={project.links?.demo || 'https://ankle-slept-59917625.figma.site/'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Public Landing Site <ExternalLink size={14} />
            </a>
            <a
              href={project.links?.manual || '/assets/CK/User manual.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              User Manual <FileText size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
