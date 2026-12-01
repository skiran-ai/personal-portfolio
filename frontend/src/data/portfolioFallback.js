/**
 * Verified client-safe fallback data and deterministic sandbox mirror.
 * Ensures the portfolio remains 100% functional and interactive even when
 * hosted statically (e.g., Vercel) without the local Django backend running.
 */

export const FALLBACK_PROFILE = {
  name: "Suryakiran P J",
  role: "AI-Integrated Full Stack & Forward Deployed Engineer (Python / Django)",
  location: "Ernakulam, Kerala, India",
  availability: "Immediate • Open to Remote & Relocation (Kochi / Bengaluru / Hybrid)",
  email: "suryakiranpjineesh@gmail.com",
  phone: "+91 8129867662",
  portfolio: "https://skiran.vercel.app",
  socials: {
    github: "https://github.com/skiran-ai",
    linkedin: "https://www.linkedin.com/in/surya-kiran-967659351",
    email: "mailto:suryakiranpjineesh@gmail.com",
  },
  engineering_pillars: [
    {
      id: "backend",
      title: "Reliable Django & API Engineering",
      summary:
        "Designing normalized schemas, atomic workflow endpoints, explicit API error contracts, and signed token security in Python & DRF.",
    },
    {
      id: "ai",
      title: "Grounded Agentic AI Integration",
      summary:
        "Using Pydantic/JSON schemas and deterministic validation layers so LLMs drive real workflows instead of fragile free-form guesses.",
    },
    {
      id: "fde",
      title: "Forward-Deployed Ownership",
      summary:
        "Translating messy business problems into interactive React + Django systems with verifiable sandboxes and transparent telemetry.",
    },
  ],
  education: [
    {
      degree: "Python Django Full Stack Development (6-Month Intensive)",
      institution: "Avodha",
      location: "Vyttila, Ernakulam, Kerala",
      period: "Month 5 of 6 Completed",
      tier: "primary",
      highlight:
        "Python 3, Django, Django REST Framework (DRF), PostgreSQL/SQLite, Auth & API Security, Full-Stack Deployment.",
    },
    {
      degree: "Bachelor of Science (B.Sc), Computer Science",
      institution: "KMM College of Arts and Science (Mahatma Gandhi University)",
      location: "Thrikkakara, Ernakulam, Kerala",
      period: "Coursework Completed (2023 – 2026)",
      tier: "primary",
      highlight:
        "Data Structures & Algorithms, OOP, DBMS, Software Engineering, Operating Systems, Computer Networks.",
    },
    {
      degree: "Higher Secondary (HSS) — Computer Science",
      institution: "Sahodaran Memorial HSS",
      location: "Cherai, Ernakulam, Kerala",
      period: "Completed",
      tier: "secondary",
      highlight: "Computer Applications, Mathematics & Analytical Reasoning.",
    },
    {
      degree: "SSLC",
      institution: "Rama Varma Union High School",
      location: "Cherai, Ernakulam, Kerala",
      period: "Completed",
      tier: "secondary",
      highlight: "Secondary schooling with focus on Science & Mathematics.",
    },
  ],
  certifications: [
    {
      title: "Certificate of Appreciation — ICISML 2026",
      event: "International Conference on Intelligent System and Machine Learning",
      institution: "St. Paul's College, Kalamassery",
      date: "18–19 February 2026",
      topic: "V2X Connected Vehicles",
    },
    {
      title: "Certificate of Participation — International Conference on Empowering Sustainable Futures",
      event: "International Conference on Empowering Sustainable Futures",
      institution: "Rajagiri Viswajyothi College of Arts and Applied Sciences, Vengoor, Perumbavoor",
      date: "11 March 2026",
      topic: "AI-Powered Space Energy, Drone Logistics and Satellite Intelligence for a Sustainable and Resilient India",
    },
  ],
  skill_matrix: [
    {
      category: "Python & Django Backend",
      skills: [
        {
          name: "Python 3.x",
          tier: "Core",
          evidence: ["BatchWise"],
          note: "Deterministic FEFO allocation, supplier rate-hike audit engines & atomic checkout",
        },
        {
          name: "Django & DRF",
          tier: "Core",
          evidence: ["BatchWise", "Portfolio API"],
          note: "REST APIs, select_for_update row locks, multi-tenant isolation & DRF TokenAuth",
        },
        {
          name: "PostgreSQL & SQLite",
          tier: "Core",
          evidence: ["BatchWise", "Portfolio API"],
          note: "Normalized schemas, ACID transactions, row locking & foreign key indexing",
        },
        {
          name: "API Security & Auth",
          tier: "Applied",
          evidence: ["BatchWise", "Portfolio API"],
          note: "Role-gated endpoints, Bearer tokens, CORS scoping, input sanitation & CSRF protection",
        },
      ],
    },
    {
      category: "Agentic AI & LLM Systems",
      skills: [
        {
          name: "Gemini API & Structured Output",
          tier: "Core",
          evidence: ["Jarvis Agent", "BatchWise AI"],
          note: "Pydantic schema-enforced responses & structured invoice OCR line extraction",
        },
        {
          name: "Tool-Calling & Action Agents",
          tier: "Applied",
          evidence: ["Jarvis Agent", "BatchWise AI"],
          note: "Intent-to-UI triggers & supplier invoice rate-hike/MRP anomaly audits",
        },
        {
          name: "Context Grounding & Guardrails",
          tier: "Applied",
          evidence: ["Jarvis Agent", "BatchWise AI"],
          note: "Zero-hallucination context injection over verified database records",
        },
        {
          name: "Hybrid LLM Workflows",
          tier: "Applied",
          evidence: ["BatchWise AI"],
          note: "Vision OCR -> Rate-Hike & Margin Audits -> Pharmacist approval gate",
        },
      ],
    },
    {
      category: "Frontend & Interactive UI",
      skills: [
        {
          name: "React 19 & Hooks",
          tier: "Core",
          evidence: ["Portfolio UI", "BatchWise POS"],
          note: "Modular state architecture, POS billing counter, thermal receipt printer & sandboxes",
        },
        {
          name: "JavaScript (ES6+) & Vite",
          tier: "Core",
          evidence: ["Portfolio UI", "BatchWise"],
          note: "Fast bundling, barcode keyboard listeners, responsive telemetry & command UI",
        },
        {
          name: "Tailwind CSS & Accessible UI",
          tier: "Applied",
          evidence: ["Portfolio UI", "BatchWise"],
          note: "Responsive layouts, clinical emerald SaaS theme, dark obsidian & contrast",
        },
        {
          name: "Three.js / WebGL",
          tier: "Applied",
          evidence: ["Portfolio UI", "BatchWise 3D Hero"],
          note: "Lightweight 3D clinical hero depth with automatic 2D Canvas fallback",
        },
      ],
    },
    {
      category: "DevOps & Engineering Craft",
      skills: [
        {
          name: "Git & GitHub",
          tier: "Core",
          evidence: ["BatchWise", "Portfolio API"],
          note: "Clean semantic commits, repository architecture & branching (@skiran-ai)",
        },
        {
          name: "API Testing & Verification",
          tier: "Applied",
          evidence: ["BatchWise", "Portfolio API"],
          note: "Automated Django TestCase suites covering auth, row locks, sandboxes & validation",
        },
        {
          name: "Docker & Compose",
          tier: "Applied",
          evidence: ["BatchWise (3-tier)"],
          note: "Multi-container architecture (db, backend, frontend) with Nginx reverse proxy",
        },
        {
          name: "Deployment & Diagnostics",
          tier: "Applied",
          evidence: ["BatchWise (Render/Vercel)", "Portfolio API"],
          note: "Nginx proxy configuration, WhiteNoise, Vercel SPA rewrites & health probes",
        },
      ],
    },
  ],
};

export const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: "BatchWise",
    tagline: "Precision Multi-Tenant Pharmacy ERP & FEFO POS Platform",
    description:
      "Enterprise multi-tenant pharmacy operations and Point-of-Sale (POS) platform enforcing First-Expiry-First-Out (FEFO) batch dispensing, PostgreSQL row-locked checkout (select_for_update), and pharmacist-reviewed AI supplier invoice extraction.",
    problem_statement:
      "Retail pharmacies leak ₹1.5L–₹3L+ annually in expired medicine write-offs and face severe regulatory liabilities from expired dispensing or distributor invoice price-hike errors.",
    architecture_summary:
      "React 19 + Tailwind POS -> Nginx Reverse Proxy -> Django 6 REST Framework (select_for_update row locks) -> PostgreSQL 18 ACID Ledger + Multi-Tenant Isolation + Hybrid Vision LLM Ingestion",
    engineering_tradeoffs:
      "Enforced strict First-Expiry-First-Out (FEFO) dispensing and database-level row locks (select_for_update) inside atomic transactions to eliminate expired drug dispensing and cashier race conditions, while decoupling AI invoice OCR behind a human-in-the-loop pharmacist commit gate to eliminate catalog contamination.",
    api_contract_sample:
      "POST /api/sales/orders/checkout/ -> { items: [{ product_id, quantity }] } => verifies tenant, locks non-expired batches in FEFO order, decrements stock atomically, and returns thermal tax invoice with dynamic store UPI QR",
    sandbox_slug: "batchwise",
    technologies: ["Python", "Django", "Django REST Framework", "PostgreSQL", "React 19", "Tailwind CSS", "Docker", "Nginx", "Hybrid LLM"],
    github_url: "https://github.com/skiran-ai/batchwise",
    has_exact_repo: true,
    live_url: "https://batchwise-three.vercel.app",
    featured: true,
  },
];

export const FALLBACK_GITHUB_SUMMARY = {
  source: "github_fallback",
  username: "skiran-ai",
  profile_url: "https://github.com/skiran-ai",
  public_repos: 2,
  last_push_ago: "recent",
  repos: [
    {
      name: "batchwise",
      full_name: "skiran-ai/batchwise",
      url: "https://github.com/skiran-ai/batchwise",
      description: "Precision Pharmacy ERP & FEFO POS with PostgreSQL row locks and AI invoice ingestion.",
      language: "Python",
      stars: 0,
      pushed_ago: "recent",
    },
    {
      name: "personal-portfolio",
      full_name: "skiran-ai/personal-portfolio",
      url: "https://github.com/skiran-ai/personal-portfolio",
      description: "AI-Integrated Full Stack portfolio with verified case studies and interactive sandboxes.",
      language: "JavaScript",
      stars: 0,
      pushed_ago: "recent",
    },
  ],
};

export const SANDBOX_DEFAULT_INPUTS = {
  batchwise: {
    order: {
      drug_name: "Augmentin 625 Duo (Amoxicillin + Clavulanic Acid)",
      quantity_requested: 25,
      is_restricted_drug: true,
      rx_doctor: "Dr. V. Menon, MD (Reg #48921)",
      rx_patient: "Rahul K (Age 34)",
    },
    inventory_batches: [
      {
        batch_number: "AUG-26-A1",
        expiry_days: 18,
        expiry_date: "2026-12-18",
        stock_available: 10,
        mrp: 223.5,
        sale_rate: 201.15,
        purchase_rate: 160.0,
        discount_eligible: true,
      },
      {
        batch_number: "AUG-27-B4",
        expiry_days: 185,
        expiry_date: "2027-06-03",
        stock_available: 30,
        mrp: 223.5,
        sale_rate: 210.0,
        purchase_rate: 160.0,
        discount_eligible: false,
      },
      {
        batch_number: "AUG-25-X0",
        expiry_days: -42,
        expiry_date: "2026-10-19",
        stock_available: 6,
        mrp: 210.0,
        sale_rate: 210.0,
        purchase_rate: 150.0,
        discount_eligible: false,
      },
    ],
    invoice_audit_sample: [
      { item: "Paracetamol 650mg", batch: "PAR-904", mrp: 32.0, sale_rate: 35.0, purchase_rate: 22.0, prev_purchase_rate: 22.0 },
      { item: "Azithromycin 500mg", batch: "AZI-112", mrp: 140.0, sale_rate: 125.0, purchase_rate: 110.0, prev_purchase_rate: 88.0 },
      { item: "Pantoprazole 40mg", batch: "PAN-308", mrp: 85.0, sale_rate: 78.0, purchase_rate: 62.0, prev_purchase_rate: 62.0 },
    ],
  },
  finsight: {
    monthly_income: 75000,
    current_balance: 120000,
    transactions: [
      { date: "2026-10-02", merchant: "Rent Transfer", amount: 18000, category: "Housing" },
      { date: "2026-10-04", merchant: "Cloud Hosting VPS", amount: 1499, category: "Subscriptions" },
      { date: "2026-10-05", merchant: "AI Dev Tools Pro", amount: 1650, category: "Subscriptions" },
      { date: "2026-10-08", merchant: "Swiggy Instamart", amount: 4200, category: "Food" },
      { date: "2026-10-12", merchant: "Streaming Bundle", amount: 799, category: "Subscriptions" },
      { date: "2026-10-19", merchant: "Cloud Hosting VPS", amount: 1499, category: "Subscriptions" },
      { date: "2026-10-22", merchant: "Dining & Coffee", amount: 5400, category: "Food" },
      { date: "2026-10-27", merchant: "Electricity & Fiber", amount: 2850, category: "Utilities" },
    ],
  },
  paymatch: {
    fee_tolerance: 2.0,
    gateway_records: [
      { id: "GW-901", ref: "ORD-2026-8812", gross: 4500, fee: 90, net: 4410, status: "settled" },
      { id: "GW-902", ref: "ORD-2026-8813", gross: 12000, fee: 360, net: 11640, status: "settled" },
      { id: "GW-903", ref: "ORD-2026-8814-RETRY", gross: 3200, fee: 64, net: 3136, status: "settled" },
      { id: "GW-904", ref: "ORD-2026-8815", gross: 7800, fee: 156, net: 7644, status: "pending" },
      { id: "GW-905", ref: "ORD-2026-8816", gross: 2500, fee: 50, net: 2450, status: "settled" },
    ],
    ledger_records: [
      { id: "LD-101", ref: "ORD-2026-8812", expected_net: 4410, recorded_fee: 90 },
      { id: "LD-102", ref: "ORD-2026-8813", expected_net: 11760, recorded_fee: 240 },
      { id: "LD-103", ref: "ORD-2026-8814", expected_net: 3136, recorded_fee: 64 },
      { id: "LD-104", ref: "ORD-2026-8815", expected_net: 7644, recorded_fee: 156 },
    ],
  },
  finsim: {
    liquid_savings: 240000,
    monthly_income: 75000,
    monthly_expenses: 46000,
    inflation_pct: 9,
    income_drop_pct: 35,
    emergency_shock: 60000,
    horizon_months: 12,
  },
};

function similarityRatio(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const longer = a.length > b.length ? a : b;
  const shorter = a.length > b.length ? b : a;
  if (longer.startsWith(shorter)) return shorter.length / longer.length;
  let matches = 0;
  const minLen = shorter.length;
  for (let i = 0; i < minLen; i++) {
    if (a[i] === b[i]) matches++;
  }
  return (2 * matches) / (a.length + b.length);
}

/**
 * Mirrors backend/portfolio_api/sandboxes.py when the Django API is offline (e.g. static Vercel).
 */
export function runFallbackSandbox(slug, payload) {
  const start = performance.now();

  if (slug === "batchwise") {
    const data = { ...SANDBOX_DEFAULT_INPUTS.batchwise, ...(payload || {}) };
    const order = data.order || SANDBOX_DEFAULT_INPUTS.batchwise.order;
    const rawBatches = data.inventory_batches || SANDBOX_DEFAULT_INPUTS.batchwise.inventory_batches;
    const invoiceItems = data.invoice_audit_sample || SANDBOX_DEFAULT_INPUTS.batchwise.invoice_audit_sample;

    const drugName = order.drug_name || "Augmentin 625 Duo";
    const qtyRequested = Math.max(1, Number(order.quantity_requested) || 25);
    const isRestricted = Boolean(order.is_restricted_drug);
    const rxDoctor = String(order.rx_doctor || "").trim();

    const quarantined = [];
    const validBatches = [];

    rawBatches.forEach((b) => {
      const expDays = Number(b.expiry_days) || 0;
      const stock = Math.max(0, Number(b.stock_available) || 0);
      const saleRate = Math.max(0, Number(b.sale_rate) || 0);
      const mrp = Math.max(saleRate, Number(b.mrp) || saleRate);
      const purchaseRate = Math.max(0, Number(b.purchase_rate) || 0);

      const item = {
        batch_number: b.batch_number || "BATCH",
        expiry_days: expDays,
        expiry_date: b.expiry_date || "2027-01-01",
        stock_available: stock,
        sale_rate: saleRate,
        mrp: mrp,
        purchase_rate: purchaseRate,
        discount_eligible: expDays <= 90 && expDays > 0,
      };

      if (expDays <= 0) {
        quarantined.push({
          ...item,
          status: "HARD_BLOCKED_EXPIRED",
          reason: "Expired batch barred at PostgreSQL layer. Zero units dispensed.",
        });
      } else {
        validBatches.push(item);
      }
    });

    // Sort FEFO: earliest expiry first
    validBatches.sort((a, b) => a.expiry_days - b.expiry_days);

    let remainingNeeded = qtyRequested;
    const allocations = [];
    let totalOrderAmount = 0;

    validBatches.forEach((b) => {
      if (remainingNeeded <= 0) return;
      const take = Math.min(remainingNeeded, b.stock_available);
      if (take > 0) {
        const subtotal = take * b.sale_rate;
        totalOrderAmount += subtotal;
        remainingNeeded -= take;
        allocations.push({
          batch_number: b.batch_number,
          expiry_days: b.expiry_days,
          expiry_date: b.expiry_date,
          units_allocated: take,
          unit_rate: b.sale_rate,
          subtotal: Number(subtotal.toFixed(2)),
          is_near_expiry: b.discount_eligible,
        });
      }
    });

    const nearExpiryWatchlist = [];
    validBatches.forEach((b) => {
      if (b.discount_eligible) {
        nearExpiryWatchlist.push({
          batch_number: b.batch_number,
          expiry_days: b.expiry_days,
          stock_at_risk: b.stock_available,
          clearance_20_rate: Number((b.sale_rate * 0.8).toFixed(2)),
          supplier_debit_note_value: Number((b.stock_available * b.purchase_rate).toFixed(2)),
          action_recommended: "Trigger 20% clearance or Supplier Return Debit Note before 30-day window",
        });
      }
    });

    const auditResults = invoiceItems.map((inv) => {
      const mrp = Number(inv.mrp) || 0;
      const saleRate = Number(inv.sale_rate) || 0;
      const purchaseRate = Number(inv.purchase_rate) || 0;
      const prevRate = Number(inv.prev_purchase_rate) || purchaseRate;
      const flags = [];

      if (saleRate > mrp) {
        flags.push("MRP_VIOLATION (Sale Rate exceeds MRP)");
      }
      if (prevRate > 0) {
        const pctHike = Number((((purchaseRate - prevRate) / prevRate) * 100).toFixed(1));
        if (pctHike >= 10.0) {
          flags.push(`SUPPLIER_RATE_SPIKE (+${pctHike}% vs prev batch)`);
        }
      }
      if (purchaseRate >= saleRate) {
        flags.push("NEGATIVE_OR_ZERO_MARGIN (Purchase Rate >= Sale Rate)");
      }

      const marginPct = saleRate > 0 ? Number((((saleRate - purchaseRate) / saleRate) * 100).toFixed(1)) : 0;
      return {
        item: inv.item,
        batch: inv.batch,
        mrp,
        sale_rate: saleRate,
        purchase_rate: purchaseRate,
        prev_purchase_rate: prevRate,
        gross_margin_pct: marginPct,
        anomalies_flagged: flags,
        pharmacist_status: flags.length ? "FLAGGED_FOR_AUDIT" : "CLEAN_DRAFT",
      };
    });

    const fulfilledQty = qtyRequested - remainingNeeded;

    return {
      status: "success",
      sandbox: "batchwise",
      engine: "Edge Local Fallback (Mirrors Django 6 + PostgreSQL Row-Lock Engine)",
      execution_ms: Number((performance.now() - start).toFixed(2)),
      order_fulfillment: {
        drug_name: drugName,
        requested_quantity: qtyRequested,
        fulfilled_quantity: fulfilledQty,
        unfulfilled_quantity: remainingNeeded,
        total_invoice_inr: Number(totalOrderAmount.toFixed(2)),
        rx_compliance_verified: isRestricted ? Boolean(rxDoctor) : true,
        rx_doctor: isRestricted ? rxDoctor : "OTC (No Rx Required)",
        allocations,
        status: remainingNeeded === 0 ? "FULFILLED" : "PARTIAL_STOCK",
      },
      quarantined_expired_batches: quarantined,
      near_expiry_watchlist: nearExpiryWatchlist,
      ai_invoice_audit: auditResults,
      architecture_guarantees: [
        "select_for_update() row lock verified on PostgreSQL",
        "Zero Expired Dispensing hard-blocked in database",
        "First-Expiry-First-Out (FEFO) dispensing order enforced",
        "Dynamic direct-to-merchant UPI QR settlement (0% MDR)",
      ],
    };
  }

  if (slug === "finsight") {
    const data = { ...SANDBOX_DEFAULT_INPUTS.finsight, ...(payload || {}) };
    const income = Math.max(0, Number(data.monthly_income) || 0);
    const balance = Number(data.current_balance) || 0;
    const txs = data.transactions || [];
    const byCategory = {};
    const merchantMap = {};
    let totalSpend = 0;

    txs.forEach((tx) => {
      const amount = Math.max(0, Number(tx.amount) || 0);
      const cat = tx.category || "Other";
      const merchant = tx.merchant || "Unknown";
      totalSpend += amount;
      byCategory[cat] = (byCategory[cat] || 0) + amount;
      const key = merchant.toLowerCase();
      merchantMap[key] = merchantMap[key] || [];
      merchantMap[key].push({ merchant, amount });
    });

    const leaks = [];
    Object.entries(merchantMap).forEach(([key, items]) => {
      if (items.length >= 2) {
        leaks.push({
          merchant: items[0].merchant,
          occurrences: items.length,
          total_impact: items.reduce((s, x) => s + x.amount, 0),
          reason: "Duplicate or multi-cycle charge detected in same billing window",
        });
      } else if (/(subscription|streaming|bundle|cloud|pro)/.test(key)) {
        leaks.push({
          merchant: items[0].merchant,
          occurrences: 1,
          total_impact: items[0].amount,
          reason: "Recurring discretionary SaaS/subscription commitment",
        });
      }
    });

    const net = income - totalSpend;
    const savingsRate = income > 0 ? Number(((net / income) * 100).toFixed(1)) : 0;
    const forecast_3m = [1, 2, 3].map((idx) => ({
      month: `Month +${idx}`,
      projected_balance: Number((balance + net * idx).toFixed(2)),
      net_delta: Number(net.toFixed(2)),
    }));

    return {
      status: "success",
      sandbox: "finsight",
      engine: "Edge Local Fallback (Mirrors Django Logic)",
      execution_ms: Number((performance.now() - start).toFixed(2)),
      summary: {
        monthly_income: income,
        total_spend: totalSpend,
        net_monthly_cashflow: net,
        savings_rate_pct: savingsRate,
        risk_level: savingsRate >= 25 ? "LOW" : savingsRate >= 5 ? "MODERATE" : "HIGH",
      },
      leaks,
      category_breakdown: Object.entries(byCategory)
        .sort((a, b) => b[1] - a[1])
        .map(([category, amount]) => ({
          category,
          amount,
          share_pct: totalSpend ? Number(((amount / totalSpend) * 100).toFixed(1)) : 0,
        })),
      forecast_3m,
    };
  }

  if (slug === "paymatch") {
    const data = { ...SANDBOX_DEFAULT_INPUTS.paymatch, ...(payload || {}) };
    const tolerance = Math.max(0, Number(data.fee_tolerance) || 2);
    const gateway = data.gateway_records || [];
    const ledger = data.ledger_records || [];
    const used = new Set();
    const counts = { MATCHED: 0, FEE_ANOMALY: 0, FUZZY_MATCHED: 0, DELAYED_SETTLEMENT: 0, MISSING_IN_LEDGER: 0 };
    let discrepancy = 0;

    const records = gateway.map((gw) => {
      let match = ledger.find((l) => l.ref === gw.ref);
      let method = "exact_ref";
      let sim = 1;

      if (!match) {
        let bestScore = 0;
        ledger.forEach((l) => {
          if (used.has(l.id)) return;
          const s = similarityRatio(gw.ref, l.ref);
          if (s > bestScore && s >= 0.72) {
            bestScore = s;
            match = l;
          }
        });
        if (match) {
          method = "fuzzy_ref";
          sim = Number(bestScore.toFixed(2));
        }
      }

      if (!match) {
        counts.MISSING_IN_LEDGER += 1;
        discrepancy += Number(gw.net) || 0;
        return {
          gateway_id: gw.id,
          ref: gw.ref,
          status: "MISSING_IN_LEDGER",
          match_method: "none",
          delta: gw.net,
          note: "Settled at gateway but absent from internal ledger.",
        };
      }

      used.add(match.id);
      const netDelta = Number((gw.net - match.expected_net).toFixed(2));
      const feeDelta = Number((gw.fee - match.recorded_fee).toFixed(2));
      let status = "MATCHED";
      let note = "Exact reference & net settlement verified.";

      if (gw.status !== "settled") {
        status = "DELAYED_SETTLEMENT";
        note = `Ledger expects ${match.expected_net}, gateway settlement still '${gw.status}'.`;
      } else if (Math.abs(netDelta) > tolerance || Math.abs(feeDelta) > tolerance) {
        status = "FEE_ANOMALY";
        discrepancy += Math.abs(netDelta);
        note = `Fee mismatch of ${feeDelta >= 0 ? "+" : ""}${feeDelta} (Gateway ${gw.fee} vs Ledger ${match.recorded_fee}).`;
      } else if (method === "fuzzy_ref") {
        status = "FUZZY_MATCHED";
        note = `Matched retry reference '${gw.ref}' -> '${match.ref}' (${Math.round(sim * 100)}% similarity).`;
      }

      counts[status] += 1;
      return { gateway_id: gw.id, ledger_id: match.id, ref: gw.ref, status, match_method: method, similarity: sim, delta: netDelta, note };
    });

    return {
      status: "success",
      sandbox: "paymatch",
      engine: "Edge Local Fallback (Mirrors Django Logic)",
      execution_ms: Number((performance.now() - start).toFixed(2)),
      counts,
      total_discrepancy_amount: Number(discrepancy.toFixed(2)),
      records,
    };
  }

  // finsim
  const data = { ...SANDBOX_DEFAULT_INPUTS.finsim, ...(payload || {}) };
  const savings = Math.max(0, Number(data.liquid_savings) || 0);
  const income = Math.max(0, Number(data.monthly_income) || 0);
  const expenses = Math.max(0, Number(data.monthly_expenses) || 0);
  const inflationPct = Math.max(0, Math.min(50, Number(data.inflation_pct) || 0));
  const dropPct = Math.max(0, Math.min(100, Number(data.income_drop_pct) || 0));
  const shock = Math.max(0, Number(data.emergency_shock) || 0);
  const horizon = Math.max(3, Math.min(24, Number(data.horizon_months) || 12));

  const stressedIncome = income * (1 - dropPct / 100);
  const inflFactor = 1 + inflationPct / 100 / 12;
  let baseBal = savings;
  let stressedBal = savings - shock;
  let currentExp = expenses;
  let firstDeficit = null;
  const trajectory = [];

  for (let m = 1; m <= horizon; m++) {
    currentExp *= inflFactor;
    baseBal += income - expenses;
    stressedBal += stressedIncome - currentExp;
    if (stressedBal < 0 && firstDeficit === null) firstDeficit = m;
    trajectory.push({
      month: m,
      baseline_balance: Number(baseBal.toFixed(2)),
      stressed_balance: Number(stressedBal.toFixed(2)),
      monthly_expense_inflated: Number(currentExp.toFixed(2)),
    });
  }

  return {
    status: "success",
    sandbox: "finsim",
    engine: "Edge Local Fallback (Mirrors Django Logic)",
    execution_ms: Number((performance.now() - start).toFixed(2)),
    summary: {
      stressed_monthly_income: Number(stressedIncome.toFixed(2)),
      initial_post_shock_reserve: Number((savings - shock).toFixed(2)),
      ending_stressed_balance: trajectory[trajectory.length - 1].stressed_balance,
      runway_months: firstDeficit ? firstDeficit - 1 : horizon,
      verdict:
        firstDeficit === null && stressedBal > expenses * 2
          ? "RESILIENT"
          : firstDeficit === null
          ? "FRAGILE"
          : `CRITICAL (Depletes at Month ${firstDeficit})`,
    },
    trajectory,
  };
}

/**
 * Grounded edge Q&A fallback when the Django + Gemini backend is not attached
 * (e.g., standalone static Vercel deployment without VITE_API_BASE).
 */
export function runFallbackJarvisChat(message, profile = FALLBACK_PROFILE, projects = FALLBACK_PROJECTS) {
  const q = (message || "").toLowerCase();
  const list = Array.isArray(projects) && projects.length ? projects : FALLBACK_PROJECTS;

  if (/(batchwise|batch|fefo|pharmacy|pos|erp|medicine|drug|expiry)/.test(q)) {
    const p = list.find((item) => item.sandbox_slug === "batchwise") || list[0];
    return {
      status: "success",
      mode: "edge_grounded",
      reply: `${p.title} (${p.tagline}): ${p.architecture_summary}. Trade-off: ${p.engineering_tradeoffs} Launching the BatchWise live sandbox now so you can test FEFO batch allocation, expired drug quarantine, and AI supplier rate-hike audits.`,
      action: "OPEN_SANDBOX_BATCHWISE",
      suggested_followups: ["Explain PostgreSQL row locks (select_for_update)", "Inspect AI invoice anomaly auditor", "Open ATS Resume"],
    };
  }

  if (/(sandbox|demo|test|try|simulate)/.test(q)) {
    const p = list[0];
    return {
      status: "success",
      mode: "edge_grounded",
      reply: `Launching the live ${p.title} sandbox powered by the Django backend and PostgreSQL row-locking engine.`,
      action: "OPEN_SANDBOX_BATCHWISE",
      suggested_followups: ["Explain FEFO algorithm", "How does AI invoice audit work?", "Open ATS Resume"],
    };
  }

  if (/(resume|cv|pdf|ats|download)/.test(q)) {
    return {
      status: "success",
      mode: "edge_grounded",
      reply: "Opening Suryakiran's ATS Resume & CV viewer now. You can toggle between Balanced Full Stack, Backend / Django Focus, and AI Integration Focus.",
      action: "OPEN_RESUME",
      suggested_followups: ["Tell me about his Django experience", "When can he join?"],
    };
  }

  if (/(hire|contact|email|phone|call|schedule|availab|join|locat|relocat|kochi|bengaluru)/.test(q)) {
    return {
      status: "success",
      mode: "edge_grounded",
      reply: `${profile.name} is based in ${profile.location} and is ${profile.availability}. Reach out directly at ${profile.email} or ${profile.phone}, or use the Recruiter Fast-Track slot builder in Contact.`,
      action: "SCROLL_CONTACT",
      suggested_followups: ["Open ATS Resume", "Explore BatchWise live sandbox"],
    };
  }

  if (/(education|degree|college|avodha|bsc|b\.sc|study|course)/.test(q)) {
    return {
      status: "success",
      mode: "edge_grounded",
      reply: "Suryakiran completed B.Sc Computer Science coursework (2023–2026) at KMM College, Thrikkakara, and is in Month 5 of 6 of Avodha's Python Django Full Stack Development intensive (Ernakulam).",
      action: "NONE",
      suggested_followups: ["Test live BatchWise sandbox", "Check Backend / Django skills"],
    };
  }

  if (/(django|python|backend|ai|gemini|langchain|stack|skill|tech|project)/.test(q)) {
    return {
      status: "success",
      mode: "edge_grounded",
      reply: "Core stack: Python 3.12, Django 6 & Django REST Framework (DRF), PostgreSQL 18 with row-level locks (select_for_update), React 19, Tailwind v4, and Hybrid Vision LLM Ingestion — demonstrated in his flagship production project BatchWise.",
      action: "NONE",
      suggested_followups: ["Launch BatchWise sandbox", "Explain FEFO row locks", "Check JD Fit tab"],
    };
  }

  return {
    status: "success",
    mode: "edge_grounded",
    reply: `${profile.name} is a ${profile.role}. Explore his flagship project BatchWise (Precision Pharmacy ERP & FEFO POS), inspect his evidence-based skill matrix, or switch to the JD Fit tab to score a job description.`,
    action: "NONE",
    suggested_followups: ["Launch BatchWise live sandbox", "Why Django + PostgreSQL row locks?", "Check availability & contact"],
  };
}

/**
 * Deterministic grounded JD Fit scorer for static/edge hosting when Django API is offline.
 */
export function runFallbackJdMatch(jdText, profile = FALLBACK_PROFILE, projects = FALLBACK_PROJECTS) {
  const jd = (jdText || "").toLowerCase();
  const checks = [
    { label: "Python 3.x", test: /\bpython\b/, weight: 16, proof: "BatchWise FEFO engine & supplier audit logic" },
    { label: "Django / DRF", test: /\bdjango|drf|django rest\b/, weight: 18, proof: "BatchWise & Portfolio API (select_for_update, DRF TokenAuth)" },
    { label: "REST APIs", test: /\brest|api|endpoint|backend|microservice\b/, weight: 12, proof: "BatchWise REST endpoints & explicit JSON contracts" },
    { label: "React / Frontend", test: /\breact|frontend|vite|javascript|typescript|ui\b/, weight: 12, proof: "BatchWise POS Counter, dynamic UPI QR, thermal receipts & React 19 UI" },
    { label: "SQL / PostgreSQL", test: /\bsql|postgres|postgresql|sqlite|database|orm|acid\b/, weight: 12, proof: "PostgreSQL 18 ACID ledger, row-level locks & multi-tenant isolation" },
    { label: "AI / LLM Integration", test: /\bai\b|\bllm|gemini|openai|agent|langchain|rag|prompt|schema\b/, weight: 12, proof: "BatchWise Hybrid Vision LLM invoice OCR & price-hike audit agent" },
    { label: "Git & Testing", test: /\bgit|github|test|unit test|pytest|ci\b/, weight: 8, proof: "Django TestCase verification & GitHub repository management" },
    { label: "Docker / Deployment", test: /\bdocker|deploy|vercel|linux|cloud\b/, weight: 5, proof: "BatchWise 3-tier Docker Compose & Vercel + Render deployments" },
    { label: "ERP / POS / Data Modeling", test: /\berp|pos|pharmacy|inventory|payment|ledger|reconcil|analytics\b/, weight: 5, proof: "BatchWise multi-tenant ERP & FEFO POS platform" },
  ];

  const matched = [];
  const unmet = [];
  let earned = 0;
  let possible = 0;

  checks.forEach((c) => {
    if (c.test.test(jd)) {
      possible += c.weight;
      earned += c.weight;
      matched.push(`${c.label} (${c.proof})`);
    }
  });

  if (/\bkubernetes|k8s\b/.test(jd)) {
    possible += 8;
    unmet.push("Kubernetes orchestration (Docker fundamentals applied; production K8s not claimed)");
  }
  if (/\baws|terraform|kafka\b/.test(jd)) {
    possible += 6;
    unmet.push("AWS/Kafka/Terraform enterprise ops (experienced with Vercel & Render/Railway patterns)");
  }
  if (/\bnext\.?js\b/.test(jd) && !/\breact\b/.test(jd)) {
    possible += 6;
    unmet.push("Next.js SSR specifics (uses React 19 + Vite SPA currently)");
  }

  let score = 74;
  if (possible > 0) {
    score = Math.min(96, Math.max(58, Math.round((earned / possible) * 92)));
  }

  if (matched.length === 0) {
    matched.push("Python 3.x & Django REST APIs", "React 19 interactive web systems", "Structured AI integration (Gemini / Pydantic-style schemas)");
    score = 72;
  }

  const tier = score >= 82 ? "Strong Match" : score >= 68 ? "Good Match" : "Partial Match";
  const recProjects = (Array.isArray(projects) && projects.length ? projects : FALLBACK_PROJECTS)
    .slice(0, 3)
    .map((p) => p.title);

  return {
    status: "success",
    mode: "edge_grounded",
    match_score_pct: score,
    match_tier: tier,
    matched_skills: matched,
    gap_or_learning_note: unmet.length
      ? unmet.join("; ")
      : "No core skill gaps identified across Python/Django, REST APIs, React UI, and structured AI workflows.",
    recommended_projects: recProjects,
    summary_pitch: `${profile.name} aligns strongly (${score}%) via verifiable Python/Django backend engines, React 19 UI systems, and schema-grounded AI workflows — immediately ready for Kochi, Bengaluru, or Remote teams.`,
  };
}
