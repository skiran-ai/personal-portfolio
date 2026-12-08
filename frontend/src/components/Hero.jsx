import React, { useState } from 'react';
import { Volume2, VolumeX, Bot, ArrowRight, Download, Mail, Phone, Sparkles, ArrowDown, MapPin, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import Python3DLogo from './Python3DLogo';

export default function Hero({
  onOpenResume,
  onOpenJarvis,
  isJarvisSpeaking,
  onPlayJarvisVoice,
  onStopJarvisVoice,
}) {
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 });

  const handlePhotoMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setPhotoTilt({ x, y });
  };

  const handlePhotoMouseLeave = () => {
    setPhotoTilt({ x: 0, y: 0 });
  };

  const scrollToStudio = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(92px, 11vh, 132px) clamp(16px, 4.2vw, 48px) clamp(26px, 4vh, 46px)',
      }}
    >
      <div className="container-shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
            alignItems: 'center',
            gap: 'clamp(26px, 4vw, 60px)',
          }}
        >
          {/* Left Column */}
          <div>
            <div data-in="sub" className="section-index-pill" style={{ marginBottom: '14px' }}>
              <span className="nl-live-dot" />
              <span>FDE // PYTHON · DJANGO · AGENTIC AI</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
                fontWeight: '300',
                lineHeight: '1.08',
                marginBottom: '14px',
                color: '#f4f2ff',
                letterSpacing: '-0.025em',
                textShadow: '0 2px 24px rgba(10, 6, 36, 0.75)',
              }}
            >
              <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '4px' }}>
                <span data-in="h1-1" style={{ display: 'block', fontWeight: '600' }}>
                  Suryakiran P J
                </span>
              </span>
              <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '6px' }}>
                <span
                  data-in="h1-2"
                  style={{
                    display: 'block',
                    fontSize: '0.62em',
                    fontWeight: '300',
                    color: '#f4f2ff',
                    marginTop: '4px',
                  }}
                >
                  Engineering{' '}
                  <span className="font-serif-accent" style={{ color: 'var(--peri-2)', fontSize: '1.22em' }}>
                    verifiable
                  </span>{' '}
                  AI &amp; Django systems
                </span>
              </span>
            </h1>

            <div data-in="sub">
              <p
                style={{
                  fontSize: 'clamp(0.96rem, 1.45vw, 1.12rem)',
                  fontWeight: '500',
                  color: '#f4f2ff',
                  marginBottom: '8px',
                  lineHeight: '1.4',
                }}
              >
                Python, Django REST Framework &amp;{' '}
                <span style={{ color: 'var(--peri-2)' }}>Schema-Grounded AI Workflows</span>
              </p>

              <p
                style={{
                  fontSize: '0.93rem',
                  color: 'var(--ink-2)',
                  lineHeight: '1.58',
                  maxWidth: '560px',
                  marginBottom: '16px',
                }}
              >
                Deterministic Django backends, reactive React interfaces, and structured AI workflows you can
                inspect directly — anchored by production ERP platform BatchWise.
              </p>

              {/* Recruiter Quick-Facts Strip */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '18px',
                }}
              >
                <span className="tech-pill tech-pill-emerald">
                  <CheckCircle2 size={13} />
                  Available Immediately
                </span>
                <span className="tech-pill">
                  <MapPin size={13} />
                  Ernakulam • Remote / Relocation Ready
                </span>
              </div>
            </div>

            {/* Jarvis Agent Bar + Primary Buttons */}
            <div data-in="actions">
              <div
                className="glass-panel"
                style={{
                  borderRadius: '14px',
                  padding: '11px clamp(12px, 2.2vw, 16px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginBottom: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    className="nl-orb"
                    style={{
                      width: '38px',
                      height: '38px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    <Bot size={19} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#f4f2ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Jarvis AI Representative
                      {isJarvisSpeaking && (
                        <span className="tech-pill tech-pill-emerald" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                          Speaking
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-2)' }}>
                      Paste a Job Description to check fit, or play Audio Brief
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => onOpenJarvis('jd')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 13px',
                      borderRadius: '9px',
                      background: 'rgba(111, 120, 255, 0.2)',
                      border: '1px solid rgba(160, 168, 255, 0.35)',
                      color: '#f4f2ff',
                      cursor: 'pointer',
                      fontWeight: '500',
                      fontSize: '0.8rem',
                    }}
                  >
                    <Sparkles size={14} color="#8d94ff" />
                    <span>Analyze JD Fit</span>
                  </button>

                  <button
                    onClick={isJarvisSpeaking ? onStopJarvisVoice : onPlayJarvisVoice}
                    title="Optional voice brief (only plays when clicked)"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 13px',
                      borderRadius: '9px',
                      background: isJarvisSpeaking ? 'rgba(239, 68, 68, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                      border: isJarvisSpeaking ? '1px solid #ef4444' : '1px solid rgba(205, 195, 255, 0.25)',
                      color: isJarvisSpeaking ? '#fca5a5' : '#f4f2ff',
                      cursor: 'pointer',
                      fontWeight: '500',
                      fontSize: '0.8rem',
                    }}
                  >
                    {isJarvisSpeaking ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{isJarvisSpeaking ? 'Stop Audio' : 'Audio Brief'}</span>
                  </button>
                </div>
              </div>

              {/* Public Action Buttons */}
              <div className="hero-buttons" style={{ display: 'flex', flexWrap: 'wrap', gap: '11px', marginBottom: '18px' }}>
                <a href="#projects" className="btn-primary">
                  <span>Try Live Project Sandbox</span>
                  <ArrowRight size={17} />
                </a>

                <button onClick={onOpenResume} className="btn-secondary">
                  <Download size={17} />
                  <span>ATS Resume &amp; CV</span>
                </button>

                <a href="#contact" className="btn-secondary">
                  <Mail size={17} />
                  <span>Contact</span>
                </a>
              </div>

              {/* Channels */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="font-mono-tag" style={{ fontSize: '0.76rem', color: 'var(--ink-3)', fontWeight: '400' }}>
                  CHANNELS:
                </span>
                <a href="https://github.com/skiran-ai" target="_blank" rel="noreferrer" title="GitHub Profile (@skiran-ai)" className="hero-social-btn">
                  <GithubIcon size={17} />
                </a>
                <a href="https://www.linkedin.com/in/surya-kiran-967659351" target="_blank" rel="noreferrer" title="LinkedIn Profile" className="hero-social-btn">
                  <LinkedinIcon size={17} />
                </a>
                <a href="tel:+918129867662" title="Call +91 8129867662" className="hero-social-btn">
                  <Phone size={17} />
                </a>
                <a href="mailto:suryakiranpjineesh@gmail.com" title="Email Suryakiran" className="hero-social-btn">
                  <Mail size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div
            data-in="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              position: 'relative',
            }}
          >
            <div
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={handlePhotoMouseLeave}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 'clamp(250px, 24vw, 330px)',
                height: 'clamp(245px, 36vh, 335px)',
                perspective: '1000px',
              }}
            >
              <div
                className="glass-panel"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(205, 190, 255, 0.28)',
                  transform: `rotateY(${photoTilt.x}deg) rotateX(${photoTilt.y}deg)`,
                  transition: 'transform 0.15s ease-out',
                }}
              >
                <img
                  src="/suryakiran.jpg"
                  alt="Suryakiran P J"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%' }}
                />

                <div
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    right: '10px',
                    padding: '9px 12px',
                    borderRadius: '12px',
                    background: 'rgba(18, 11, 56, 0.72)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(205, 190, 255, 0.25)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: '600', color: '#f4f2ff' }}>Suryakiran P J</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--peri-2)' }}>Python • Django • AI Systems</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className="nl-live-dot" />
                    <span style={{ fontSize: '0.7rem', color: '#7cf0bd', fontWeight: '600' }}>Open to Work</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Runtime Badge Card + Nectarline Frosted Scroll Card Row */}
            <div
              style={{
                width: '100%',
                maxWidth: 'clamp(250px, 32vw, 450px)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                alignItems: 'stretch',
                justifyContent: 'center',
              }}
            >
              <div
                className="glass-panel"
                style={{
                  flex: '1 1 200px',
                  borderRadius: '14px',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="font-mono-tag" style={{ fontSize: '0.64rem', color: 'var(--peri-2)', fontWeight: '500' }}>
                    RUNTIME STACK
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#f4f2ff', margin: '2px 0' }}>
                    Python 3 + Django
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--ink-2)', lineHeight: '1.35' }}>
                    DRF, PostgreSQL &amp; LLM Workflows
                  </div>
                </div>

                <div style={{ width: '64px', height: '64px', flexShrink: 0 }}>
                  <Python3DLogo />
                </div>
              </div>

              {/* Nectarline Scroll Card */}
              <button
                type="button"
                onClick={scrollToStudio}
                className="nl-scroll-card"
                style={{
                  flex: '0 0 auto',
                  minHeight: '94px',
                  width: '158px',
                }}
              >
                <div style={{ fontSize: '1.1rem', fontWeight: '400', lineHeight: 1.15, letterSpacing: '-0.01em' }}>
                  Scroll down
                  <br />
                  &amp; discover
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <ArrowDown size={19} style={{ animation: 'arrowBob 2.2s ease-in-out infinite' }} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(120, 110, 240, 0.14);
          border: 1px solid rgba(205, 190, 255, 0.18);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ink-2);
          transition: all 0.25s ease;
        }
        .hero-social-btn:hover {
          color: #ffffff;
          border-color: var(--peri-2);
          background: rgba(111, 120, 255, 0.28);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}
