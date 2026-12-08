import React from 'react';
import { Mail, Phone, Command, ArrowRight, FileText, Play } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenResume, onOpenCommandPalette, onOpenSandbox, apiHealth }) {
  const isOnline = apiHealth?.status === 'ok';

  return (
    <footer
      id="end"
      style={{
        minHeight: '85vh',
        padding: 'clamp(72px, 11vw, 150px) clamp(16px, 4.2vw, 48px) 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Nectarline Final CTA Panel */}
      <div className="container-shell">
        <div
          className="glass-panel"
          style={{
            position: 'relative',
            maxWidth: '880px',
            margin: '0 auto',
            padding: 'clamp(34px, 5vw, 56px) clamp(20px, 4.5vw, 60px) clamp(30px, 4.5vw, 48px)',
            borderRadius: '18px',
            textAlign: 'center',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, rgba(80, 58, 180, 0.34), rgba(40, 26, 110, 0.3))',
            border: '1px solid rgba(205, 190, 255, 0.2)',
          }}
        >
          {/* 1px Top Luminous Edge Highlight */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: '15%',
              right: '15%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(220, 200, 255, 0.8), transparent)',
            }}
          />

          <div className="font-mono-tag" style={{ fontSize: '0.72rem', color: 'var(--peri-2)', marginBottom: '12px' }}>
            05 // READY FOR PRODUCTION TEAMS
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.1rem, 4.8vw, 3.8rem)',
              fontWeight: '300',
              lineHeight: '1.04',
              letterSpacing: '-0.03em',
              color: '#f4f2ff',
              marginBottom: '16px',
            }}
          >
            Ship{' '}
            <span className="font-serif-accent" style={{ color: '#f4f2ff', fontSize: '1.14em' }}>
              Production
            </span>
            <br />
            Django &amp; AI Systems
          </h2>

          <p
            style={{
              color: 'var(--ink-2)',
              maxWidth: '520px',
              margin: '0 auto 28px',
              fontSize: 'clamp(0.92rem, 1.35vw, 1.05rem)',
              lineHeight: '1.55',
            }}
          >
            Immediate availability for Full Stack, Python/Django Backend, or Forward Deployed Engineer roles across Kochi, Bengaluru, or Remote.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
            <button onClick={onOpenResume} className="btn-primary">
              <FileText size={16} />
              <span>View ATS Resume &amp; CV</span>
            </button>
            <button onClick={() => onOpenSandbox?.()} className="btn-secondary">
              <Play size={15} />
              <span>Test BatchWise Sandbox</span>
            </button>
            <a href="#contact" className="btn-secondary">
              <span>Let&apos;s Connect</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="font-mono-tag" style={{ fontSize: '0.74rem', color: 'var(--ink-3)', letterSpacing: '0.02em' }}>
            Python 3 · Django DRF · PostgreSQL Row Locks · React 19 · Docker
          </div>
        </div>
      </div>

      {/* Bottom Footer Content */}
      <div className="container-shell" style={{ marginTop: 'clamp(48px, 8vw, 110px)' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            paddingBottom: '26px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span className="nl-orb" style={{ width: '24px', height: '24px', display: 'inline-block' }} />
              <span style={{ fontSize: '1.15rem', fontWeight: '600', color: '#f4f2ff' }}>
                SURYAKIRAN <span style={{ color: 'var(--peri-2)' }}>P J</span>
              </span>
            </div>
            <p style={{ color: 'var(--ink-3)', fontSize: '0.84rem' }}>
              AI-Integrated Full Stack &amp; Forward Deployed Engineer (Python / Django)
            </p>
          </div>

          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#about" style={{ color: 'var(--ink-2)', textDecoration: 'none', fontSize: '0.86rem' }}>
              Engineering
            </a>
            <a href="#skills" style={{ color: 'var(--ink-2)', textDecoration: 'none', fontSize: '0.86rem' }}>
              Evidence Stack
            </a>
            <a href="#projects" style={{ color: 'var(--ink-2)', textDecoration: 'none', fontSize: '0.86rem' }}>
              Sandboxes
            </a>
            <a href="#contact" style={{ color: 'var(--ink-2)', textDecoration: 'none', fontSize: '0.86rem' }}>
              Contact
            </a>
            <button
              onClick={onOpenResume}
              style={{ background: 'none', border: 'none', color: 'var(--peri-2)', cursor: 'pointer', fontSize: '0.86rem', fontWeight: '600' }}
            >
              ATS Resume
            </button>
            <button
              onClick={onOpenCommandPalette}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ink-2)',
                cursor: 'pointer',
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Command size={13} /> Ctrl+K
            </button>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="https://github.com/skiran-ai" target="_blank" rel="noreferrer" style={{ color: 'var(--ink-2)' }} title="GitHub (@skiran-ai)">
              <GithubIcon size={18} />
            </a>
            <a href="https://www.linkedin.com/in/surya-kiran-967659351" target="_blank" rel="noreferrer" style={{ color: 'var(--ink-2)' }} title="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href="tel:+918129867662" style={{ color: 'var(--ink-2)' }} title="Call +91 8129867662">
              <Phone size={18} />
            </a>
            <a href="mailto:suryakiranpjineesh@gmail.com" style={{ color: 'var(--ink-2)' }} title="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: '18px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.78rem',
            color: 'var(--ink-3)',
          }}
        >
          <div>© {CURRENT_YEAR} Suryakiran P J. Built with React 19, Django REST &amp; Three.js.</div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 12px',
              borderRadius: '9999px',
              background: 'rgba(170, 150, 255, 0.08)',
              border: '1px solid rgba(190, 170, 255, 0.16)',
              color: 'var(--ink-2)',
            }}
          >
            <span className="nl-live-dot" style={{ background: isOnline ? '#5ee6a8' : '#8d94ff' }} />
            {isOnline ? (
              <span>
                Django API Online • {apiHealth.latency_ms}ms • Jarvis:{' '}
                {apiHealth.jarvis_mode === 'gemini_live' ? `Gemini (${apiHealth.gemini_model})` : 'Grounded Local'}
                {apiHealth.github_last_push ? ` • GitHub Push: ${apiHealth.github_last_push}` : ''}
              </span>
            ) : (
              <span>Edge Fallback Mode (Static Demo Active)</span>
            )}
          </div>
        </div>

        {/* Nectarline Giant Ghosted Wordmark */}
        <div
          aria-hidden="true"
          style={{
            marginTop: '22px',
            textAlign: 'center',
            fontWeight: '300',
            fontSize: 'clamp(3.2rem, 13.5vw, 10.5rem)',
            lineHeight: '0.84',
            letterSpacing: '-0.05em',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            background: 'linear-gradient(180deg, rgba(210, 195, 255, 0.24), rgba(210, 195, 255, 0) 88%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            pointerEvents: 'none',
          }}
        >
          Suryakiran
        </div>
      </div>
    </footer>
  );
}
