import React, { useState, useEffect } from 'react';
import { Bot, FileText, Menu, X, Command } from 'lucide-react';

export default function Navbar({
  onOpenResume,
  onToggleJarvis,
  onOpenCommandPalette,
  isJarvisSpeaking = false,
  apiHealth = null,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const h = window.innerHeight || 900;
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 0.5 * h);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const backendOnline = apiHealth?.status === 'ok';

  return (
    <header
      data-in="nav"
      className={isScrolled ? 'nl-nav-scrolled' : ''}
      style={{
        position: 'fixed',
        top: 'clamp(12px, 1.8vw, 22px)',
        left: 'clamp(14px, 2.5vw, 36px)',
        right: 'clamp(14px, 2.3vw, 32px)',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <div
        className="container-shell"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          pointerEvents: 'auto',
        }}
      >
        {/* Left Brand (Exact Portfolio Identity + Nectarline Orb Aura) */}
        <a
          href="#hero"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: 'inherit',
            flexShrink: 0,
          }}
        >
          <div
            className="nl-orb"
            style={{
              position: 'relative',
              width: '38px',
              height: '38px',
              padding: '2px',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <img
              src="/suryakiran.jpg"
              alt="Suryakiran P J"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center top',
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontSize: '1.06rem',
                fontWeight: '600',
                letterSpacing: '-0.015em',
                color: '#f4f2ff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                lineHeight: 1.15,
              }}
            >
              <span>SURYAKIRAN</span>
              <span style={{ color: 'var(--peri-2)' }}>P J</span>
            </div>
            <div
              style={{
                fontSize: '0.7rem',
                color: 'var(--ink-2)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: backendOnline ? '#5ee6a8' : '#8d94ff',
                  boxShadow: backendOnline ? '0 0 8px #5ee6a8' : '0 0 8px #8d94ff',
                  display: 'inline-block',
                }}
              />
              <span>Full Stack &amp; AI Engineer</span>
            </div>
          </div>
        </a>

        {/* Center Nectarline Transparent Glass Pill (Exact Portfolio Nav Items) */}
        <nav
          className="nl-nav-menu desktop-nav"
          aria-label="Primary Navigation"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '4px',
            padding: '5px',
            borderRadius: '12px',
          }}
        >
          <a href="#about" className="nav-link-item">
            Engineering &amp; Edu
          </a>
          <a href="#skills" className="nav-link-item">
            Evidence Stack
          </a>
          <a href="#projects" className="nav-link-item">
            Projects &amp; Sandboxes
          </a>
          <a href="#contact" className="nav-link-item">
            Contact
          </a>
        </nav>

        {/* Right Action Pills (Exact Portfolio Buttons in Nectarline Transparent & Dark Pill Styling) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            className="hide-on-small nl-pill-ghost"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              height: '42px',
              padding: '0 13px',
              borderRadius: '10px',
              background: 'rgba(120, 124, 220, 0.22)',
              border: '1px solid rgba(205, 195, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#f4f2ff',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: '500',
              whiteSpace: 'nowrap',
            }}
          >
            <Command size={13} />
            <span>Ctrl+K</span>
          </button>

          <button
            onClick={onToggleJarvis}
            title="Chat with Jarvis AI or Run JD Fit Analyzer"
            className="nl-pill-grey"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              height: '42px',
              padding: '0 15px',
              borderRadius: '10px',
              background: isScrolled
                ? 'rgba(30, 26, 86, 0.65)'
                : isJarvisSpeaking
                ? 'rgba(111, 120, 255, 0.45)'
                : 'rgba(120, 124, 200, 0.42)',
              border: isJarvisSpeaking
                ? '1px solid rgba(160, 165, 255, 0.6)'
                : '1px solid rgba(210, 210, 255, 0.22)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#f4f2ff',
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              transition: 'all 0.25s ease',
            }}
          >
            <Bot size={15} />
            <span>Jarvis AI</span>
            {isJarvisSpeaking && (
              <span style={{ display: 'flex', gap: '2px', alignItems: 'center', marginLeft: '2px' }}>
                <span className="sound-bar" style={{ height: '10px' }} />
                <span className="sound-bar" style={{ height: '14px' }} />
                <span className="sound-bar" style={{ height: '8px' }} />
              </span>
            )}
          </button>

          <button
            onClick={onOpenResume}
            title="View & Download ATS Resume / CV"
            className="nav-resume-btn nl-pill-dark"
            style={{
              height: '42px',
              padding: '0 16px',
              fontSize: '0.84rem',
              fontWeight: '500',
              borderRadius: '10px',
              background: '#141a4d',
              border: '1px solid rgba(160, 160, 255, 0.22)',
              color: '#f4f2ff',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              whiteSpace: 'nowrap',
              transition: 'all 0.25s ease',
            }}
          >
            <FileText size={14} />
            <span className="hide-on-small">ATS Resume</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(120, 124, 220, 0.28)',
              border: '1px solid rgba(205, 195, 255, 0.24)',
              backdropFilter: 'blur(12px)',
              borderRadius: '10px',
              color: '#f4f2ff',
              cursor: 'pointer',
              width: '40px',
              height: '40px',
            }}
            className="mobile-toggle"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="glass-panel"
          style={{
            marginTop: '12px',
            padding: '20px',
            borderRadius: '16px',
            background: 'rgba(18, 12, 58, 0.92)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 24px 50px rgba(8, 3, 30, 0.72)',
            animation: 'fadeIn 0.2s ease-out',
            pointerEvents: 'auto',
          }}
        >
          <a href="#about" onClick={() => setMobileMenuOpen(false)} style={{ color: '#f4f2ff', textDecoration: 'none', fontSize: '0.96rem', fontWeight: '500', padding: '6px 0' }}>
            Engineering &amp; Education
          </a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} style={{ color: '#f4f2ff', textDecoration: 'none', fontSize: '0.96rem', fontWeight: '500', padding: '6px 0' }}>
            Evidence Stack
          </a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} style={{ color: '#f4f2ff', textDecoration: 'none', fontSize: '0.96rem', fontWeight: '500', padding: '6px 0' }}>
            Projects &amp; Sandboxes
          </a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} style={{ color: '#f4f2ff', textDecoration: 'none', fontSize: '0.96rem', fontWeight: '500', padding: '6px 0' }}>
            Contact
          </a>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '12px', borderTop: '1px solid var(--line)' }}>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', borderRadius: '10px' }}
            >
              <FileText size={16} />
              <span>ATS Resume &amp; CV</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCommandPalette(); }}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', borderRadius: '10px' }}
            >
              <Command size={16} />
              <span>Command Palette</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        .nav-link-item {
          display: inline-flex;
          align-items: center;
          padding: 8px 13px;
          border-radius: 8px;
          color: #f4f2ff;
          text-decoration: none;
          font-size: 0.86rem;
          font-weight: 500;
          white-space: nowrap;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .nav-link-item:hover {
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
        }
        .nl-pill-grey:hover,
        .nl-pill-ghost:hover {
          transform: translateY(-1px);
          background: rgba(140, 144, 230, 0.52) !important;
        }
        .nl-pill-dark:hover {
          transform: translateY(-1px);
          background: #1c2363 !important;
        }
        @media (min-width: 1025px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
        @media (max-width: 560px) {
          .nav-resume-btn { display: none !important; }
        }
        @media (max-width: 720px) {
          .hide-on-small { display: none !important; }
        }
      `}</style>
    </header>
  );
}
