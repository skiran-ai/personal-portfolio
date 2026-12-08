import React from 'react';
import { GraduationCap, MapPin, Cpu, Code2, Server, CheckCircle2, Award } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';
import { FALLBACK_PROFILE } from '../data/portfolioFallback';

export default function AboutEducation({ profile = FALLBACK_PROFILE }) {
  const [sectionRef, sectionVisible] = useScrollReveal();
  const pillars = profile?.engineering_pillars || FALLBACK_PROFILE.engineering_pillars;
  const allEdu = profile?.education || FALLBACK_PROFILE.education;
  const primaryEdu = allEdu.filter((e) => e.tier !== 'secondary');
  const secondaryEdu = allEdu.filter((e) => e.tier === 'secondary');
  const certifications = profile?.certifications || FALLBACK_PROFILE.certifications || [];

  const pillarIcons = [Server, Cpu, Code2];
  const pillarColors = ['#8d94ff', '#c4b5fd', '#9b8cff'];

  return (
    <section id="about" className="section-pad">
      <div
        ref={sectionRef}
        className="container-shell"
        style={{
          opacity: sectionVisible ? 1 : 0,
          transform: sectionVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-index-pill">
            <Cpu size={14} color="var(--cyan)" />
            <span>01 // ENGINEERING APPROACH &amp; CREDENTIALS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.9rem)', fontWeight: '300', color: '#f4f2ff', marginBottom: '12px' }}>
            How I <span className="font-serif-accent" style={{ color: 'var(--peri-2)', fontSize: '1.16em' }}>Build &amp; Ship</span>
          </h2>
          <p style={{ color: 'var(--ink-2)', maxWidth: '640px', margin: '0 auto', fontSize: '0.96rem' }}>
            Focused on verifiable backend systems, schema-safe AI workflows, and real full-stack execution rather than decorative claims.
          </p>
        </div>

        {/* 1. Engineering Pillars First */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            const color = pillarColors[idx % pillarColors.length];
            return (
              <div
                key={pillar.id || idx}
                className="glass-panel glass-panel-interactive"
                style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                {/* Nectarline Bare Line Icon (no heavy tile) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="font-mono-tag" style={{ fontSize: '0.72rem', color: 'var(--ink-3)' }}>
                    0{idx + 1} // PILLAR
                  </span>
                  <Icon size={22} strokeWidth={1.35} color={color} style={{ opacity: 0.88 }} />
                </div>
                <h3 style={{ fontSize: '1.14rem', fontWeight: '500', color: '#f4f2ff' }}>{pillar.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-2)', lineHeight: '1.58' }}>
                  {pillar.summary}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2. Primary Technical & Degree Credentials */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
            marginBottom: '20px',
          }}
        >
          {primaryEdu.map((edu, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-interactive"
              style={{
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderColor: idx === 0 ? 'rgba(160, 145, 255, 0.28)' : 'var(--border-subtle)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="tech-pill">{idx === 0 ? 'Professional Training' : 'Undergraduate Degree'}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <CheckCircle2 size={13} />
                    {edu.period}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', fontWeight: '700', color: '#fff', marginBottom: '6px' }}>
                  {edu.degree}
                </h3>
                <div style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--cyan)', marginBottom: '8px' }}>
                  {edu.institution}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  <MapPin size={13} />
                  <span>{edu.location}</span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                  {edu.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Compact Secondary Schooling Strip */}
        {secondaryEdu.length > 0 && (
          <div
            className="glass-panel"
            style={{
              padding: '16px 22px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              marginBottom: certifications.length > 0 ? '20px' : '0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: '600', color: 'var(--ink-2)' }}>
              <GraduationCap size={17} strokeWidth={1.4} color="var(--peri-2)" />
              <span>Earlier Schooling:</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.82rem', color: 'var(--ink-2)' }}>
              {secondaryEdu.map((edu, idx) => (
                <span key={idx}>
                  <strong style={{ color: '#f4f2ff' }}>{edu.degree}</strong> — {edu.institution} ({edu.location})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 4. Certifications & Conferences */}
        {certifications.length > 0 && (
          <div
            className="glass-panel"
            style={{
              padding: '22px 24px',
              borderColor: 'rgba(160, 145, 255, 0.22)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', fontWeight: '700', color: '#fff', marginBottom: '14px' }}>
              <Award size={17} color="var(--cyan)" />
              <span>Certifications &amp; International Conferences (2026)</span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '14px',
              }}
            >
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#e2e8f0' }}>{cert.title}</span>
                    <span style={{ fontSize: '0.74rem', fontWeight: '600', color: 'var(--cyan)' }}>{cert.date}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    {cert.institution}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    <strong style={{ color: '#cbd5e1' }}>Topic:</strong> {cert.topic}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
