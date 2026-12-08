import React from 'react';
import { Layers, Database, Cpu, Globe, Terminal, ArrowUpRight } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { FALLBACK_PROFILE } from '../data/portfolioFallback';

const CATEGORY_META = [
  { icon: Terminal, color: '#8d94ff' },
  { icon: Cpu, color: '#c4b5fd' },
  { icon: Globe, color: '#9b8cff' },
  { icon: Database, color: '#7cf0bd' },
];

export default function Skills({ profile = FALLBACK_PROFILE, onSelectEvidence }) {
  const [revealRef, isVisible] = useScrollReveal();
  const categories = profile?.skill_matrix || FALLBACK_PROFILE.skill_matrix;

  const handleEvidenceClick = (evidenceLabel) => {
    if (onSelectEvidence) {
      onSelectEvidence(evidenceLabel);
    }
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="section-pad">
      <div
        ref={revealRef}
        className="container-shell"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div className="section-index-pill">
            <Layers size={14} color="var(--peri-2)" />
            <span>02 // EVIDENCE-BACKED COMPETENCIES</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.9rem)', fontWeight: '300', color: '#f4f2ff', marginBottom: '12px' }}>
            Tech Stack &amp; <span className="font-serif-accent" style={{ color: 'var(--peri-2)', fontSize: '1.16em' }}>Proof Matrix</span>
          </h2>
          <p style={{ color: 'var(--ink-2)', maxWidth: '640px', margin: '0 auto', fontSize: '0.96rem' }}>
            Zero arbitrary percentage bars. Every capability below links directly to the system or sandbox where it is implemented.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '22px',
          }}
        >
          {categories.map((cat, idx) => {
            const meta = CATEGORY_META[idx % CATEGORY_META.length];
            const Icon = meta.icon;
            return (
              <div key={cat.category || idx} className="glass-panel glass-panel-interactive" style={{ padding: '24px', borderRadius: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: '600', color: '#f4f2ff' }}>{cat.category}</h3>
                  <Icon size={21} strokeWidth={1.35} color={meta.color} style={{ opacity: 0.85, flexShrink: 0 }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        padding: '12px 14px',
                        background: 'rgba(110, 90, 240, 0.08)',
                        borderRadius: '12px',
                        border: '1px solid rgba(205, 190, 255, 0.12)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.92rem', fontWeight: '600', color: '#f4f2ff' }}>{skill.name}</span>
                        <span
                          className="font-mono-tag"
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: '500',
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: skill.tier === 'Core' ? 'rgba(111, 120, 255, 0.2)' : 'rgba(196, 178, 255, 0.1)',
                            color: skill.tier === 'Core' ? '#b8bdff' : 'var(--ink-2)',
                          }}
                        >
                          {skill.tier}
                        </span>
                      </div>

                      <p style={{ fontSize: '0.78rem', color: 'var(--ink-2)', lineHeight: '1.45', marginBottom: '10px' }}>
                        {skill.note}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {skill.evidence?.map((ev, eIdx) => (
                          <button
                            key={eIdx}
                            type="button"
                            onClick={() => handleEvidenceClick(ev)}
                            title={`Inspect ${ev} in Projects`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '3px 9px',
                              borderRadius: '7px',
                              background: 'rgba(141, 148, 255, 0.12)',
                              border: '1px solid rgba(160, 165, 255, 0.28)',
                              color: '#b8bdff',
                              fontSize: '0.72rem',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            <span>{ev}</span>
                            <ArrowUpRight size={11} />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
