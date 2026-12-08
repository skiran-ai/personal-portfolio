import React, { useState } from 'react';
import { X, Download, Printer, Check, Copy, FileText, ExternalLink, Eye, Code, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { API_BASE } from '../config/api';

const FOCUS_PRESETS = {
  balanced: {
    label: 'Balanced Full Stack',
    summary:
      'Full stack developer with hands-on experience in Python, Django REST Framework, PostgreSQL and React. Built and deployed BatchWise (https://batchwise-three.vercel.app), a multi-tenant pharmacy ERP with First-Expiry-First-Out (FEFO) billing, database-level row locking for concurrent checkouts, and an LLM-based supplier invoice ingestion pipeline with human approval before commit.',
    skillsOrder: [
      'Languages: Python, JavaScript (ES6+), SQL, HTML5, CSS3',
      'Backend: Django, Django REST Framework, REST API design, Token Authentication, PostgreSQL row-level locking (select_for_update), ACID transactions, Middleware',
      'AI and Data: LLM integration, Google Gemini API (structured JSON output), Ollama, invoice OCR and data extraction, Prompt engineering',
      'Frontend: React, Vite, Tailwind CSS, Point-of-Sale UI, Barcode scanner input, Thermal receipt printing',
      'Databases and DevOps: PostgreSQL, SQLite, Docker, Docker Compose, Nginx, Gunicorn, Git, GitHub, Linux, Postman, Vercel, Render',
    ],
  },
  backend: {
    label: 'Backend / Django Focus',
    summary:
      'Python & Django Backend Engineer focused on normalized relational modeling (PostgreSQL), atomic concurrency safety via select_for_update row locking, multi-tenant workspace isolation, and First-Expiry-First-Out (FEFO) dispensing architectures.',
    skillsOrder: [
      'Backend Core: Python, Django, Django REST Framework (DRF), REST API design, Middleware, Token Authentication',
      'Data Integrity: PostgreSQL, SQLite, ACID Transactions, select_for_update Row Locks, Normalization, Indexing',
      'Security & Tenancy: Multi-Tenant Isolation, Role-Gated Permissions, Input Validation, CORS Scoping',
      'Integrations & DevOps: Ollama / Cloud Vision LLM Pipeline, Docker, Docker Compose, Nginx, Gunicorn, Render, Vercel, Git/GitHub',
    ],
  },
  ai: {
    label: 'AI Integration Focus',
    summary:
      'Full Stack & AI Integration Engineer building LLM vision pipelines (Cloud Vision, Ollama, fallback) with deterministic Python guardrails — extracting distributor bills into structured JSON drafts while flagging supplier rate hikes (>=10%) and MRP violations prior to human pharmacist approval.',
    skillsOrder: [
      'AI and Data: LLM integration, Google Gemini API (structured JSON output), Ollama, Invoice OCR & Data Extraction, Prompt engineering',
      'Audit Agents: Supplier Rate-Hike Detection (>=10%), MRP Margin Violation Checks, Pharmacist Commit Gates',
      'Backend Guardrails: Python, Django REST Framework, PostgreSQL select_for_update Row Locks, ACID Transactions',
      'Frontend & Deploy: React, Vite, Tailwind CSS, Dynamic UPI QR, Thermal Receipt Printing, Vercel, Render, Docker',
    ],
  },
};

export default function ResumeModal({ isOpen, onClose }) {
  const [activeDoc, setActiveDoc] = useState('resume'); // 'resume' | 'cv'
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' | 'text'
  const [roleFocus, setRoleFocus] = useState('balanced'); // 'balanced' | 'backend' | 'ai'
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getDocFileName = (type = activeDoc) =>
    type === 'resume' ? 'Suryakiran_PJ_Resume.pdf' : 'Suryakiran_PJ_CV.pdf';

  const getDocUrl = (type = activeDoc) => {
    const base = import.meta.env.BASE_URL || '/';
    const clean = base.endsWith('/') ? base : `${base}/`;
    return `${clean}${getDocFileName(type)}`;
  };

  const trackDownload = (type) => {
    fetch(`${API_BASE}/analytics/track/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event_type: type === 'resume' ? 'resume_download' : 'cv_download',
        metadata: roleFocus,
      }),
    }).catch(() => {});
  };

  const handleDownload = (type = activeDoc) => {
    trackDownload(type);
    try {
      confetti({ particleCount: 55, spread: 65, origin: { y: 0.7 } });
    } catch {
      // Safe fallback
    }

    const fileName = getDocFileName(type);
    const fileUrl = getDocUrl(type);

    try {
      const link = document.createElement('a');
      link.href = fileUrl;
      link.setAttribute('download', fileName);
      link.setAttribute('target', '_blank');
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        try {
          document.body.removeChild(link);
        } catch {
          // Removed
        }
      }, 300);
    } catch {
      window.open(fileUrl, '_blank');
    }
  };

  const handleOpenPdf = (type = activeDoc) => {
    window.open(getDocUrl(type), '_blank', 'noopener,noreferrer');
  };

  const preset = FOCUS_PRESETS[roleFocus] || FOCUS_PRESETS.balanced;

  const buildTailoredText = (isCv) => {
    const headerTitle = isCv ? 'CURRICULUM VITAE (CV)\n' : '';
    return `================================================================================
${headerTitle}SURYAKIRAN P J (${preset.label})
AI-Integrated Full Stack & Forward Deployed Engineer (Python / Django)
Ernakulam, Kerala, India | suryakiranpjineesh@gmail.com | +91 8129867662
LinkedIn: https://www.linkedin.com/in/surya-kiran-967659351
GitHub: https://github.com/skiran-ai | Portfolio: https://skiran.vercel.app
================================================================================

PROFESSIONAL SUMMARY (${preset.label.toUpperCase()})
${preset.summary}

--------------------------------------------------------------------------------
TECHNICAL SKILLS
--------------------------------------------------------------------------------
${preset.skillsOrder.join('\n')}

--------------------------------------------------------------------------------
PROJECTS
--------------------------------------------------------------------------------
BatchWise — Multi-Tenant Pharmacy ERP and FEFO POS Platform | Python, Django, DRF, PostgreSQL, React, Tailwind CSS, Docker
Source code: https://github.com/skiran-ai/batchwise | Live demo: https://batchwise-three.vercel.app
• Designed a multi-tenant pharmacy platform enforcing First-Expiry-First-Out dispensing, 90-day clearance discounts and supplier return debit-note workflows to reduce expired-stock losses.
• Implemented PostgreSQL row-level locking (select_for_update) inside atomic transactions to prevent race conditions during simultaneous checkouts; expired batches are blocked at the database layer.
• Built an LLM vision pipeline (Cloud Vision, Ollama, fallback) converting distributor invoice scans into structured drafts and flagging supplier rate hikes of 10% or more and MRP margin violations before pharmacist approval.
• Developed a React checkout terminal with barcode input, same-salt generic recommendations for out-of-stock items, dynamic UPI QR payments and thermal receipt printing.
• Containerised the app as a 3-tier Docker Compose stack (PostgreSQL, Django with Gunicorn, Nginx with React) with per-pharmacy tenant isolation and DRF Token Authentication.

--------------------------------------------------------------------------------
EDUCATION
--------------------------------------------------------------------------------
Python Django Full Stack Development (6-Month Intensive)
Avodha, Vyttila, Ernakulam (In progress) — Python, Django, DRF, PostgreSQL, REST API design, Token Authentication, deployment

Bachelor of Science (B.Sc), Computer Science
KMM College of Arts and Science, Thrikkakara, Ernakulam (Mahatma Gandhi University), 2023 – 2026 — Data Structures and Algorithms, OOP, Database Systems, Software Engineering, Computer Networks
${isCv ? '\nHigher Secondary Education (HSS), Computer Science — Sahodaran Memorial HSS, Cherai\nSecondary School Leaving Certificate (SSLC) — Rama Varma Union High School, Cherai\n' : ''}
--------------------------------------------------------------------------------
CERTIFICATIONS AND CONFERENCES
--------------------------------------------------------------------------------
• Certificate of Appreciation, International Conference on Intelligent System and Machine Learning (ICISML 2026), St. Paul's College, Kalamassery, 18-19 February 2026. Topic: V2X Connected Vehicles.
• Certificate of Participation, International Conference on Empowering Sustainable Futures, Rajagiri Viswajyothi College of Arts and Applied Sciences, Vengoor, Perumbavoor, 11 March 2026. Topic: AI-Powered Space Energy, Drone Logistics and Satellite Intelligence for a Sustainable and Resilient India.
================================================================================`;
  };

  const activeText = buildTailoredText(activeDoc === 'cv');

  const handleCopyText = () => {
    navigator.clipboard?.writeText(activeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (viewMode === 'pdf') {
      handleOpenPdf(activeDoc);
    } else {
      window.print();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel printable-modal"
        style={{
          width: '100%',
          maxWidth: '940px',
          maxHeight: '94dvh',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(16, 10, 52, 0.96)',
          borderRadius: 'clamp(16px, 3vw, 22px)',
          overflow: 'hidden',
          border: '1px solid rgba(196, 178, 255, 0.32)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: 'clamp(14px, 2.5vw, 18px) clamp(16px, 3.5vw, 24px)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(111, 120, 255, 0.16)', border: '1px solid rgba(160, 165, 255, 0.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--peri-2)' }}>
              <FileText size={21} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.16rem', fontWeight: '800', color: '#fff', margin: 0 }}>
                Role-Tailored ATS Resume &amp; CV
              </h2>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                Switch between Balanced, Backend Django, or AI Focus — or download the official PDF.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', borderRadius: '8px', color: 'var(--text-secondary)', cursor: 'pointer', padding: '8px' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Toolbar */}
        <div
          style={{
            padding: '10px clamp(14px, 3vw, 22px)',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'rgba(13, 8, 48, 0.85)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            {/* Doc Select */}
            <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.04)', padding: '3px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              {[
                { key: 'resume', label: 'ATS Resume' },
                { key: 'cv', label: 'Full CV' },
              ].map((d) => (
                <button
                  key={d.key}
                  onClick={() => setActiveDoc(d.key)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '7px',
                    background: activeDoc === d.key ? 'var(--peri)' : 'transparent',
                    color: activeDoc === d.key ? '#ffffff' : 'var(--ink-2)',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.04)', padding: '3px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <button
                onClick={() => setViewMode('pdf')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 11px',
                  borderRadius: '7px',
                  background: viewMode === 'pdf' ? 'rgba(111, 120, 255, 0.22)' : 'transparent',
                  color: viewMode === 'pdf' ? '#ffffff' : 'var(--text-secondary)',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                <Eye size={13} /> PDF
              </button>
              <button
                onClick={() => setViewMode('text')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 11px',
                  borderRadius: '7px',
                  background: viewMode === 'text' ? 'rgba(111, 120, 255, 0.22)' : 'transparent',
                  color: viewMode === 'text' ? '#ffffff' : 'var(--text-secondary)',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                <Code size={13} /> Role-Tailored ATS Text
              </button>
            </div>

            {/* Role Focus Toggle */}
            <div style={{ display: 'inline-flex', background: 'rgba(168, 85, 247, 0.08)', padding: '3px', borderRadius: '10px', border: '1px solid rgba(168, 85, 247, 0.25)' }}>
              {[
                { key: 'balanced', label: 'Balanced' },
                { key: 'backend', label: 'Backend / Django' },
                { key: 'ai', label: 'AI Focus' },
              ].map((rf) => (
                <button
                  key={rf.key}
                  onClick={() => {
                    setRoleFocus(rf.key);
                    setViewMode('text');
                  }}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '7px',
                    background: roleFocus === rf.key ? 'rgba(168, 85, 247, 0.35)' : 'transparent',
                    color: roleFocus === rf.key ? '#fff' : '#cbd5e1',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  {rf.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <button onClick={handleCopyText} className="btn-secondary" style={{ padding: '7px 11px', fontSize: '0.78rem' }}>
              {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy ATS'}</span>
            </button>
            <button onClick={handlePrint} className="btn-secondary" style={{ padding: '7px 11px', fontSize: '0.78rem' }}>
              <Printer size={14} /> Print
            </button>
            <button onClick={() => handleDownload(activeDoc)} className="btn-primary" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
              <Download size={14} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: viewMode === 'pdf' ? '12px' : 'clamp(12px, 3vw, 22px)', background: '#0b0626', display: 'flex', flexDirection: 'column' }}>
          {viewMode === 'pdf' ? (
            <div style={{ width: '100%', flex: 1, minHeight: 'min(58dvh, 520px)', display: 'flex', flexDirection: 'column', background: '#120a3c', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(196, 178, 255, 0.16)' }}>
              <div style={{ padding: '8px 14px', background: 'rgba(111, 120, 255, 0.12)', borderBottom: '1px solid rgba(196, 178, 255, 0.16)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={13} color="var(--cyan)" />
                  Viewing <strong>{getDocFileName(activeDoc)}</strong> (Switch to &quot;Role-Tailored ATS Text&quot; for Backend vs AI focus)
                </span>
                <button onClick={() => handleOpenPdf(activeDoc)} style={{ background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <ExternalLink size={12} /> Open Tab
                </button>
              </div>
              <iframe
                key={activeDoc}
                src={`${getDocUrl(activeDoc)}?v=20261202#toolbar=1&navpanes=0&view=FitH`}
                title={activeDoc === 'resume' ? 'ATS Resume' : 'Curriculum Vitae'}
                style={{ width: '100%', height: '100%', minHeight: 'min(60dvh, 560px)', border: 'none', background: '#ffffff' }}
              />
            </div>
          ) : (
            <pre
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 'clamp(0.72rem, 1.7vw, 0.84rem)',
                color: '#e2e8f0',
                lineHeight: '1.65',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                background: 'rgba(0, 0, 0, 0.45)',
                padding: 'clamp(14px, 3vw, 22px)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                margin: 0,
              }}
            >
              {activeText}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
