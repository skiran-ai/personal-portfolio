"""
Generates high-precision, professional ATS Resume and Curriculum Vitae (CV) PDFs
for Suryakiran P J, featuring BatchWise as the flagship production project.
Outputs are mirrored to frontend/public/ and backend/portfolio_api/documents/.
"""

import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
import pypdf

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DIR = os.path.join(BASE_DIR, 'portfolio_api', 'documents')
PUBLIC_DIR = os.path.join(BASE_DIR, '..', 'frontend', 'public')
DIST_DIR = os.path.join(BASE_DIR, '..', 'frontend', 'dist')
os.makedirs(DOCS_DIR, exist_ok=True)
os.makedirs(PUBLIC_DIR, exist_ok=True)


def build_resume_pdf(out_path: str):
    doc = SimpleDocTemplate(
        out_path,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=28,
        bottomMargin=28,
    )

    styles = getSampleStyleSheet()

    # Custom styles
    name_style = ParagraphStyle(
        'NameStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=21,
        textColor=colors.HexColor('#0f172a'),
        alignment=1, # Center
    )
    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#0369a1'),
        alignment=1, # Center
    )
    contact_style = ParagraphStyle(
        'ContactStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#334155'),
        alignment=1, # Center
    )
    sec_heading = ParagraphStyle(
        'SecHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=0,
        spaceAfter=0,
    )
    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=10.5,
        textColor=colors.HexColor('#1e293b'),
    )
    bullet_style = ParagraphStyle(
        'BulletStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.6,
        leading=10.2,
        textColor=colors.HexColor('#1e293b'),
        leftIndent=10,
    )
    bold_sub = ParagraphStyle(
        'BoldSub',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.2,
        leading=11,
        textColor=colors.HexColor('#0f172a'),
    )

    elements = []

    # Header
    elements.append(Paragraph("SURYAKIRAN P J", name_style))
    elements.append(Spacer(1, 2))
    elements.append(Paragraph("AI-Integrated Full Stack &amp; Forward Deployed Engineer (Python / Django)", title_style))
    elements.append(Spacer(1, 2))
    elements.append(Paragraph(
        "Ernakulam, Kerala, India &bull; suryakiranpjineesh@gmail.com &bull; +91 8129867662<br/>"
        "LinkedIn: <u>linkedin.com/in/surya-kiran-967659351</u> &bull; GitHub: <u>github.com/skiran-ai</u> &bull; Portfolio: <u>skiran.vercel.app</u>",
        contact_style
    ))
    elements.append(Spacer(1, 6))
    elements.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#cbd5e1'), spaceBefore=0, spaceAfter=4))

    # Professional Summary
    elements.append(Paragraph("PROFESSIONAL SUMMARY", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))
    elements.append(Paragraph(
        "AI-Integrated Full Stack and Forward Deployed Engineer with core expertise in Python 3.12, Django 6 REST Framework, PostgreSQL 18, and React 19. Specialized in high-concurrency transactional architectures, PostgreSQL database-level row locking (select_for_update), First-Expiry-First-Out (FEFO) dispensing systems, and hybrid multimodal AI anomaly audit pipelines with pharmacist-verified approval gates. Demonstrated through production pharmacy ERP platform BatchWise.",
        body_style
    ))
    elements.append(Spacer(1, 5))

    # Technical Skills
    elements.append(Paragraph("TECHNICAL SKILLS", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))
    skills_text = (
        "<b>Languages:</b> Python 3.12, JavaScript (ES6+), SQL, HTML5, CSS3<br/>"
        "<b>Backend Engineering:</b> Django 6, Django REST Framework (DRF), PostgreSQL Row-Level Locking (select_for_update), DRF TokenAuth, ACID Transactions, Middleware<br/>"
        "<b>AI &amp; Ingestion:</b> Hybrid Multimodal Vision LLM Ingestion, Distributor Invoice OCR, Supplier Rate-Hike &amp; Margin Auditing, Google Gemini API (Structured JSON)<br/>"
        "<b>Frontend &amp; UI:</b> React 19, Vite, Tailwind CSS v4, Point-of-Sale Counter, Thermal Receipt Printing, Barcode Listeners, Three.js (basics)<br/>"
        "<b>Databases &amp; DevOps:</b> PostgreSQL 18, SQLite, 3-Tier Docker Compose, Nginx Reverse Proxy Gateway, Git &amp; GitHub, Linux Terminal, Postman"
    )
    elements.append(Paragraph(skills_text, body_style))
    elements.append(Spacer(1, 5))

    # Featured Production Project
    elements.append(Paragraph("FEATURED PRODUCTION PROJECT", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))

    elements.append(Paragraph(
        "<b>BatchWise — Precision Multi-Tenant Pharmacy ERP &amp; FEFO POS Platform</b> &nbsp;|&nbsp; <i>Python, Django 6, DRF, PostgreSQL 18, React 19, Tailwind v4, Docker</i>",
        bold_sub
    ))
    elements.append(Paragraph(
        "<i>Repository: <u>https://github.com/skiran-ai/batchwise</u> &nbsp;&bull;&nbsp; Interactive Portfolio Sandbox: <u>https://skiran.vercel.app</u></i>",
        contact_style
    ))
    elements.append(Spacer(1, 2))

    bullets = [
        "<b>Problem &amp; Waste Mitigation:</b> Engineered multi-tenant pharmacy SaaS platform solving ₹1.5L–₹3L+/year in expired drug waste; enforces First-Expiry-First-Out (FEFO) dispensing and 90-day clearance discount / supplier return debit note workflows before distributor return windows close.",
        "<b>PostgreSQL Concurrency &amp; Zero-Expired Dispensing:</b> Implemented row-level locking (<code>select_for_update</code>) inside atomic transactions to eliminate cashier race conditions during simultaneous checkouts; hard-blocks expired batches at the database layer (0 units dispensed).",
        "<b>AI Bill Ingestion &amp; Anomaly Audits:</b> Developed hybrid LLM vision pipeline (Cloud Vision / Ollama / Fallback) extracting distributor invoice scans into structured drafts; automatically audits supplier rate hikes (>=10%) and MRP margin violations before human pharmacist commit.",
        "<b>High-Speed POS &amp; Direct Settlements:</b> Built reactive React 19 checkout terminal with barcode listeners, out-of-stock same-salt generic recommendations, dynamic merchant UPI QR generation (0% MDR, straight into store bank account), and thermal receipt printing.",
        "<b>Production Containerization &amp; Tenancy:</b> Packaged into a reproducible 3-tier Docker Compose architecture (PostgreSQL, Django/Gunicorn, Nginx/React) with strict tenant isolation (PharmacyProfile) and DRF TokenAuthentication.",
    ]
    for b in bullets:
        elements.append(Paragraph(f"&bull; {b}", bullet_style))
        elements.append(Spacer(1, 1.5))

    elements.append(Spacer(1, 4))

    # Education & Credentials
    elements.append(Paragraph("EDUCATION &amp; PROFESSIONAL IMMERSION", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))

    edu_items = [
        ("Python Django Full Stack Development (6-Month Intensive)", "Avodha, Vyttila, Ernakulam", "Month 5 of 6 Completed", "Python 3, Django, DRF, PostgreSQL, RESTful API Design, Token Authentication, Full-Stack Deployment"),
        ("Bachelor of Science (B.Sc), Computer Science", "KMM College, Thrikkakara, Ernakulam", "Coursework Completed (2023 – 2026)", "Data Structures &amp; Algorithms, Object-Oriented Programming, Database Systems, Software Engineering, Networks"),
        ("Higher Secondary Education (HSS) — Computer Science", "Sahodaran Memorial HSS, Cherai", "Completed", "Computer Applications, Mathematics &amp; Analytical Problem Solving"),
        ("Secondary School Leaving Certificate (SSLC)", "Rama Varma Union High School, Cherai", "Completed", "Foundation in Mathematics, Physical Sciences &amp; English"),
    ]
    for title, inst, period, details in edu_items:
        elements.append(Paragraph(f"<b>{title}</b> &mdash; {inst} <i>({period})</i>", bold_sub))
        elements.append(Paragraph(f"Focus: {details}", bullet_style))
        elements.append(Spacer(1, 1.5))

    doc.build(elements)


def build_cv_pdf(out_path: str):
    doc = SimpleDocTemplate(
        out_path,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=26,
        bottomMargin=26,
    )

    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        'CVNameStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=21,
        textColor=colors.HexColor('#0f172a'),
        alignment=1,
    )
    title_style = ParagraphStyle(
        'CVTitleStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#0369a1'),
        alignment=1,
    )
    contact_style = ParagraphStyle(
        'CVContactStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=11,
        textColor=colors.HexColor('#334155'),
        alignment=1,
    )
    sec_heading = ParagraphStyle(
        'CVSecHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.2,
        leading=12,
        textColor=colors.HexColor('#0f172a'),
    )
    body_style = ParagraphStyle(
        'CVBodyStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.6,
        leading=10.2,
        textColor=colors.HexColor('#1e293b'),
    )
    bullet_style = ParagraphStyle(
        'CVBulletStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.4,
        leading=9.8,
        textColor=colors.HexColor('#1e293b'),
        leftIndent=8,
    )
    bold_sub = ParagraphStyle(
        'CVBoldSub',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor('#0f172a'),
    )

    elements = []

    # Header
    elements.append(Paragraph("CURRICULUM VITAE (CV) &mdash; SURYAKIRAN P J", name_style))
    elements.append(Spacer(1, 2))
    elements.append(Paragraph("AI-Integrated Full Stack &amp; Forward Deployed Engineer (Python / Django)", title_style))
    elements.append(Spacer(1, 2))
    elements.append(Paragraph(
        "Ernakulam, Kerala, India &bull; suryakiranpjineesh@gmail.com &bull; +91 8129867662<br/>"
        "LinkedIn: <u>linkedin.com/in/surya-kiran-967659351</u> &bull; GitHub: <u>github.com/skiran-ai</u> &bull; Portfolio: <u>skiran.vercel.app</u>",
        contact_style
    ))
    elements.append(Spacer(1, 5))
    elements.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#cbd5e1'), spaceBefore=0, spaceAfter=4))

    # Executive Profile
    elements.append(Paragraph("EXECUTIVE PROFILE &amp; CORE VALUE PROPOSITION", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))
    elements.append(Paragraph(
        "Forward Deployed Engineer and Full Stack Python developer combining rigorous academic computer science foundations with production system development. Proven expertise in building atomic relational backends with Django REST Framework and PostgreSQL, engineering concurrency-safe transactional workflows (select_for_update), deploying First-Expiry-First-Out (FEFO) inventory algorithms, and designing hybrid LLM pipelines that enforce strict human pharmacist validation before database commits.",
        body_style
    ))
    elements.append(Spacer(1, 4))

    # Technical Competencies Matrix
    elements.append(Paragraph("TECHNICAL COMPETENCIES &amp; TOOLING", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))
    competencies = (
        "&bull; <b>Languages:</b> Python 3.12, JavaScript (ES6+), SQL, HTML5, CSS3<br/>"
        "&bull; <b>Backend &amp; Database Architecture:</b> Django 6, Django REST Framework, PostgreSQL 18, SQLite, select_for_update Row Locks, Normalization, ACID Guarantees, Indexing<br/>"
        "&bull; <b>AI &amp; Agentic Systems:</b> Multimodal Hybrid Vision LLM Ingestion, Distributor Invoice OCR, Price-Hike &amp; Margin Anomaly Audits, Google Gemini Structured JSON<br/>"
        "&bull; <b>Frontend Engineering:</b> React 19, Vite, Tailwind CSS v4, POS Billing Counter, Thermal Receipt Printing, Barcode Listeners, Three.js 3D Hero<br/>"
        "&bull; <b>Security &amp; DevOps:</b> Multi-Tenant Workspace Scoping, DRF TokenAuthentication, 3-Tier Docker Compose, Nginx Reverse Proxy, Git/GitHub, Linux CLI"
    )
    elements.append(Paragraph(competencies, body_style))
    elements.append(Spacer(1, 4))

    # Flagship Production Project
    elements.append(Paragraph("FLAGSHIP PRODUCTION CASE STUDY", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))

    elements.append(Paragraph(
        "<b>BatchWise &mdash; Precision Multi-Tenant Pharmacy ERP &amp; FEFO POS Engine</b>",
        bold_sub
    ))
    elements.append(Paragraph(
        "<i>Source Code: <u>https://github.com/skiran-ai/batchwise</u> &nbsp;&bull;&nbsp; Architecture &amp; Executable Sandbox: <u>https://skiran.vercel.app</u></i>",
        contact_style
    ))
    elements.append(Spacer(1, 2))

    cv_bullets = [
        "<b>Architecture &amp; Scope:</b> Multi-tenant pharmacy ERP and counter POS built with Django 6, DRF, PostgreSQL 18, React 19, and Tailwind v4 under a 3-container Docker architecture behind an Nginx reverse proxy.",
        "<b>Zero Expired Dispensing (FEFO):</b> Implemented First-Expiry-First-Out batch sorting and hard-blocking at the PostgreSQL database layer, preventing expired medication delivery and regulatory liability.",
        "<b>Dead Stock Prevention (₹1.5L–₹3L/year):</b> Real-time 90-day near-expiry monitoring board generating 1-click 20% clearance discounts and Supplier Return Debit Notes (DN-YYYYMMDD-...) before distributor return windows expire.",
        "<b>Concurrency Protection:</b> Engineered atomic POS checkout with PostgreSQL row locks (<code>select_for_update</code>) inside <code>@transaction.atomic</code>, eliminating race conditions during peak counter traffic.",
        "<b>AI Distributor Bill Ingestion:</b> Hybrid multimodal vision pipeline (Cloud Vision / Ollama / Fallback) extracting distributor invoices into structured drafts, auditing rate hikes (>=10%) and MRP margin violations.",
        "<b>Direct Merchant Settlements:</b> Dynamic store UPI QR generation settling payments straight into the pharmacy owner's bank account (0% UPI MDR) alongside cash change calculations and thermal tax receipt slips.",
    ]
    for b in cv_bullets:
        elements.append(Paragraph(f"&bull; {b}", bullet_style))
        elements.append(Spacer(1, 1.2))

    elements.append(Spacer(1, 4))

    # Education & Academic Background
    elements.append(Paragraph("ACADEMIC FOUNDATION &amp; PROFESSIONAL IMMERSION", sec_heading))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=2, spaceAfter=3))

    cv_edu = [
        ("Python Django Full Stack Development (6-Month Professional Program)", "Avodha, Vyttila, Ernakulam", "Month 5 of 6 Completed", "Comprehensive immersion covering Python 3, Django, DRF, Relational Modeling, Security, and Production Deployment."),
        ("Bachelor of Science (B.Sc), Computer Science", "KMM College, Thrikkakara, Ernakulam", "Coursework Completed (2023 – 2026)", "Core curriculum: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Software Engineering, Operating Systems, Networks."),
        ("Higher Secondary Education (HSS) — Science &amp; Computer Applications", "Sahodaran Memorial HSS, Cherai", "Completed", "Computer Science, Analytical Mathematics, Physics, Chemistry."),
        ("Secondary School Leaving Certificate (SSLC)", "Rama Varma Union High School, Cherai", "Completed", "State board secondary school certification with high distinction."),
    ]
    for title, inst, period, details in cv_edu:
        elements.append(Paragraph(f"<b>{title}</b> &mdash; {inst} <i>({period})</i>", bold_sub))
        elements.append(Paragraph(details, bullet_style))
        elements.append(Spacer(1, 1.2))

    doc.build(elements)


if __name__ == '__main__':
    resume_docs = os.path.join(DOCS_DIR, 'Suryakiran_PJ_Resume.pdf')
    cv_docs = os.path.join(DOCS_DIR, 'Suryakiran_PJ_CV.pdf')

    build_resume_pdf(resume_docs)
    build_cv_pdf(cv_docs)

    # Check page count
    r_pages = len(pypdf.PdfReader(resume_docs).pages)
    c_pages = len(pypdf.PdfReader(cv_docs).pages)
    print(f"Generated Resume: {resume_docs} ({r_pages} page(s))")
    print(f"Generated CV: {cv_docs} ({c_pages} page(s))")

    # Mirror to public and dist
    import shutil
    for target_dir in [PUBLIC_DIR, DIST_DIR]:
        if os.path.exists(target_dir):
            shutil.copyfile(resume_docs, os.path.join(target_dir, 'Suryakiran_PJ_Resume.pdf'))
            shutil.copyfile(resume_docs, os.path.join(target_dir, 'resume.pdf'))
            shutil.copyfile(cv_docs, os.path.join(target_dir, 'Suryakiran_PJ_CV.pdf'))
            shutil.copyfile(cv_docs, os.path.join(target_dir, 'cv.pdf'))
            print(f"Mirrored PDFs to {target_dir}")
