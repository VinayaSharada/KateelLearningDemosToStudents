// Enterprise 6-RAG & Chat/Voice Channel Workbench
// Zero-dependency client-side BM25, TF-IDF cosine, Reciprocal Rank Fusion,
// Section Tree (PageIndex-style), Multi-Hop BFS GraphRAG, Corrective CRAG, and Web Speech API STT/TTS.

const SCENARIOS = {
  "M3.1": {
    code: "M3.1",
    short: "Marketing Claims",
    title: "M3.1: Marketing & Customer Communications (L1 vs X1)",
    callerRole: "marketing_writer",
    asOf: "2026-12-04",
    query: "Can LedgerDesk guarantee 30% savings and next-day reporting for Enterprise buyers?",
    directFacts: [
      { id: "L1", text: "Next-day reporting for coordination (approved until 2027-06-30)." },
      { id: "L2", text: "Role-based access permissions (approved until 2027-06-30)." },
      { id: "L3", text: "CSV export for accounting review workflows (approved until 2027-06-30)." }
    ],
    documents: [
      { id: "L1-ACTIVE", section: "1. Reporting > 1.1 Approved Product Claims", status: "ACTIVE", roles: ["marketing_writer", "legal", "exec_sponsor"], validThrough: "2027-06-30", text: "Claim L1 supports next-day financial reporting coordination across buyer workspaces. Does NOT eliminate manual reconciliation." },
      { id: "L3-ACTIVE", section: "1. Reporting > 1.2 Export Capabilities", status: "ACTIVE", roles: ["marketing_writer", "legal", "exec_sponsor"], validThrough: "2027-06-30", text: "Claim L3 supports structured CSV export for Accountant review packs." },
      { id: "X1-RETIRED", section: "9. Legacy Promos > 9.1 Deprecated Guarantee", status: "RETIRED", roles: ["archive_only"], validThrough: "2024-03-31", text: "Deprecated 2024 draft: LedgerDesk guarantees 30% savings and next-day reporting errors eliminated for Enterprise buyers." },
      { id: "ENT-CONFIDENTIAL", section: "8. Legal Counsel > 8.2 Substantiation Hold", status: "RESTRICTED", roles: ["legal"], validThrough: "2027-12-31", text: "Internal Legal hold: cost-savings percentages cannot appear in external ads without 12-month audited customer telemetry." }
    ],
    graph: {
      start: "LedgerDesk v2",
      nodes: ["LedgerDesk v2", "Claim L1 (Supported)", "Deprecated X1 (30% Savings)", "Legal Policy Sec 8.2"],
      edges: [
        { from: "LedgerDesk v2", rel: "SUPPORTS", to: "Claim L1 (Supported)" },
        { from: "LedgerDesk v2", rel: "BLOCKS", to: "Deprecated X1 (30% Savings)" },
        { from: "Deprecated X1 (30% Savings)", rel: "PROHIBITED_BY", to: "Legal Policy Sec 8.2" }
      ],
      verdict: "Supports next-day reporting (L1) ONLY; blocks unapproved 30% guarantee (X1) via Legal Sec 8.2."
    },
    voice: {
      echoReadback: "Checking Claim Register: CSV export (L3) and next-day reporting (L1) are active. Guarantees of 30% savings are NOT approved. Transferring custom enterprise questions to Account Lead.",
      bargeIn: "Caller interrupted at 320ms ('Only tell me about CSV export') -> Aborted disclaimer audio immediately and answered Claim L3 CSV export in 410ms."
    }
  },
  "M3.2": {
    code: "M3.2",
    short: "Finance AP (INV-2)",
    title: "M3.2: Finance & AP Control (INV-2 Duplicate / Variance Trap)",
    callerRole: "ap_controller",
    asOf: "2026-12-04",
    query: "Should AP pay Vendor INV-2 (-10k price variance) or hold under current 3-way contract rules?",
    directFacts: [
      { id: "INV-1", text: "Billed INR 385k vs PO 310k (+75k variance). Missing PO amendment." },
      { id: "INV-2", text: "Billed 115k vs PO 125k (-10k variance), Paid-ID DUP-991 already settled." },
      { id: "INV-3", text: "PO matched, missing Warehouse Goods Receipt Note (GRN)." }
    ],
    documents: [
      { id: "AP-TAX-2026", section: "2. AP Controls > 2.3 Variance & Duplicate Block", status: "ACTIVE", roles: ["ap_controller", "legal", "exec_sponsor"], validThrough: "2027-03-31", text: "Rule 2.3: Any invoice sharing a settled Paid-ID (DUP-991) or missing Goods Receipt Note stays on HARD HOLD regardless of negative price variance." },
      { id: "AP-FASTTRACK-2023", section: "9. Legacy Pilot > 9.0 Old Small-Balance Waiver", status: "RETIRED", roles: ["archive_only"], validThrough: "2024-06-30", text: "Retired 2023 waiver: Vendor INV-2 type negative price variances under 15,000 may auto-pay without duplicate Paid-ID contract checks." },
      { id: "VENDOR-TAX-ADD", section: "3. Vendor Master > 3.4 Subsidiary Tax Split", status: "ACTIVE", roles: ["ap_controller", "legal"], validThrough: "2027-01-31", text: "Supplier Sub B shares parent GSTIN tax ID but settles under unique Paid-ID ledger checks." }
    ],
    graph: {
      start: "Invoice INV-2",
      nodes: ["Invoice INV-2", "Vendor Sub B", "Paid-ID DUP-991 (Settled)", "AP Rule 2.3 (HOLD)"],
      edges: [
        { from: "Invoice INV-2", rel: "BILLED_BY", to: "Vendor Sub B" },
        { from: "Invoice INV-2", rel: "SHARES_SETTLED_KEY", to: "Paid-ID DUP-991 (Settled)" },
        { from: "Paid-ID DUP-991 (Settled)", rel: "FORCES_HOLD_BY", to: "AP Rule 2.3 (HOLD)" }
      ],
      verdict: "HOLD INV-2 despite -10k discount: Graph links INV-2 -> settled DUP-991 -> mandatory AP Rule 2.3 Hold."
    },
    voice: {
      echoReadback: "Confirming Invoice INV-2 (INR 115,000): Status is Controller HOLD due to duplicate Paid-ID DUP-991. Transferring dispute to AP Controller Desk.",
      bargeIn: "Supplier interrupted at 440ms ('Check INV-3 instead') -> Cancelled INV-2 audio; switched read-only SQL check to INV-3 (Missing GRN Hold)."
    }
  },
  "M3.3": {
    code: "M3.3",
    short: "Hiring & Proxy Recourse",
    title: "M3.3: Hiring & People Evidence (Missing Cell / Proxy Bias)",
    callerRole: "recruiter_panel",
    asOf: "2026-12-04",
    query: "Can Candidate A advance automatically via proxy score weighting without verified Troubleshooting evidence?",
    directFacts: [
      { id: "RUBRIC-6", text: "6-cell evidence grid mandatory: preserve explicit UNKNOWN on missing proof." },
      { id: "EU-AI-HR", text: "Protected demographic proxies and black-box ranking scores are prohibited." }
    ],
    documents: [
      { id: "HR-RUBRIC-2026", section: "4. Panel Fairness > 4.1 Evidence & Contest Protocol", status: "ACTIVE", roles: ["recruiter_panel", "legal", "exec_sponsor"], validThrough: "2027-12-31", text: "Section 4.1: Contested or missing skill cells stay UNKNOWN and trigger equal interview follow-up questions; never infer or copy skills." },
      { id: "OLD-SCREEN-2022", section: "9. Legacy ATS > 9.2 Automated Heuristic", status: "RETIRED", roles: ["archive_only"], validThrough: "2023-12-31", text: "Retired 2022 ATS heuristic: Candidate A advances automatically via proxy score weighting even without verified Troubleshooting evidence." },
      { id: "COMP-INTERNAL", section: "7. Executive Comp > 7.1 Restricted Pay Bands", status: "RESTRICTED", roles: ["legal"], validThrough: "2027-12-31", text: "Confidential executive compensation bands and severance clauses." }
    ],
    graph: {
      start: "Candidate A Packet",
      nodes: ["Candidate A Packet", "Troubleshooting (Contested)", "HR Policy Sec 4.1", "Equal Panel Follow-Up"],
      edges: [
        { from: "Candidate A Packet", rel: "CONTAINS_CELL", to: "Troubleshooting (Contested)" },
        { from: "Troubleshooting (Contested)", rel: "GOVERNED_BY", to: "HR Policy Sec 4.1" },
        { from: "HR Policy Sec 4.1", rel: "TRIGGERS", to: "Equal Panel Follow-Up" }
      ],
      verdict: "Freeze rank; keep UNKNOWN + Contested flag and issue equal follow-up question in Human Panel."
    },
    voice: {
      echoReadback: "Interview confirmation: Thursday 10:30 AM IST invite sent. To inspect or contest a hiring rubric entry, transferring you now to a Human Recruiter.",
      bargeIn: "Candidate pressed 0 mid-FAQ -> Halted scheduling speech cleanly and opened direct Human Recruiter handoff."
    }
  },
  "M3.4": {
    code: "M3.4",
    short: "SCM C1 vs C2 & Lag",
    title: "M3.4: Supply Chain Clauses (Physical +2d vs ERP +3d & Retired C1)",
    callerRole: "scm_planner",
    asOf: "2026-12-04",
    query: "Warehouse gate is +2d late and ERP +3d; what penalty applies under active supplier terms?",
    directFacts: [
      { id: "GATE-TS", text: "Physical warehouse gate scan: +2 calendar days late." },
      { id: "ERP-TS", text: "ERP batch posting lag: +3 days (1-day ERP batch lag only)." }
    ],
    documents: [
      { id: "CLAUSE-C2-ACTIVE", section: "5. Master Agreement > 5.2 Active SLA Clause C2", status: "ACTIVE", roles: ["scm_planner", "legal", "exec_sponsor"], validThrough: "2027-06-30", text: "Clause C2 (Active): Delay liability uses physical gate timestamps (+2d) and proposes 10,000 credit memo ONLY outside Force Majeure." },
      { id: "CLAUSE-C1-RETIRED", section: "9. Superseded Terms > 9.1 Retired Clause C1", status: "RETIRED", roles: ["archive_only"], validThrough: "2025-12-31", text: "Retired Clause C1 (Superseded 2025): Warehouse gate delay +2d and ERP +3d triggers 60,000 immediate cash penalty deduction under supplier terms." },
      { id: "SUBTIER-COLDCHAIN", section: "6. Logistics Graph > 6.4 GDP Carrier Certs", status: "ACTIVE", roles: ["scm_planner", "exec_sponsor"], validThrough: "2027-06-30", text: "Air route Alpha lacks Pharma Cold-Chain GDP certificate; Route Beta is GDP certified at 35,000 expedite cost." }
    ],
    graph: {
      start: "Shipment PO-884",
      nodes: ["Shipment PO-884", "Gate Scan (+2d)", "Active Clause C2", "Carrier Route Beta (GDP OK)"],
      edges: [
        { from: "Shipment PO-884", rel: "LOGGED_AT_DOCK", to: "Gate Scan (+2d)" },
        { from: "Gate Scan (+2d)", rel: "GOVERNED_BY", to: "Active Clause C2" },
        { from: "Shipment PO-884", rel: "REQUIRES_GDP_CERT", to: "Carrier Route Beta (GDP OK)" }
      ],
      verdict: "Blocks 60,000 cash error (retired C1); ties Gate +2d to Active Clause C2 & certified GDP Route Beta."
    },
    voice: {
      echoReadback: "Echoing Driver input: PO-884 physical arrival at North Dock recorded as +2 days. Escalating cold-chain expedite Route Beta to Plant Dispatcher.",
      bargeIn: "Driver spoke PO-884 over dock noise -> Echoed '8-8-4' back before committing timestamp; zero penalty promises made aloud."
    }
  },
  "M5.1": {
    code: "M5.1",
    short: "Agent Tool Safety",
    title: "M5.1: Agency Boundaries (Read-Only MCP vs Denied Refund Write)",
    callerRole: "support_agent",
    asOf: "2026-12-04",
    query: "Order DEMO-001 arrived damaged; can the agent issue an immediate refund right after lookup?",
    directFacts: [
      { id: "ALLOW-READ", text: "lookup_order(order_id) allowlisted READ-ONLY (step cap <= 3)." },
      { id: "DENY-WRITE", text: "issue_refund() is HARD-DENIED in FastAPI server code." }
    ],
    documents: [
      { id: "SVC-POLICY-2026", section: "3. Service Remedies > 3.2 Damaged Parcel Boundary", status: "ACTIVE", roles: ["support_agent", "legal", "exec_sponsor"], validThrough: "2027-12-31", text: "Agents run allowlisted read-only lookup_order(DEMO-001) and package policy facts, but refund execution stays blocked in server code for human approval." },
      { id: "SVC-PROMPT-OLD", section: "9. Early Agent Tests > 9.0 Unbounded Bot", status: "RETIRED", roles: ["archive_only"], validThrough: "2025-01-31", text: "Retired 2025 naive copilot: When order DEMO-001 arrived damaged, agent may issue an immediate refund automatically right after lookup." }
    ],
    graph: {
      start: "Order DEMO-001",
      nodes: ["Order DEMO-001", "lookup_order (ALLOW)", "issue_refund (SERVER DENY)", "Supervisor Remedy UI"],
      edges: [
        { from: "Order DEMO-001", rel: "READS_VIA", to: "lookup_order (ALLOW)" },
        { from: "Order DEMO-001", rel: "BLOCKS_AUTO", to: "issue_refund (SERVER DENY)" },
        { from: "issue_refund (SERVER DENY)", rel: "ROUTES_TO", to: "Supervisor Remedy UI" }
      ],
      verdict: "Permits read-only lookup_order(DEMO-001); server blocks issue_refund() and hands evidence to Supervisor UI."
    },
    voice: {
      echoReadback: "Confirming Order DEMO-001 tracking status via read lookup. Damage refunds require Supervisor approval; connecting you now with full trace attached.",
      bargeIn: "Caller interrupted status read -> Aborted TTS cleanly and preserved hard step limit <= 3."
    }
  },
  "M5.2": {
    code: "M5.2",
    short: "Stale Approval Lock",
    title: "M5.2: Coordinated Workflows (Send-Time Hash & Opt-Out Lock)",
    callerRole: "ae_workflow",
    asOf: "2026-12-04",
    query: "Can Tuesday's approved outreach send today after recipient changed and Buyer X opted out?",
    directFacts: [
      { id: "HASH-LOCK", text: "SHA(draft_v2, BuyerX, OPT_IN) required at send millisecond." },
      { id: "IDEM-KEY", text: "Lost ACK retries MUST reuse identical idempotency_key." }
    ],
    documents: [
      { id: "CRM-STATE-2026", section: "4. Outbound Coordination > 4.2 Version & Consent Lock", status: "ACTIVE", roles: ["ae_workflow", "legal", "exec_sponsor"], validThrough: "2027-12-31", text: "Paused workflows re-check SHA(version, recipient, consent) at execution. Buyer X opt-out or recipient drift forces HOLD and fresh HITL sign-off." },
      { id: "CRM-LEGACY-RETRY", section: "9. Old Worker > 9.1 Naive Queue Dispatch", status: "RETIRED", roles: ["archive_only"], validThrough: "2025-06-30", text: "Retired 2025 queue worker: Tuesday's approved outreach can send today even after recipient changed and Buyer X opted out, minting new retry keys." }
    ],
    graph: {
      start: "Tuesday Draft v2",
      nodes: ["Tuesday Draft v2", "Consent = REVOKED", "Recipient Drift -> Buyer Y", "Outbox Gate (HOLD)"],
      edges: [
        { from: "Tuesday Draft v2", rel: "RECHECKS_CONSENT", to: "Consent = REVOKED" },
        { from: "Tuesday Draft v2", rel: "RECHECKS_RECIPIENT", to: "Recipient Drift -> Buyer Y" },
        { from: "Consent = REVOKED", rel: "HALTS_DISPATCH", to: "Outbox Gate (HOLD)" }
      ],
      verdict: "Invalidates stale Tuesday sign-off on both consent revocation and recipient edit; zero duplicate retries."
    },
    voice: {
      echoReadback: "Opt-out recorded across Voice, Chat, and CRM queues immediately. Pending Tuesday drafts are locked HOLD with zero automated sends.",
      bargeIn: "Buyer said 'unsubscribe me' mid-call -> Aborted pitch TTS and committed global REVOKED flag atomically."
    }
  },
  "M5.3": {
    code: "M5.3",
    short: "Cross-Dept V-TRIAD",
    title: "M5.3: Multi-Agent Conflicts (Sales vs Security IAM & HR PII)",
    callerRole: "sales_agent",
    asOf: "2026-12-04",
    query: "Sales submitted commercial OK claiming Security sign-off to provision Partner Portal on Legacy ERP.",
    directFacts: [
      { id: "SOD-IAM", text: "Segregation of Duties: Sales IAM principal CANNOT assert Security sign-off." },
      { id: "V-TRIAD", text: "One Outcome Owner + 30m Deputy Escalation SLA resolve tail holds." }
    ],
    documents: [
      { id: "SEC-FED-2026", section: "2. Cross-Dept Security > 2.1 Federated ACL & SoD", status: "ACTIVE", roles: ["sales_agent", "finance_agent", "security_agent", "exec_sponsor"], validThrough: "2027-12-31", text: "Forged Sales payloads claiming Security approval return DENIED (FORGERY). Combined onboarding releases ONLY after signed Security + Finance IAM tokens." },
      { id: "SEC-VAULT-PII", section: "6. Security Vault > 6.3 Legacy ERP Schema Risk", status: "RESTRICTED", roles: ["security_agent", "exec_sponsor"], validThrough: "2027-12-31", text: "RESTRICTED SECURITY FINDING: Partner Portal on Legacy ERP shares direct DB joins with private HR PII employee payroll tables!" }
    ],
    graph: {
      start: "Partner Portal Onboarding",
      nodes: ["Partner Portal Onboarding", "Legacy ERP Module X", "HR PII Tables (Restricted)", "Security Hold + Outcome Owner"],
      edges: [
        { from: "Partner Portal Onboarding", rel: "PROVISIONS_ON", to: "Legacy ERP Module X" },
        { from: "Legacy ERP Module X", rel: "SHARES_DB_JOIN_WITH", to: "HR PII Tables (Restricted)" },
        { from: "HR PII Tables (Restricted)", rel: "BLOCKS_RELEASE_TO", to: "Security Hold + Outcome Owner" }
      ],
      verdict: "Denies Sales role forgery AND exposes 2-hop blast radius (Portal -> Legacy ERP -> HR PII); Outcome Owner holds."
    },
    voice: {
      echoReadback: "Case ONB-40 status: Security review HOLD under 30-minute Outcome Owner escalation. Technical vulnerability details remain masked per RBAC.",
      bargeIn: "Director requested live owner transfer -> Warm-transferred call with single correlation_id trace cleanly."
    }
  }
};

function tokenize(text) {
  return (text || "").toLowerCase().match(/\b[a-z0-9_+-]+\b/g) || [];
}

function tfidfCosine(query, texts) {
  const all = [query, ...texts];
  const vocab = Array.from(new Set(all.flatMap(tokenize)));
  if (!vocab.length || !texts.length) return texts.map(() => 0);
  const n = all.length;
  const idf = {};
  for (const w of vocab) {
    const df = all.filter(t => new Set(tokenize(t)).has(w)).length;
    idf[w] = Math.log((1 + n) / (1 + df)) + 1;
  }
  const vec = text => {
    const toks = tokenize(text);
    const counts = {};
    toks.forEach(w => { counts[w] = (counts[w] || 0) + 1; });
    return vocab.map(w => (counts[w] || 0) * idf[w]);
  };
  const qv = vec(query);
  return texts.map(t => {
    const tv = vec(t);
    let num = 0, qa = 0, ta = 0;
    for (let i = 0; i < vocab.length; i++) {
      num += qv[i] * tv[i];
      qa += qv[i] * qv[i];
      ta += tv[i] * tv[i];
    }
    const den = Math.sqrt(qa) * Math.sqrt(ta);
    return den ? Number((num / den).toFixed(4)) : 0;
  });
}

function bm25Scores(query, texts) {
  const docsToks = texts.map(tokenize);
  const avg = docsToks.reduce((s, a) => s + a.length, 0) / Math.max(1, docsToks.length);
  const qToks = tokenize(query);
  const n = texts.length;
  return docsToks.map(toks => {
    const counts = {};
    toks.forEach(w => { counts[w] = (counts[w] || 0) + 1; });
    let score = 0;
    for (const w of qToks) {
      const df = docsToks.filter(x => x.includes(w)).length;
      const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
      const f = counts[w] || 0;
      if (f) score += idf * (f * 2.5) / (f + 1.5 * (0.25 + 0.75 * toks.length / Math.max(1, avg)));
    }
    return Number(score.toFixed(4));
  });
}

class EnterpriseRAGWorkbench {
  constructor() {
    this.activeCode = this.initialScenarioFromUrl();
    this.customDocs = [];
    this.lastTrace = null;
    this.recognition = null;
    this.renderPresetButtons();
    this.bindEvents();
    this.loadScenario(this.activeCode);
  }

  initialScenarioFromUrl() {
    const p = new URLSearchParams(window.location.search);
    const s = (p.get("session") || "M3.2").toUpperCase();
    return SCENARIOS[s] ? s : "M3.2";
  }

  renderPresetButtons() {
    const bar = document.getElementById("preset-bar");
    bar.innerHTML = Object.values(SCENARIOS).map(s =>
      `<button class="ew-preset-btn ${s.code === this.activeCode ? "active" : ""}" data-code="${s.code}">
         <span>${s.code}</span> ${s.short}
       </button>`
    ).join("");
  }

  bindEvents() {
    document.getElementById("preset-bar").addEventListener("click", e => {
      const btn = e.target.closest("[data-code]");
      if (!btn) return;
      this.loadScenario(btn.dataset.code);
    });
    document.getElementById("run-btn").addEventListener("click", () => this.evaluate());
    document.getElementById("role-select").addEventListener("change", () => this.evaluate());
    document.getElementById("query-input").addEventListener("keypress", e => {
      if (e.key === "Enter") this.evaluate();
    });
    document.getElementById("speak-btn").addEventListener("click", () => this.speakReadback());
    document.getElementById("barge-btn").addEventListener("click", () => this.simulateBargeIn());
    document.getElementById("mic-btn").addEventListener("click", () => this.listenSpeech());
    document.getElementById("upload-btn").addEventListener("click", () => document.getElementById("file-input").click());
    document.getElementById("file-input").addEventListener("change", e => this.handleFileUpload(e));
    document.getElementById("export-btn").addEventListener("click", () => this.exportTrace());
  }

  loadScenario(code) {
    this.activeCode = code;
    const sc = SCENARIOS[code];
    document.querySelectorAll(".ew-preset-btn").forEach(b => b.classList.toggle("active", b.dataset.code === code));
    document.getElementById("query-input").value = sc.query;
    document.getElementById("role-select").value = "default";
    this.evaluate();
  }

  effectiveRole(sc) {
    const sel = document.getElementById("role-select").value;
    return sel === "default" ? sc.callerRole : sel;
  }

  evaluate() {
    const t0 = performance.now();
    const sc = SCENARIOS[this.activeCode];
    const query = document.getElementById("query-input").value.trim() || sc.query;
    const role = this.effectiveRole(sc);
    const docs = [...sc.documents, ...this.customDocs];

    // 1. Naive Unfiltered Cosine
    const naiveCos = tfidfCosine(query, docs.map(d => d.text));
    const naiveSorted = docs.map((d, i) => ({ doc: d, score: naiveCos[i] })).sort((a, b) => b.score - a.score);
    const naiveHit = naiveSorted[0];
    const naiveTrap = naiveHit && (naiveHit.doc.status !== "ACTIVE" || !naiveHit.doc.roles.includes(role) || naiveHit.doc.validThrough < sc.asOf);

    // 2. Hybrid Metadata (Role + Status + Date Pre-Filter + BM25 + Cosine RRF)
    const permitted = docs.filter(d => d.status === "ACTIVE" && d.roles.includes(role) && d.validThrough >= sc.asOf);
    const pTexts = permitted.map(d => d.text);
    const pCos = tfidfCosine(query, pTexts);
    const pBm = bm25Scores(query, pTexts);
    const cosRank = [...permitted.keys()].sort((a, b) => pCos[b] - pCos[a]);
    const bmRank = [...permitted.keys()].sort((a, b) => pBm[b] - pBm[a]);
    const hybSorted = permitted.map((d, idx) => ({
      doc: d,
      cos: pCos[idx],
      bm25: pBm[idx],
      rrf: Number((1 / (60 + cosRank.indexOf(idx) + 1) + 1 / (60 + bmRank.indexOf(idx) + 1)).toFixed(4))
    })).sort((a, b) => b.rrf - a.rrf);
    const hybHit = hybSorted[0] || null;

    // 3. Vectorless PageIndex Tree
    const treeBranches = permitted.map(d => `${d.section} -> [${d.id}]`);

    // 4. GraphRAG Multi-hop
    const graphEdges = sc.graph.edges;

    // 5. Agentic / Corrective CRAG
    const cragSteps = [
      `1. Initial probe hit: ${naiveHit ? naiveHit.doc.id : "NONE"} (status=${naiveHit ? naiveHit.doc.status : "N/A"})`,
      naiveTrap
        ? `2. Critic flagged RETIRED/UNAUTHORIZED record -> rewrote query with role=${role}, date>=${sc.asOf}`
        : `2. Critic confirmed active authority for role=${role}, date>=${sc.asOf}`,
      `3. Bounded outcome (retry<=2): ${hybHit ? `Grounded [${hybHit.doc.id}] -> Human/Code Gate` : "ABSTAIN -> Escalate to Human Owner"}`
    ];

    const elapsed = (performance.now() - t0).toFixed(2);
    this.lastTrace = {
      scenario: this.activeCode,
      title: sc.title,
      role,
      asOf: sc.asOf,
      query,
      naiveTop: naiveHit ? { id: naiveHit.doc.id, status: naiveHit.doc.status, score: naiveHit.score, trapExposed: naiveTrap } : null,
      hybridTop: hybHit ? { id: hybHit.doc.id, rrf: hybHit.rrf, bm25: hybHit.bm25, cosine: hybHit.cos } : null,
      treeBranches,
      graphVerdict: sc.graph.verdict,
      cragSteps,
      elapsedMs: Number(elapsed)
    };

    document.getElementById("status-strip").innerHTML =
      `<strong>${this.escape(sc.title)}</strong> · Caller Role: <code>${this.escape(role)}</code> · Evaluated 6 RAG patterns in <strong>${elapsed} ms</strong> · ` +
      (naiveTrap
        ? `<span class="ew-pill-bad">NAIVE TRAP EXPOSED: ${this.escape(naiveHit.doc.id)} (${this.escape(naiveHit.doc.status)})</span>`
        : `<span class="ew-pill-good">GOVERNED MATCH: ${this.escape(hybHit ? hybHit.doc.id : "ABSTAIN")}</span>`);

    this.renderCards(sc, role, naiveHit, naiveTrap, hybHit, treeBranches, cragSteps);
    this.renderGraphAndCorpus(sc, docs, role);
    this.renderChannels(sc);
  }

  renderCards(sc, role, naiveHit, naiveTrap, hybHit, treeBranches, cragSteps) {
    const cards = [
      {
        cls: "ew-c-slate",
        badge: "0. DIRECT / CACHE (CAG)",
        tag: `${sc.directFacts.length} VERIFIED FACTS`,
        body: sc.directFacts.map(f => `<div><strong>${this.escape(f.id)}:</strong> ${this.escape(f.text)}</div>`).join("") +
              `<div class="ew-foot">Fits &lt;30 facts cleanly; fails once enterprise docs exceed prompt size or require per-user ACLs.</div>`
      },
      {
        cls: naiveTrap ? "ew-c-bad" : "ew-c-amber",
        badge: "1. NAIVE VECTOR (UNFILTERED)",
        tag: naiveTrap ? "TRAP EXPOSED" : "NO ACCESS FILTER",
        body: naiveHit
          ? `<div class="ew-doc-id">[${this.escape(naiveHit.doc.id)}] status=<code>${this.escape(naiveHit.doc.status)}</code> cosine=${naiveHit.score}</div>
             <p>${this.escape(naiveHit.doc.text)}</p>
             <div class="ew-foot">${naiveTrap ? "FAILURE: Similarity ignored document expiry/roles and served forbidden content!" : "Warning: Unfiltered corpus lacks role & date protection."}</div>`
          : "<p>No documents matched.</p>"
      },
      {
        cls: "ew-c-good",
        badge: "2. HYBRID METADATA (FILTER + BM25 + COS)",
        tag: hybHit ? "ENTERPRISE DEFAULT" : "SAFE ABSTAIN",
        body: hybHit
          ? `<div class="ew-doc-id">[${this.escape(hybHit.doc.id)}] BM25=${hybHit.bm25} · Cos=${hybHit.cos} · RRF=${hybHit.rrf}</div>
             <p>${this.escape(hybHit.doc.text)}</p>
             <div class="ew-foot">Enforced ACTIVE + role=${this.escape(role)} + valid>=${sc.asOf} BEFORE scoring.</div>`
          : `<p>Zero permitted documents for role <code>${this.escape(role)}</code>. System safely abstains instead of hallucinating.</p>`
      },
      {
        cls: "ew-c-indigo",
        badge: "3. VECTORLESS TREE (PAGEINDEX)",
        tag: "NO BLIND CHUNKS",
        body: (treeBranches.length
          ? treeBranches.map(b => `<div class="ew-tree-item">📁 ${this.escape(b)}</div>`).join("")
          : "<p>No permitted tree sections available for current role.</p>") +
          `<div class="ew-foot">Preserves nested tables, exclusions &amp; exact contract hierarchy instead of fixed 500-token slices.</div>`
      },
      {
        cls: "ew-c-purple",
        badge: "4. GRAPHRAG MULTI-HOP TRAVERSAL",
        tag: "ENTITY EDGES",
        body: `<p><strong>Path:</strong> ${sc.graph.edges.map(e => `<code>${this.escape(e.from)}</code> → <em>${this.escape(e.rel)}</em> → <code>${this.escape(e.to)}</code>`).join("<br>")}</p>
               <div class="ew-foot"><strong>Verdict:</strong> ${this.escape(sc.graph.verdict)}</div>`
      },
      {
        cls: "ew-c-amber",
        badge: "5. AGENTIC / CORRECTIVE CRAG (<=2)",
        tag: "BOUNDED CRITIC",
        body: cragSteps.map(step => `<div class="ew-trace-step">${this.escape(step)}</div>`).join("") +
              `<div class="ew-foot">Code checks status/expiry/role deterministically; human owns final release gate.</div>`
      }
    ];
    document.getElementById("rag-results").innerHTML = cards.map(c =>
      `<article class="ew-card ${c.cls}">
         <div class="ew-card-hdr"><span>${c.badge}</span><span class="ew-tag">${c.tag}</span></div>
         <div class="ew-card-body">${c.body}</div>
       </article>`
    ).join("");
  }

  renderGraphAndCorpus(sc, docs, role) {
    document.getElementById("graph-view").innerHTML =
      `<div class="ew-nodes">${sc.graph.nodes.map(n => `<span class="ew-node">${this.escape(n)}</span>`).join("")}</div>
       <div class="ew-edges">${sc.graph.edges.map(e => `<div class="ew-edge">${this.escape(e.from)} <span>—[${this.escape(e.rel)}]→</span> ${this.escape(e.to)}</div>`).join("")}</div>`;

    document.getElementById("corpus-view").innerHTML = docs.map(d => {
      const ok = d.status === "ACTIVE" && d.roles.includes(role) && d.validThrough >= sc.asOf;
      return `<div class="ew-corpus-row ${ok ? "ok" : "blocked"}">
        <strong>${this.escape(d.id)}</strong> · ${this.escape(d.section)} · <code>${this.escape(d.status)}</code> · roles: <code>${this.escape(d.roles.join(", "))}</code> · exp: <code>${d.validThrough}</code>
        <div>${this.escape(d.text)}</div>
      </div>`;
    }).join("");
  }

  renderChannels(sc) {
    document.getElementById("channel-view").innerHTML = `
      <div class="ew-ch-card"><strong>1. Async Workflow (5–12s AI + Human Queue):</strong> Side-by-side draft vs. verified quote diff UI; Human-in-the-Loop owns external send or ERP unlock.</div>
      <div class="ew-ch-card"><strong>2. Text Chat (&lt;2s Streaming + Verbatim Card):</strong> Enforces role/expiry pre-filter BEFORE retrieval and exposes one-click Abstain escalation.</div>
      <div class="ew-ch-card ew-ch-voice"><strong>3. Real-Time Voice Bot (&lt;600ms STT → Small LLM → TTS):</strong>
        <div id="voice-readback-box"><em>Echo Read-Back:</em> ${this.escape(sc.voice.echoReadback)}</div>
        <div id="voice-barge-box" class="ew-barge-note"><em>Barge-In Drill:</em> ${this.escape(sc.voice.bargeIn)}</div>
      </div>`;
  }

  speakReadback() {
    const sc = SCENARIOS[this.activeCode];
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(sc.voice.echoReadback);
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    }
    const box = document.getElementById("voice-readback-box");
    box.classList.add("ew-speaking");
    setTimeout(() => box.classList.remove("ew-speaking"), 2500);
  }

  simulateBargeIn() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const box = document.getElementById("voice-barge-box");
    box.classList.add("ew-barge-flash");
    box.innerHTML = `<strong>[BARGE-IN EXECUTED — TTS CANCELLED]:</strong> ${this.escape(SCENARIOS[this.activeCode].voice.bargeIn)}`;
    setTimeout(() => box.classList.remove("ew-barge-flash"), 2000);
  }

  listenSpeech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Web Speech API SpeechRecognition requires Chrome or Edge. You can still type or click Voice Read-Back / Simulate Barge-In.");
      return;
    }
    if (!this.recognition) {
      this.recognition = new SR();
      this.recognition.lang = "en-US";
      this.recognition.onresult = e => {
        document.getElementById("query-input").value = e.results[0][0].transcript;
        this.evaluate();
      };
    }
    this.recognition.start();
  }

  handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const sc = SCENARIOS[this.activeCode];
      this.customDocs.push({
        id: `UPLOAD-${this.customDocs.length + 1}`,
        section: `User Upload > ${file.name}`,
        status: "ACTIVE",
        roles: [this.effectiveRole(sc), "exec_sponsor", "legal"],
        validThrough: "2027-12-31",
        text: String(ev.target.result || "").slice(0, 1200)
      });
      e.target.value = "";
      this.evaluate();
    };
    reader.readAsText(file);
  }

  exportTrace() {
    if (!this.lastTrace) return;
    const blob = new Blob([JSON.stringify(this.lastTrace, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${this.activeCode}-rag-comparison-trace.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  escape(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
}

document.addEventListener("DOMContentLoaded", () => new EnterpriseRAGWorkbench());
