"""Single source of truth for Suryakiran P J's verified engineering profile and defaults."""

PROFILE_INFO = {
    "name": "Suryakiran P J",
    "role": "AI-Integrated Full Stack & Forward Deployed Engineer (Python / Django)",
    "location": "Ernakulam, Kerala, India",
    "availability": "Immediate • Open to Remote & Relocation (Kochi / Bengaluru / Hybrid)",
    "email": "suryakiranpjineesh@gmail.com",
    "phone": "+91 8129867662",
    "portfolio": "https://skiran.vercel.app",
    "socials": {
        "github": "https://github.com/skiran-ai",
        "linkedin": "https://www.linkedin.com/in/surya-kiran-967659351",
        "email": "mailto:suryakiranpjineesh@gmail.com",
    },
    "engineering_pillars": [
        {
            "id": "backend",
            "title": "Reliable Django & API Engineering",
            "summary": "Designing normalized schemas, atomic financial/workflow endpoints, explicit error contracts, and Token/Session security in Python & DRF.",
        },
        {
            "id": "ai",
            "title": "Grounded Agentic AI Integration",
            "summary": "Using structured JSON schemas, tool-calling, and deterministic validation layers so LLMs execute real workflows instead of fragile prompt guesses.",
        },
        {
            "id": "fde",
            "title": "Forward-Deployed Speed & Ownership",
            "summary": "Translating ambiguous business pain points into testable React + Django prototypes with interactive sandboxes and observable telemetry.",
        },
    ],
    "education": [
        {
            "degree": "Python Django Full Stack Development (6-Month Intensive)",
            "institution": "Avodha",
            "location": "Vyttila, Ernakulam, Kerala",
            "period": "Month 5 of 6 Completed",
            "tier": "primary",
            "highlight": "Python 3, Django, Django REST Framework (DRF), PostgreSQL/SQLite, Auth & API Security, Full-Stack Deployment.",
        },
        {
            "degree": "Bachelor of Science (B.Sc), Computer Science",
            "institution": "KMM College of Arts and Science (Mahatma Gandhi University)",
            "location": "Thrikkakara, Ernakulam, Kerala",
            "period": "Coursework Completed (2023 – 2026)",
            "tier": "primary",
            "highlight": "Data Structures & Algorithms, OOP, DBMS, Software Engineering, Operating Systems, Computer Networks.",
        },
        {
            "degree": "Higher Secondary (HSS) — Computer Science",
            "institution": "Sahodaran Memorial HSS",
            "location": "Cherai, Ernakulam, Kerala",
            "period": "Completed",
            "tier": "secondary",
            "highlight": "Computer Applications, Mathematics & Analytical Reasoning.",
        },
        {
            "degree": "SSLC",
            "institution": "Rama Varma Union High School",
            "location": "Cherai, Ernakulam, Kerala",
            "period": "Completed",
            "tier": "secondary",
            "highlight": "Secondary schooling with focus on Science & Mathematics.",
        },
    ],
    "certifications": [
        {
            "title": "Certificate of Appreciation — ICISML 2026",
            "event": "International Conference on Intelligent System and Machine Learning",
            "institution": "St. Paul's College, Kalamassery",
            "date": "18–19 February 2026",
            "topic": "V2X Connected Vehicles",
        },
        {
            "title": "Certificate of Participation — International Conference on Empowering Sustainable Futures",
            "event": "International Conference on Empowering Sustainable Futures",
            "institution": "Rajagiri Viswajyothi College of Arts and Applied Sciences, Vengoor, Perumbavoor",
            "date": "11 March 2026",
            "topic": "AI-Powered Space Energy, Drone Logistics and Satellite Intelligence for a Sustainable and Resilient India",
        },
    ],
    # Evidence-based skills (no fake percentage bars)
    "skill_matrix": [
        {
            "category": "Python & Django Backend",
            "skills": [
                {"name": "Python 3.x", "tier": "Core", "evidence": ["BatchWise"], "note": "Deterministic FEFO allocation, supplier rate-hike audit engines, atomic checkout"},
                {"name": "Django & DRF", "tier": "Core", "evidence": ["BatchWise", "Portfolio API"], "note": "REST APIs, select_for_update row locks, multi-tenant isolation, token auth"},
                {"name": "PostgreSQL & SQLite", "tier": "Core", "evidence": ["BatchWise", "Portfolio API"], "note": "Normalized schemas, ACID transaction safety, foreign key indexes"},
                {"name": "API Security & Auth", "tier": "Applied", "evidence": ["BatchWise", "Portfolio API"], "note": "Role-gated endpoints, Bearer tokens, CORS scoping, input sanitation"},
            ],
        },
        {
            "category": "Agentic AI & LLM Systems",
            "skills": [
                {"name": "Gemini API & Structured Output", "tier": "Core", "evidence": ["Jarvis Agent", "BatchWise AI"], "note": "Pydantic schema-enforced LLM responses, structured OCR drafts"},
                {"name": "Tool-Calling & Action Agents", "tier": "Applied", "evidence": ["Jarvis Agent", "BatchWise AI"], "note": "Intent-to-UI triggers & supplier invoice anomaly audits"},
                {"name": "Prompt & Context Grounding", "tier": "Applied", "evidence": ["Jarvis Agent", "BatchWise AI"], "note": "Zero-hallucination retrieval over verified database records"},
                {"name": "Hybrid LLM Workflows", "tier": "Applied", "evidence": ["BatchWise AI"], "note": "Vision OCR -> Rate-Hike & Margin Audits -> Pharmacist commit gate"},
            ],
        },
        {
            "category": "Frontend & Interactive UI",
            "skills": [
                {"name": "React 19 & Hooks", "tier": "Core", "evidence": ["Portfolio UI", "BatchWise POS"], "note": "Modular state architecture, thermal receipt printing, POS counter"},
                {"name": "JavaScript (ES6+) & Vite", "tier": "Core", "evidence": ["Portfolio UI", "BatchWise"], "note": "Fast bundling, barcode keyboard listeners, responsive telemetry"},
                {"name": "Tailwind CSS & Glass UI", "tier": "Applied", "evidence": ["Portfolio UI", "BatchWise"], "note": "Accessible layouts, emerald pharmacy theme, dark obsidian"},
                {"name": "Three.js / WebGL", "tier": "Applied", "evidence": ["Portfolio UI", "BatchWise 3D Hero"], "note": "Lightweight 3D interactive hero with graceful fallbacks"},
            ],
        },
        {
            "category": "DevOps & Engineering Craft",
            "skills": [
                {"name": "Git & GitHub", "tier": "Core", "evidence": ["BatchWise", "Portfolio API"], "note": "Clean semantic commits, repository architecture, branching"},
                {"name": "REST Testing & Debugging", "tier": "Applied", "evidence": ["BatchWise", "Portfolio API"], "note": "Django TestCase, atomic rollback checks, API contracts"},
                {"name": "Docker & Compose", "tier": "Applied", "evidence": ["BatchWise (3-tier)"], "note": "Reproducible multi-service deployment (db, backend, frontend)"},
                {"name": "Linux CLI & Deployment", "tier": "Applied", "evidence": ["BatchWise (Render/Vercel)", "Portfolio API"], "note": "Nginx reverse proxy, WhiteNoise, env config"},
            ],
        },
    ],
}

PROJECT_METADATA_DEFAULTS = {
    "batchwise": {
        "tagline": "Precision Multi-Tenant Pharmacy ERP & FEFO POS Engine",
        "problem_statement": "Retail pharmacies leak ₹1.5L–₹3L+ annually in expired medicine write-offs and face severe regulatory liabilities from expired dispensing or distributor invoice price-hike errors.",
        "architecture_summary": "React 19 + Tailwind POS -> Nginx Reverse Proxy -> Django 6 + DRF (select_for_update row locks) -> PostgreSQL 18 ACID Ledger + Multi-Tenant Isolation + Hybrid Vision LLM Ingestion",
        "engineering_tradeoffs": "Enforced strict First-Expiry-First-Out (FEFO) dispensing and database-level row locks (select_for_update) inside atomic transactions to eliminate expired drug dispensing and cashier race conditions, while decoupling AI invoice OCR behind a human-in-the-loop pharmacist commit gate to eliminate catalog contamination.",
        "api_contract_sample": "POST /api/sales/orders/checkout/ -> { items: [{ product_id, quantity }] } => locks batches, verifies non-expired, commits FEFO depletion, generates dynamic store UPI QR",
        "sandbox_slug": "batchwise",
    },
    "finsight": {
        "tagline": "Cash-Flow Leak Detector & 90-Day Liquidity Forecaster",
        "problem_statement": "Individuals struggle to spot recurring subscription creep and end-of-month balance shortfalls across uncategorized bank statements.",
        "architecture_summary": "React Client -> Django REST API -> Deterministic Leak & Burn-Rate Engine + Gemini/LangChain Classifier -> PostgreSQL Ledger",
        "engineering_tradeoffs": "Kept cash-flow math & burn-rate projections deterministic in Python while confining LLM usage to fuzzy merchant categorization — eliminating arithmetic hallucinations.",
        "api_contract_sample": "POST /api/sandbox/finsight/ -> { monthly_income, transactions[] } => { net_cashflow, leaks[], forecast_3m[] }",
        "sandbox_slug": "finsight",
    },
    "paymatch": {
        "tagline": "ACID-Safe Payment Reconciliation & Fee Anomaly Engine",
        "problem_statement": "Multi-gateway merchant streams suffer from settlement delays, silent gateway fee mismatches, and missing internal ledger entries.",
        "architecture_summary": "Gateway CSV/Webhook -> Django Reconciliation Pipeline (Exact ID -> Fee-Delta -> Fuzzy Reference) -> Audit Discrepancy Report",
        "engineering_tradeoffs": "Used multi-pass matching (exact ID first, then tolerance-bounded fuzzy reference via SequenceMatcher) inside atomic transactions to avoid false-positive matches on duplicate amounts.",
        "api_contract_sample": "POST /api/sandbox/paymatch/ -> { gateway_records[], ledger_records[] } => { matched, fee_anomalies, missing_in_ledger[] }",
        "sandbox_slug": "paymatch",
    },
    "finsim": {
        "tagline": "Macroeconomic Shock & Personal Runway Stress Simulator",
        "problem_statement": "Static budgets break during inflation spikes, sudden medical costs, or temporary income drops because they lack time-series shock modeling.",
        "architecture_summary": "Scenario Sliders (React) -> Django Deterministic Runway Engine -> Month-by-Month Shock Trajectory & Contingency Plan",
        "engineering_tradeoffs": "Modeled compounding monthly inflation and shock events as pure stateless computations so simulation runs stay under 15ms without hitting DB locks.",
        "api_contract_sample": "POST /api/sandbox/finsim/ -> { savings, income, expenses, inflation_pct, income_drop_pct, emergency_shock } => { runway_months, trajectory[] }",
        "sandbox_slug": "finsim",
    },
}


def infer_sandbox_slug(title: str) -> str:
    lower = (title or "").lower()
    if "batch" in lower:
        return "batchwise"
    if "finsight" in lower:
        return "finsight"
    if "paymatch" in lower:
        return "paymatch"
    if "finsim" in lower:
        return "finsim"
    return ""
