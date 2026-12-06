/**
 * Site content.
 * Items marked SAMPLE are placeholder/dummy content for the prototype  
 * replace with real copy before launch.
 */
import type { IconName } from '@/components/Icon';

/* ---------------- Products ---------------- */
type Item = { title: string; text?: string };
/* One product page = these numbered sections, in this order; optional ones are skipped and the rest renumber. */
export type Product = {
  slug: string;
  name: string;
  /** Category, e.g. "AI Governance". */
  tag: string;
  /** Subtitle under the name. */
  short: string;
  /** Short description for cards and menus. */
  description: string;
  icon: IconName;
  /** Product logo artwork shown in section 1. */
  image?: string;
  /** Product's own website, linked from its detail page (e.g. qsecura.com). */
  website?: string;
  logo?: string;
  tags: string[];
  tagline?: string;
  overview: string[];
  highlight: { title: string; body: string };
  pillars: { title: string; subtitle?: string; items: Item[] };
  features: Item[];
  value: Item[];
  comparison?: { subtitle: string; headers: [string, string, string]; rows: [string, string, string][] };
  roadmap?: { title: string; subtitle?: string; items: { label: string; text: string; now?: boolean }[]; note?: Item };
  useCases: Item[];
  scenarios?: Item[];
  tech: { label: string; text: string };
};

export const products: Product[] = [
  {
    slug: 'yp-prakaar',
    name: 'YP-PRAKAAR',
    tag: 'Post-Quantum Security',
    short: 'Quantum-Secure Payment Gateway & Post-Quantum Cryptography (PQC)',
    description:
      'Quantum-secure payment layer and cryptographic agility engine utilizing post-quantum cryptography (PQC) to shield financial transactions, payment gateways, and enterprise ledgers against quantum decryption threats today and in the quantum era.',
    icon: 'shield',
    image: '/media/M1-yp-prakaar.webp',
    tags: ['NIST FIPS 204 (ML-DSA-65)', 'NIST FIPS 203 (ML-KEM)', 'Module Learning With Errors (MLWE)', 'C++ / Rust Cryptographic Core'],
    overview: [
      'YP-PRAKAAR is the quantum-secure payment gateway wrapper and cryptographic agility engine engineered to protect enterprise payment channels, digital banking, and financial transactions. Operating on lattice-based mathematics (Module Learning With Errors), YP-PRAKAAR replaces vulnerable RSA-2048 and ECDSA-256 signatures with NIST-standardized FIPS 204 (ML-DSA-65) post-quantum signatures.'
    ],
    highlight: {
      title: 'The $7.4 Trillion Quantum Threat',
      body: 'Quantum computers utilizing Shor’s Algorithm can break RSA-2048 in under 8 hours and ECDSA-256 in under 1 hour. Adversaries actively conduct "Harvest Now, Decrypt Later" (HNDL) attacks—recording encrypted financial transactions today to decrypt them once quantum hardware reaches scale.'
    },
    pillars: {
      title: 'Operating Layer Pillars',
      subtitle: 'Connect · Control · Govern · Recover',
      items: [
        { title: 'Key Manager', text: 'FIPS 204 ML-DSA-65 key generation, 90-day TTL, and zero-downtime rotation with automatic deactivation' },
        { title: 'Payload Signer', text: 'Constructs canonical JSON payloads and applies ML-DSA sign(sk, msg) for unforgeable transaction integrity' },
        { title: 'Signature Verifier', text: 'Validates 3,309-byte post-quantum signatures before gateway dispatch, instantly dropping tampered transactions' },
        { title: 'Immutable Audit Trail', text: 'Cryptographically stamps every transaction (amount, txn_id, key_id, sig_hex, quantum_signed: true)' }
      ]
    },
    features: [
      { title: 'NIST FIPS 204 (ML-DSA-65) Post-Quantum Digital Signatures', text: 'Lattice-based Module Learning With Errors math' },
      { title: 'NIST FIPS 203 (ML-KEM) Quantum-Resistant Key Exchange', text: 'Resistant against Shor’s Algorithm attacks' },
      { title: 'Transparent Payment Gateway Wrapper', text: 'Seamless drop-in integration over Stripe, Razorpay, PayPal & Square' },
      { title: 'Zero-Downtime Key Manager & Rotation Engine', text: 'Automated FIPS 204 key generation, 90-day TTL & overlap window' },
      { title: 'Immutable Cryptographic Audit Stamping', text: 'Generates 3,309-byte signed payload stamps for 100% ledger integrity' },
      { title: 'Regulatory Compliance Readiness', text: 'PCI-DSS 4.x PQC, NIST SP 800-208, EU NIS2 & CBDC integration roadmap' }
    ],
    value: [
      { title: 'Shields $7.4 Trillion in daily payment volume from immediate Harvest Now, Decrypt Later attacks' },
      { title: 'Transparent drop-in wrapper over existing gateways (Stripe, Razorpay, PayPal, Square) with zero API rewrite' },
      { title: 'Pre-built compliance readiness for PCI-DSS 4.x PQC guidance, NIST SP 800-208 & EU NIS2 mandates' },
      { title: 'Continuous operational security with automated background zero-downtime key rotation' }
    ],
    comparison: {
      subtitle: 'See how we compare to conventional solutions',
      headers: ['Criteria', 'Classical Encryption (TLS / SWIFT / VISA)', 'YP-PRAKAAR Post-Quantum Gateway'],
      rows: [
        ['Key Exchange Algorithm', 'RSA-2048 (Integer Factoring)', 'ML-KEM / FIPS 203 (Module LWE)'],
        ['Digital Signature Algorithm', 'ECDSA-256 (Discrete Log)', 'ML-DSA-65 / FIPS 204 (Module LWE)'],
        ['Harvest Now, Decrypt Later', 'Vulnerable to retrospective payload decryption', 'Immune: Payloads signed with 3,309-byte lattice signatures'],
        ['Key Lifecycle Management', 'Manual or static SSL/TLS rotation', 'Automated zero-downtime key rotation with 90-day TTL'],
        ['Compliance Mandates', 'Fails upcoming PCI-DSS 4.x PQC rules', 'Compliant with NIST SP 800-208, EU NIS2 & CBDC ready']
      ]
    },
    roadmap: {
      title: 'Industry Roadmap',
      items: [
        { label: '2024', text: 'NIST officially publishes FIPS 204 (ML-DSA) standard for post-quantum digital signatures.' },
        { label: '2026 (NOW)', text: 'PCI-DSS 4.x guidance on Post-Quantum Cryptography expected, driving mandatory updates.', now: true },
        { label: '2029', text: 'Early quantum threat window opens based on IBM, Google & NIST industry estimates.' },
        { label: '2035', text: 'Full cryptographic harvest risk materializes, compromising all legacy RSA & ECDSA secure communications.' }
      ]
    },
    useCases: [
      { title: 'Digital Payment Gateways & FinTech Platforms (Stripe, Razorpay, PayPal, Square)' },
      { title: 'Banking, SWIFT & Cross-Border Payment Channels' },
      { title: 'Central Bank Digital Currencies (CBDC) & Enterprise Blockchain Ledgers' },
      { title: 'E-Commerce & High-Value Merchant Checkout Portals' },
      { title: 'Financial Services & Treasury Transaction Authorization Engines' }
    ],
    tech: {
      label: 'Technologies Utilized',
      text: 'NIST FIPS 204 (ML-DSA-65) · NIST FIPS 203 (ML-KEM) · Module Learning With Errors (MLWE) · C++ / Rust Cryptographic Core · Stripe / Razorpay / PayPal API Wrappers · OpenSSL PQC Engine'
    }
  },
  {
    slug: 'yp-raksha',
    name: 'YP-RAKSHA',
    tag: 'AI Governance',
    short: 'Real-time AI Governance, Screening & Hazard Audit',
    description:
      'An enterprise AI gateway and governance platform that brings employees, applications and AI agents under one control layer, with identity, policy, inline data protection, spend limits and audit logging from a single console.',
    icon: 'ai',
    image: '/media/M1-yp-raksha.webp',
    tags: ['Enterprise AI Gateway', 'Browser AI Guard', 'MCP Gateway', 'Audit & Observability'],
    tagline: 'Connect · Control · Govern · Recover',
    overview: [
      'YP-RAKSHA, from YesPanchi Tech Services, is an enterprise AI gateway and governance platform: one OpenAI-compatible API, one web console, one control layer. Administrators connect model providers, create users and credentials, write policy and watch usage from one place. Employees use an approved Prompt Repository or are screened by Browser AI Guard on public AI sites, and AI agents reach only the tools they are approved to use.'
    ],
    highlight: {
      title: 'The problem',
      body: 'Enterprises are adopting AI in silos. Employees paste data into public AI tools, applications call models with unmanaged keys, and agents reach internal tools with broad authority. Three paths (browser, application and agent) run with no shared identity, policy or log. IBM’s Cost of a Data Breach Report 2025 found that 20% of organisations reported a breach tied to shadow AI, adding about $670,000 to the average breach cost where shadow AI was high.'
    },
    pillars: {
      title: 'Five Components, One Platform',
      subtitle: 'Connect · Control · Govern · Recover',
      items: [
        { title: 'Enterprise AI Gateway', text: 'OpenAI-compatible access to configured model providers, with Virtual Keys, budgets, routing, caching and guardrails' },
        { title: 'Browser AI Guard', text: 'Screens prompts, pasted text and files sent to monitored AI websites (ChatGPT, Claude, Gemini, Copilot, Perplexity, DeepSeek and more) from enrolled laptops' },
        { title: 'MCP Gateway', text: 'Catalog of approved tool servers, Tool Groups and per-user OAuth for model and agent tool use' },
        { title: 'Prompt and Skills Repositories', text: 'Managed, versioned prompts and reusable instructions for employees' },
        { title: 'Governance and Observability', text: 'Roles, audit logs, LLM, MCP and Prompt logs, dashboards and alert channels' }
      ]
    },
    features: [
      { title: 'Centrally held provider keys; applications use Virtual Keys with expiry and IP allow-lists' },
      { title: 'Guard Rules (regex, keywords, AI Bot, file scan) with four actions: Allow, Warn, Redact or Block' },
      { title: 'Four-stage file inspection covering PDF, Word, Excel, PowerPoint, source code, images (OCR) and archives' },
      { title: 'Browser controls: corporate-account enforcement, and blocking of paste, drag-and-drop, file upload and screenshots on selected AI sites' },
      { title: 'Gateway guardrails on both input and output, including streamed responses' },
      { title: 'Smart routing with fallbacks, circuit breaker and caching for resilience and lower cost' },
      { title: 'Budgets and rate limits by provider, model, team and user, checked on every request' },
      { title: 'Separate, searchable Audit, LLM, MCP and Prompt logs, with risk scores, dashboards and exportable compliance packs' }
    ],
    value: [
      { title: 'One control layer for all three AI paths: browser, application API and AI agents' },
      { title: 'Moves keys, spend, tool access and evidence from ad hoc to centrally controlled' },
      { title: 'Rules are tuned on real traffic (Warn and Audit first) before they block anyone' },
      { title: 'Gives security teams records, not assertions, when auditors ask who sent what to which model' },
      { title: 'Supports DPDP Act, GDPR, EU AI Act, ISO/IEC 42001 and NIST AI RMF programmes with controls and evidence (support, not certification)' }
    ],
    comparison: {
      subtitle: 'Traditional AI setup vs. YP-RAKSHA',
      headers: ['Concern', 'Without a control layer', 'With YP-RAKSHA'],
      rows: [
        ['Provider credentials', 'Keys in application code and chat', 'Keys held centrally; apps use Virtual Keys'],
        ['Employee AI use', 'Unseen and unmanaged', 'Screened on monitored sites; logged with risk score'],
        ['Spend', 'Visible on the invoice, late', 'Budgets and rate limits checked per request'],
        ['Tool access', 'Whatever the agent is wired to', 'Exact tools assigned by group; denials logged'],
        ['Evidence', 'Assembled by hand after an incident', 'Searchable logs and exportable packs']
      ]
    },
    roadmap: {
      title: 'Adoption Roadmap',
      subtitle: 'Visibility first, then warnings, then blocks.',
      items: [
        { label: 'Phase 1 – Discover', text: 'Connect providers, create Virtual Keys, import users, turn on logging.' },
        { label: 'Phase 2 – Observe', text: 'Pilot Browser AI Guard in one department with Warn and Audit rules.' },
        { label: 'Phase 3 – Enforce', text: 'Move tuned rules to Block and Redact; enable browser controls.' },
        { label: 'Phase 4 – Extend', text: 'Add MCP tools, budgets by team and reporting to management.' }
      ],
      // In-development features live only here, never in the feature list.
      note: { title: 'On our roadmap (In development)', text: 'Runtime governance that checks each agent action at execution time; self-healing agent recovery that detects a failed agent and deploys a replacement with the same permissions; autonomy tiers with human approval for critical actions.' }
    },
    useCases: [
      { title: 'Banking and financial services', text: 'Block card data, account and ID numbers in prompts; budgeted API access for internal tools' },
      { title: 'FinTech', text: 'Rules for credentials, OTPs and payment PINs; key-level spend caps' },
      { title: 'Insurance', text: 'Redact personal and health declaration fields; log model use by team' },
      { title: 'Healthcare', text: 'Block uploads of clinical files to public AI tools; approved prompts only' },
      { title: 'Technology and R&D', text: 'Protect source code, API keys and design documents; block personal AI accounts' },
      { title: 'Manufacturing and automobile', text: 'Protect designs, process parameters and supplier pricing; approved models and tools per plant or team' }
    ],
    scenarios: [
      { title: 'Stopping a leak', text: 'A user pastes a customer list into a public chat. Browser AI Guard recognises the pattern, applies the rule and records it with a risk score.' },
      { title: 'Controlling an application', text: 'A team’s service calls models through a Virtual Key with a monthly cap. Overspend is stopped instead of becoming an invoice surprise.' },
      { title: 'Scoping an agent', text: 'An assistant gets only read-only reporting tools. A request for a deployment tool is denied and logged.' }
    ],
    tech: {
      label: 'Standards and technologies',
      text: 'OpenAI-compatible API · Model Context Protocol (MCP) · OAuth (PKCE) · OWASP Top 10 for LLM Applications 2025 · NIST AI RMF · ISO/IEC 42001 · Docker and Kubernetes deployment'
    }
  },
  {
    slug: 'qsecura-pq-ssl',
    name: 'QSecura PQ-SSL',
    tag: 'Post-Quantum Security',
    short: 'Quantum-safe security for websites, web apps and mobile platforms',
    description:
      'QSecura PQ-SSL protects your connections with post-quantum cryptography built on NIST standards, so data sent today stays private tomorrow.',
    icon: 'shield',
    image: '/media/M1-qsecura.webp',
    logo: '/qsecura-shield.png',
    website: 'https://qsecura.com',
    // SAMPLE: detail copy below is drafted from the product summary; confirm with the QSecura team before launch.
    tags: ['NIST post-quantum cryptography (ML-KEM, ML-DSA)', 'Hybrid classical + post-quantum TLS', 'Quantum-safe certificates', 'Web, API and mobile app support'],
    overview: [
      'QSecura PQ-SSL brings post-quantum cryptography to the connections your customers use every day: websites, web apps, APIs and mobile apps.',
      'It pairs today’s trusted encryption with NIST-standard post-quantum algorithms, so traffic stays protected against current attackers and against the quantum computers of tomorrow.'
    ],
    highlight: {
      title: 'Data stolen today can be decrypted tomorrow.',
      body: 'Attackers are already recording encrypted traffic to break later with quantum computers ("harvest now, decrypt later"). Anything with a long shelf life, such as financial, health, identity or government data, is at risk now, not in ten years.'
    },
    pillars: {
      title: 'How it works',
      items: [
        { title: 'Quantum-safe key exchange', text: 'Session keys are agreed with NIST post-quantum algorithms, so recorded traffic cannot be decrypted later.' },
        { title: 'Hybrid by design', text: 'Classical and post-quantum cryptography run together, keeping compatibility with today’s browsers and devices.' },
        { title: 'Quantum-safe certificates', text: 'Certificates and signatures built to resist quantum attacks, for websites and APIs.' },
        { title: 'Simple deployment', text: 'Rolls out across websites, web apps and mobile platforms without rebuilding your applications.' }
      ]
    },
    features: [
      { title: 'NIST-standard algorithms', text: 'Built on the post-quantum standards published by NIST.' },
      { title: 'Websites and web apps', text: 'Quantum-safe HTTPS for public sites and customer portals.' },
      { title: 'Mobile platforms', text: 'Protects the traffic between mobile apps and your back end.' },
      { title: 'APIs and integrations', text: 'Secures service-to-service and partner API connections.' },
      { title: 'Crypto agility', text: 'Swap algorithms as standards evolve without re-engineering.' },
      { title: 'Expert support', text: 'Guidance from the YesPanchi post-quantum team through rollout.' }
    ],
    value: [
      { title: 'Protect long-lived data', text: 'Keep customer and business data confidential for years, not just today.' },
      { title: 'Get ahead of regulation', text: 'Prepare for post-quantum requirements from regulators and auditors early.' },
      { title: 'Keep customer trust', text: 'Show customers their data is protected with next-generation security.' },
      { title: 'Low-friction rollout', text: 'Adopt quantum-safe security without disrupting existing systems.' }
    ],
    useCases: [
      { title: 'Banking & Payments', text: 'Quantum-safe connections for internet banking, UPI and payment gateways.' },
      { title: 'Government & Public Sector', text: 'Protect citizen portals and the long-lived records behind them.' },
      { title: 'Healthcare', text: 'Keep patient data private across portals and mobile apps.' },
      { title: 'E-commerce', text: 'Secure checkout and customer accounts against future decryption.' },
      { title: 'Enterprise IT', text: 'Protect internal apps, APIs and partner integrations.' },
      { title: 'Telecom & SaaS', text: 'Quantum-safe transport for high-volume customer traffic.' }
    ],
    tech: { label: 'Technology stack', text: 'NIST post-quantum cryptography (ML-KEM, ML-DSA) · Hybrid TLS · Quantum-safe certificates · Web, API and mobile support' }
  }
];

/* ---------------- Events (SAMPLE) ---------------- */
export type EventItem = {
  slug: string;
  title: string;
  date: string; // ISO
  city: string;
  venue: string;
  type: 'Conference' | 'Workshop' | 'Webinar' | 'Summit';
  summary: string;
  agenda: string[];
};

export const events: EventItem[] = [
  { slug: 'quantum-safe-india-summit-2026', title: 'Quantum-Safe India Summit 2026', date: '2026-12-04', city: 'Chennai', venue: 'IITM Research Park', type: 'Summit', summary: 'Leaders from banking, government and tech on preparing India for post-quantum security.', agenda: ['Keynote: the quantum clock', 'Panel: PQC in payments', 'Live demo: YP-PRAKAAR', 'Networking'] },
  { slug: 'vapt-masterclass-nov-2026', title: 'VAPT Masterclass', date: '2026-11-20', city: 'Online', venue: 'Zoom', type: 'Webinar', summary: 'A practical walkthrough of a real-world penetration test, from scope to report.', agenda: ['Scoping a test', 'Live exploitation', 'Writing a great report', 'Q&A'] },
  { slug: 'ai-governance-roundtable-2026', title: 'AI Governance Roundtable', date: '2026-11-12', city: 'Bengaluru', venue: 'Partner venue', type: 'Workshop', summary: 'Board members and CXOs on governing AI responsibly.', agenda: ['AI risk landscape', 'AI Guardrails walkthrough', 'Roundtable discussion'] },
  { slug: 'cyber-resilience-conclave-2026', title: 'Cyber Resilience Conclave', date: '2026-08-22', city: 'Chennai', venue: 'Hotel venue', type: 'Conference', summary: 'Incident response, cyber insurance and resilience for growing enterprises.', agenda: ['Opening keynote', 'Incident tabletop', 'Insurer panel'] },
  { slug: 'women-in-cyber-meetup-2026', title: 'Women in Cyber Meetup', date: '2026-06-14', city: 'Chennai', venue: 'IITM Research Park', type: 'Workshop', summary: 'Mentoring and career conversations for women in security.', agenda: ['Fireside chat', 'Mentoring circles', 'Networking'] }
];

export const gallery = [ // SAMPLE captions
  'Quantum-Safe Summit, keynote', 'VAPT lab session', 'MoU signing', 'Women in Cyber meetup', 'Student hackathon', 'Award ceremony', 'AI governance roundtable', 'Training graduation', 'Team at IITM Research Park'
];

/* ---------------- Shared ---------------- */
/* Client logos, grouped into one moving row per sector. Editable in the admin console (Client logos). */
export const clientSectorNames = ['Banking & finance', 'Government, education & research', 'Technology, industry & skills'];
export const clients: { name: string; sector: string; logo: string }[] = [
  { name: 'NPST', sector: 'Banking & finance', logo: '/clients/npst.png' },
  { name: 'REC', sector: 'Banking & finance', logo: '/clients/rec.png' },
  { name: 'Tamil Nadu Government', sector: 'Government, education & research', logo: '/clients/tn-government.png' },
  { name: 'Tamil Nadu Police', sector: 'Government, education & research', logo: '/clients/tn-police.png' },
  { name: 'Voltech', sector: 'Technology, industry & skills', logo: '/clients/voltech.png' },
  { name: 'Innoventory Solutions', sector: 'Technology, industry & skills', logo: '/clients/innoventory-solutions.png' },
  { name: 'Global Software Solutions', sector: 'Technology, industry & skills', logo: '/clients/global-software-solutions.png' },
  { name: 'SysMan', sector: 'Technology, industry & skills', logo: '/clients/sysman.png' },
  { name: 'Odyssey', sector: 'Technology, industry & skills', logo: '/clients/odyssey.png' },
  { name: 'CPS', sector: 'Technology, industry & skills', logo: '/clients/cps.png' },
  { name: 'Skills Da', sector: 'Technology, industry & skills', logo: '/clients/skills-da.png' },
  { name: 'Nasscom Foundation', sector: 'Technology, industry & skills', logo: '/clients/nasscom-foundation.png' },
  { name: 'Muthu Softlabs', sector: 'Technology, industry & skills', logo: '/clients/muthu-softlabs.png' },
  { name: 'V Connect Management Services', sector: 'Technology, industry & skills', logo: '/clients/v-connect.png' }
];

/* Stats band used further down the home page and on the About page */
export const stats = [
  // shortcut: year only until the exact founding date is confirmed; then put the date in value
  { value: '2021', label: 'Founded', note: 'Chennai, India' },
  { value: '3', label: 'Proprietary products', note: 'YP-PRAKAAR, YP-RAKSHA, QSecura PQ-SSL' },
  { value: '14+', label: 'Clients across government & enterprise', note: 'Logos in the clientele strip on the home page' },
  { value: '12', label: 'Industries served', note: 'Government, enterprise & startups' }
];

export const awards = [
  { title: 'FICCI Start-Up STARS', by: 'FICCI', year: '2022', image: '/gallery/ficci-start-up-stars-awards-2022.jpg' },
  { title: 'Visionary Woman Leader', by: 'Redington, Microsoft & Check Point', year: '2023', image: '/gallery/visionary-woman-leader-award-from-redington-microsoft-and-check-point-software.jpg' },
  { title: 'Best Speaker of the Year', by: 'ISACA Chennai', year: '2022', image: '/gallery/best-speaker-of-the-year-award-2022-by-isaca-chennai.jpg' },
  { title: 'Professional of the Year', by: 'MSME India', year: '2021', image: '/gallery/professional-of-the-year-2021-by-msme-india-business-awards.jpg' },
  { title: 'Promising Start-Up of the Year', by: "Indian Achievers' Award", year: '2021', image: '/gallery/promising-start-up-for-the-year-2021-by-indian-achievers-award.jpg' },
  { title: 'Woman Business Leader of the Year', by: 'Women Entrepreneur India', year: '2021', image: '/gallery/woman-business-leader-of-the-year-2021-by-women-entrepreneur-india-magazine.jpg' }
];

export const whyUs = [
  { title: 'Proven Expertise', text: 'Delivering cybersecurity, enterprise technology, and digital transformation solutions tailored to evolving business needs across industries.' },
  { title: 'Innovation-Driven', text: 'Advancing AI security, intelligent automation, and quantum-ready solutions to address emerging threats and future-proof enterprise operations.' },
  { title: 'A Partner You Can Trust', text: 'Supporting government organizations, enterprises, and startups with security-first strategies, ethical innovation, and a commitment to accountability.' }
];

export const readinessChecks = [
  'Multi-factor authentication on all critical systems',
  'VAPT completed in the last 12 months',
  'Documented, tested incident response plan',
  'ISO 27001 / PCI-DSS compliance in place',
  'Post-quantum readiness plan for encryption'
];

export const faqs = [
  { q: "What services does YesPanchi offer?", a: "YesPanchi offers a range of technology services, including:\n• Cybersecurity and Cyber Defense\n• Vulnerability Assessment and Penetration Testing (VAPT)\n• Security Audits and Compliance\n• Post-Quantum Cryptography Solutions\n• AI Development and Automation\n• AI Governance and Security\n• Enterprise Technology Consulting" },
  { q: "Where is YesPanchi located?", a: "YesPanchi is headquartered in Chennai, Tamil Nadu, India, with its presence at IIT Madras Research Park, supporting technology innovation and enterprise solutions." },
  { q: "Does YesPanchi provide AI governance and AI security solutions?", a: "Yes. YesPanchi focuses on AI security and governance solutions designed to help organizations manage AI-related risks, establish responsible AI practices, monitor AI agent activities and strengthen security controls across AI-driven workflows." },
  { q: "Which industries does YesPanchi serve?", a: "YesPanchi provides technology and cybersecurity solutions for industries including:\n• Enterprise and Startup Ecosystems\n• Manufacturing\n• Information Technology\n• Government and Public Sector\n• FinTech and Payment Systems\n• Banking and Financial Services" },
  { q: "How can YesPanchi help organizations adopt Post-Quantum Cryptography?", a: "YesPanchi helps organizations explore quantum-safe security through cryptographic readiness, Post-Quantum SSL solutions, quantum security technologies, migration planning and enterprise integration." }
];

/* ---------------- Navigation ---------------- */
export const nav = {
  products: products.map((p) => ({ name: p.name, sub: p.short, href: `/products/${p.slug}`, icon: p.icon, external: false })),
  events: [
    { name: 'Events & Conferences', sub: 'Upcoming & past sessions', href: '/events', icon: 'cal' as IconName },
    { name: 'Photo Gallery', sub: 'Event snapshots & community', href: '/events/gallery', icon: 'photo' as IconName }
  ]
};
