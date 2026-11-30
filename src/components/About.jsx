import React, { useState } from 'react';
import { ArrowUpRight, Award, Globe, GraduationCap } from 'lucide-react';
import { credentialsData } from '../data/experience';
import ScrollReveal from './ScrollReveal';
import './About.css';

  export default function About({ onNavigateProject }) {
    const [showSkin, setShowSkin] = useState(false);

    return (
      <section id="about" className="about-section">
        <div className="container about-container">
          {/* Dynamic trace anchor for aligning scroll spline */}
          <div className="trace-anchor" data-id="about" id="anchor-about"></div>

          <div className="about-grid">
            <ScrollReveal className="about-bio">
              <span className="eyebrow">01 // PROFILE</span>
              <h2 className="section-title">About Me</h2>
              <p className="bio-paragraph">
                Recent <strong>Business Information Systems (BIS)</strong> graduate (GPA 3.89/4.0) from the Arab Academy for Science, Technology &amp; Maritime Transport (AAST Cairo), seeking an entry-level role in <strong>full-stack development</strong> or <strong>UI/UX design</strong>.
              </p>
              <p className="bio-paragraph">
                I design interfaces in <strong>Figma</strong> and <strong>Canva</strong>, then build them end to end with <strong>React</strong>, <strong>React Native</strong>, <strong>Node.js</strong>, <strong>PHP</strong>, <strong>Python</strong>, and <strong>SQL/MySQL</strong> — backed by hands-on experience from UX and system analysis through to working features, freelance client launches, and in-company IT operations.
              </p>

              <div className="about-credentials">
                <div className="credential-pill">
                  <GraduationCap size={14} className="credential-icon" />
                  <span>{credentialsData.education.degree} · GPA {credentialsData.education.gpa}</span>
                </div>
                {onNavigateProject ? (
                  <button
                    type="button"
                    className="credential-pill credential-pill--interactive"
                    onClick={() => onNavigateProject('cib-certificate')}
                  >
                    <Award size={14} className="credential-icon" />
                    <span>CIB Summer Internship Certificate (Aug 2025)</span>
                    <ArrowUpRight size={13} className="credential-arrow" />
                  </button>
                ) : (
                  <div className="credential-pill">
                    <Award size={14} className="credential-icon" />
                    <span>CIB Summer Internship Certificate (Aug 2025)</span>
                  </div>
                )}
                <div className="credential-pill">
                  <Globe size={14} className="credential-icon" />
                  <span>Arabic (Native) · English (B2, Professional Working)</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="about-specs" delay={0.12}>
              {/* Tabs for switching front/back */}
              <div className="specs-tab-header">
                <div className="specs-switch-pill" role="tablist" aria-label="Profile card view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!showSkin}
                    className={`specs-tab-btn ${!showSkin ? 'active' : ''}`}
                    onClick={() => setShowSkin(false)}
                    aria-label="Show system specifications"
                  >
                    <span className="tab-led" />
                    SPECS.SYS
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={showSkin}
                    className={`specs-tab-btn ${showSkin ? 'active' : ''}`}
                    onClick={() => setShowSkin(true)}
                    aria-label="Show system avatar"
                  >
                    <span className="tab-led" />
                    AVATAR.EXE
                  </button>
                </div>
              </div>

              {/* 3D Flip Container */}
              <div className={`specs-card-wrapper ${showSkin ? 'flipped' : ''}`}>
                <div className="specs-card-inner">
                  {/* Front Side: Normal Specs Card */}
                  <div className="spec-card spec-card-front pcb-corners">
                    <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-br" aria-hidden="true" />
                    <div className="spec-card-header">
                      <span className="spec-model">DEVICE MODEL: MG-GRAD-2026</span>
                      <span className="spec-status">STATUS: CALIBRATED</span>
                    </div>
                    <div className="spec-card-body spec-front-body">
                      <div className="spec-highlights-grid">
                        <div className="spec-highlight-box spec-highlight-gpa">
                          <span className="spec-box-label">GPA SCORE</span>
                          <span className="spec-box-value highlight-gpa">3.89 / 4.0</span>
                          <span className="spec-box-sub">Excellent with Honor</span>
                        </div>
                        <div className="spec-highlight-box">
                          <span className="spec-box-label">ORIGIN PORT</span>
                          <span className="spec-box-value">Al Shorouk City</span>
                          <span className="spec-box-sub">Cairo, Egypt</span>
                        </div>
                      </div>

                      <div className="spec-rows-list">
                        <div className="spec-row">
                          <span className="spec-label">ROLE TARGET</span>
                          <span className="spec-value">Full-Stack Dev · UI/UX Designer</span>
                        </div>
                        <div className="spec-row spec-row-degree">
                          <span className="spec-label">DEGREE</span>
                          <span className="spec-value">B.Sc. Business Information Systems</span>
                        </div>
                        <div className="spec-row">
                          <span className="spec-label">LANGUAGES</span>
                          <span className="spec-value">Arabic (Native) · English (B2)</span>
                        </div>
                      </div>

                      <div className="spec-cores-block">
                        <span className="spec-label">STACK CORES</span>
                        <div className="spec-cores-chips">
                          {['Figma', 'React', 'React Native', 'Node.js', 'PHP', 'Python'].map((core) => (
                            <span key={core} className="spec-core-chip">{core}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="spec-card-footer">
                      <span className="spec-silkscreen">© 2026 GABER BOARD Rev 2.0</span>
                    </div>
                  </div>

                  {/* Back Side: Minecraft Avatar Card */}
                  <div className="spec-card spec-card-back pcb-corners">
                    <span className="pcb-corner pcb-corner-tl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-tr" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-bl" aria-hidden="true" />
                    <span className="pcb-corner pcb-corner-br" aria-hidden="true" />
                    <div className="spec-card-header">
                      <span className="spec-model">BIO INTERFACE: CHIP-GABER</span>
                      <span className="spec-status status-avatar">SKIN: PIXEL</span>
                    </div>
                    <div className="spec-card-body avatar-card-body">
                      <div className="avatar-stats-grid">
                        {/* Left: Avatar portrait showcase */}
                        <div className="avatar-portrait-col">
                          <div className="avatar-portrait-box">
                            <img
                              src="/assets/Minecraft Me.jpeg"
                              alt="Mohamed Mohamed Gaber Minecraft"
                              className="avatar-portrait-img"
                            />
                            <div className="avatar-scanlines" />
                            <span className="portrait-led led-top-left" />
                            <span className="portrait-led led-bottom-right" />
                          </div>
                          <div className="avatar-id-badge">
                            <span className="avatar-id-code">CHIP-MMG</span>
                            <span className="avatar-id-lvl">LV.26</span>
                          </div>
                        </div>

                        {/* Right: Detailed attributes */}
                        <div className="avatar-stats-details">
                          <div className="stat-meta-grid">
                            <div className="stat-meta-box">
                              <span className="stat-title">CLASS</span>
                              <span className="stat-value">Full-Stack Architect</span>
                            </div>
                            <div className="stat-meta-box">
                              <span className="stat-title">STATUS</span>
                              <span className="stat-value">2026 Graduated</span>
                            </div>
                          </div>

                          <div className="attribute-list">
                            <div className="attribute-row">
                              <div className="attr-head">
                                <span className="attr-label">STR · Frontend / React</span>
                                <span className="attr-val">90%</span>
                              </div>
                              <div className="attr-bar">
                                <div className="attr-bar-fill" style={{ width: '90%' }} />
                              </div>
                            </div>

                            <div className="attribute-row">
                              <div className="attr-head">
                                <span className="attr-label">INT · Backend / SQL</span>
                                <span className="attr-val">85%</span>
                              </div>
                              <div className="attr-bar">
                                <div className="attr-bar-fill" style={{ width: '85%' }} />
                              </div>
                            </div>

                            <div className="attribute-row">
                              <div className="attr-head">
                                <span className="attr-label">AGI · UI/UX / Figma</span>
                                <span className="attr-val">88%</span>
                              </div>
                              <div className="attr-bar">
                                <div className="attr-bar-fill" style={{ width: '88%' }} />
                              </div>
                            </div>

                            <div className="attribute-row attribute-row-perk">
                              <div className="attr-head">
                                <span className="attr-label">PERK · Academic Core</span>
                                <span className="attr-val perk-badge">GPA 3.89 / 4.0</span>
                              </div>
                              <div className="attr-bar perk-bar">
                                <div className="attr-bar-fill perk-fill" style={{ width: '97%' }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="spec-card-footer">
                      <span className="spec-silkscreen">CHARACTER CARD Rev 2.0 // GAME ON</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    );
  }
