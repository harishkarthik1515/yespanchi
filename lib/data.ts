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
  /** title defaults to "Why Choose {name}?" */
  comparison?: { title?: string; subtitle?: string; headers: [string, string, string]; rows: [string, string, string][] };
  roadmap?: { title: string; subtitle?: string; items: { label: string; text: string; now?: boolean }[]; note?: Item };
  useCases?: Item[];
  scenarios?: Item[];
  tech?: { label: string; text: string };
  faqs: { q: string; a: string }[];
};

export const products: Product[] = [
  {
    slug: 'yp-prakaar',
    name: 'YP-PRAKAAR',
    tag: 'Post-Quantum Security',
    short: 'Quantum-Safe Payment Security Platform',
    description:
      'A security and intelligence layer that adds standards-based post-quantum cryptography to existing payment infrastructure through APIs, with cryptographic agility built in. It protects financial transactions, payment gateways and enterprise payment workflows against quantum decryption threats, without rebuilding the systems you already run.',
    icon: 'shield',
    image: '/media/M1-yp-prakaar.webp',
    tags: ['NIST FIPS 203 (ML-KEM)', 'NIST FIPS 204 (ML-DSA)', 'Module-lattice cryptography', 'C++ / Rust cryptographic core', 'OpenSSL PQC engine'],
    overview: [
      'YP-PRAKAAR is an API-first middleware platform for BFSI payment infrastructure. It introduces quantum-resistant key establishment (ML-KEM) and digital signatures (ML-DSA-65) alongside your existing cryptography, so institutions can migrate in stages and retire vulnerable mechanisms as their ecosystem becomes ready. Financial institutions should not have to rebuild their payment infrastructure to become quantum safe.'
    ],
    highlight: {
      title: 'The Threat',
      body: 'A cryptographically relevant quantum computer is expected to break widely used public-key algorithms such as RSA and ECC. Adversaries can already capture encrypted data today and hold it for decryption later ("harvest now, decrypt later"). Financial data that must stay confidential for years is already exposed to this risk.'
    },
    pillars: {
      title: 'Core Capabilities',
      items: [
        { title: 'Key Manager', text: 'Generates ML-DSA-65 keys with a 90-day lifetime. Rotation is zero-downtime, with an overlap window and automatic deactivation of retired keys.' },
        { title: 'Payload Signer', text: 'Converts each transaction to a canonical form and signs it with ML-DSA. The signature binds the transaction ID, merchant, amount, currency, timestamp, routing information and encrypted payload.' },
        { title: 'Signature Verifier', text: 'Validates the 3,309-byte post-quantum signature before gateway dispatch and rejects any transaction whose protected fields were modified.' },
        { title: 'Tamper-Evident Audit Trail', text: 'Records a cryptographic reference for each transaction (transaction ID, key reference, signature, quantum-signed status) in a permissioned, tamper-evident trust layer.' }
      ]
    },
    features: [
      { title: 'Post-quantum key establishment (ML-KEM, FIPS 203) and digital signatures (ML-DSA, FIPS 204)' },
      { title: 'Hybrid architecture: classical and post-quantum mechanisms combined through key derivation, for incremental migration and compatibility with legacy systems' },
      { title: 'Transaction-level encryption with AES-256-GCM, plus separate signing for integrity and authenticity' },
      { title: 'API-first integration with no rewrite of business logic, including wrappers for Stripe, Razorpay, PayPal and Square' },
      { title: 'Cryptographic agility: change algorithms, parameters, certificates and policies without redesigning the payment system' },
      { title: 'Governed AI orchestration for risk assessment, fraud signal correlation, AML and sanctions evaluation, and anomaly detection' },
      { title: 'Mobile payment security with device binding, app integrity validation and step-up authentication' },
      { title: 'Deployment on cloud, private cloud, on-premises or hybrid infrastructure' }
    ],
    value: [
      { title: 'Lets you introduce post-quantum protection now, alongside existing infrastructure' },
      { title: 'Reduces migration risk by letting you test hybrid operation before full cutover' },
      { title: 'Lowers redesign cost and extends the life of your infrastructure' },
      { title: 'Uses NIST-standardized algorithms, giving a standards-based base for interoperability and security validation' },
      { title: 'Provides compliance and forensic evidence through a tamper-evident audit layer' }
    ],
    comparison: {
      title: 'Why YP-PRAKAAR?',
      headers: ['Criteria', 'Classical-only security', 'YP-PRAKAAR'],
      rows: [
        ['Key establishment', 'Relies on classical public-key mechanisms vulnerable to future quantum attacks', 'Hybrid classical + ML-KEM (FIPS 203)'],
        ['Digital signatures', 'RSA / ECDSA', 'ML-DSA-65 (FIPS 204)'],
        ['Long-lived data exposure', 'Captured traffic may be decryptable later', 'Encrypted with keys established using ML-KEM, which limits exposure to harvest-now-decrypt-later'],
        ['Transaction integrity', 'Depends on classical signatures', 'Signed with ML-DSA across protected fields'],
        ['Key lifecycle', 'Often manual or static rotation', 'Automated zero-downtime rotation, 90-day lifetime'],
        ['Algorithm change', 'Often requires redesign', 'Cryptographic agility: introduce, test, validate, expand, rotate, retire'],
        ['Migration', 'Infrastructure replacement', 'Incremental, through an API layer']
      ]
    },
    faqs: [
      { q: 'What is YP-PRAKAAR?', a: 'YP-PRAKAAR is a quantum-safe payment security platform from YesPanchi Tech Services. It adds NIST-standardized post-quantum cryptography to existing banking and payment systems through APIs. Banks, payment gateways and fintechs can protect transactions against future quantum attacks without replacing their current infrastructure.' },
      { q: 'What is "harvest now, decrypt later," and why does it matter for payments?', a: '"Harvest now, decrypt later" is an attack where adversaries capture encrypted data today and store it until a quantum computer can break it. Payment data often stays sensitive for years, so information protected with today’s RSA or ECC encryption may be exposed later. Migration needs to start before quantum computers arrive.' },
      { q: 'Does YP-PRAKAAR protect mobile payments?', a: 'Yes. YP-PRAKAAR extends security to the mobile endpoint with device identity binding, app integrity validation, secure sessions, risk-based step-up authentication, and detection of session hijacking and credential misuse. A quantum-safe backend is not enough if the device starting the transaction is compromised.' },
      { q: 'What is cryptographic agility, and why does it matter?', a: 'Cryptographic agility is the ability to change algorithms, key parameters, certificates and policies without redesigning your payment system. Standards and threats will keep evolving, so YP-PRAKAAR separates cryptography from business logic. Institutions can introduce, test, validate, expand, rotate and retire mechanisms with less disruption and lower redesign cost.' },
      { q: 'Do we need to replace our payment gateway or core banking system to use YP-PRAKAAR?', a: 'No. YP-PRAKAAR works as a security layer around existing payment workflows and does not replace gateways or banking systems. Existing applications adopt quantum-safe security through APIs, without rewriting their business logic.' }
    ]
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
      body: 'Enterprises are adopting AI in silos. Employees paste data into public AI tools, applications call models with unmanaged keys, and agents reach internal tools with broad authority. Three paths (browser, application and agent) run with no shared identity, policy or log. IBM’s Cost of a Data Breach Report 2025 found that 20% of organisations reported a breach tied to shadow AI, and that high shadow AI added about $670,000 to the average breach cost.'
    },
    pillars: {
      title: 'Five Components, One Platform',
      items: [
        { title: 'Enterprise AI Gateway', text: 'OpenAI-compatible access to configured model providers, with Virtual Keys, budgets, routing, caching and guardrails.' },
        { title: 'Browser AI Guard', text: 'Screens prompts, pasted text and files sent to monitored AI websites (ChatGPT, Claude, Gemini, Copilot, Perplexity, DeepSeek and more) from enrolled Windows and macOS laptops.' },
        { title: 'MCP Gateway', text: 'Catalog of approved tool servers, Tool Groups and per-user OAuth for model and agent tool use.' },
        { title: 'Prompt and Skills Repositories', text: 'Managed, versioned prompts and reusable instructions for employees.' },
        { title: 'Governance and Observability', text: 'Roles, audit logs, LLM, MCP and Prompt logs, dashboards and alert channels.' }
      ]
    },
    features: [
      { title: 'Centrally held provider keys; applications use Virtual Keys with expiry and optional IP allow-lists.' },
      { title: 'Guard Rules (regex, keywords, AI Bot, file scan) with four actions: Block, Warn, Redact or Audit.' },
      { title: 'Four-stage file inspection covering PDF, Word, Excel, PowerPoint, source code, archives, and images (OCR where an OCR model is available).' },
      { title: 'Browser controls: corporate-account enforcement, and blocking of paste, drag-and-drop, file upload and screenshots on selected AI sites.' },
      { title: 'Gateway guardrails on both input and output, including streamed responses.' },
      { title: 'Smart routing with fallbacks, circuit breaker and caching for resilience and lower cost.' },
      { title: 'Budgets and rate limits by provider, model, Virtual Key, team and user, checked on every request.' },
      { title: 'Separate, searchable Audit, LLM, MCP and Prompt logs, with risk scores, dashboards and exportable compliance packs.' }
    ],
    value: [
      { title: 'One control layer for all three AI paths: browser, application API and AI agents.' },
      { title: 'Moves keys, spend, tool access and evidence from ad hoc to centrally controlled.' },
      { title: 'Rules are tuned on real traffic (Warn and Audit first) before they block anyone.' },
      { title: 'Gives security teams records, not assertions, when auditors ask who sent what to which model.' },
      { title: 'Supports DPDP Act, GDPR, EU AI Act, ISO/IEC 42001 and NIST AI RMF programmes with controls and evidence (support, not certification).' }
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
      note: { title: 'In development', text: 'Runtime governance that checks each agent action against current policy at execution time. Self-healing agent recovery that detects a failed agent and moves its interrupted work to a compatible, healthy and permitted agent, with the governance check applied before work resumes, so a replacement never gains permissions the original lacked. Recovery runs through a controlled, audited workflow open to human review. Autonomy tiers, with human approval for critical actions.' }
    },
    useCases: [
      { title: 'Banking and financial services', text: 'Block card data, account and ID numbers in prompts; budgeted API access for internal tools.' },
      { title: 'FinTech', text: 'Rules for credentials, OTPs and payment PINs; key-level spend caps.' },
      { title: 'Insurance', text: 'Redact personal and health declaration fields; log model use by team.' },
      { title: 'Healthcare', text: 'Block uploads of clinical files to public AI tools; approved prompts only.' },
      { title: 'Technology and R&D', text: 'Protect source code, API keys and design documents; block personal AI accounts.' },
      { title: 'Automobile', text: 'Protect vehicle designs, component drawings and supplier pricing; rules for part numbers and project codenames; budgets and access per engineering team.' },
      { title: 'Manufacturing', text: 'Protect process parameters, quality records and customer specifications; approved models and tools per plant.' }
    ],
    scenarios: [
      { title: 'Stopping a leak', text: 'A user pastes a customer list into a public chat. Browser AI Guard recognises the pattern, applies the rule and records it with a risk score.' },
      { title: 'Controlling an application', text: 'A team’s service calls models through a Virtual Key with a monthly cap. Overspend is stopped instead of becoming an invoice surprise.' },
      { title: 'Scoping an agent', text: 'An assistant gets only read-only reporting tools. A request for a deployment tool is denied and logged.' }
    ],
    tech: {
      label: 'Standards and technologies',
      text: 'OpenAI-compatible API · Model Context Protocol (MCP) · OAuth (PKCE) · OWASP Top 10 for LLM Applications 2025 · NIST AI RMF · ISO/IEC 42001 · Docker and Kubernetes deployment'
    },
    faqs: [
      { q: 'What is YP-RAKSHA?', a: 'YP-RAKSHA is an enterprise AI gateway and governance platform from YesPanchi Tech Services. It puts employees, applications and AI agents under one control layer, with identity, policy, inline data protection, spend limits and audit logging managed from a single console and one OpenAI-compatible API.' },
      { q: 'Which AI websites does YP-RAKSHA monitor?', a: 'YP-RAKSHA monitors public AI sites including ChatGPT, Claude, Gemini, Copilot, Perplexity and DeepSeek, among others. It runs on enrolled Windows and macOS laptops through a desktop agent and browser extension. Coverage applies to monitored sites and enrolled devices only.' },
      { q: 'What actions can YP-RAKSHA take when it detects sensitive data?', a: 'YP-RAKSHA Guard Rules support four actions: Block, Warn, Redact and Audit. Block stops the submission, Warn alerts the user, Redact removes the sensitive value before sending, and Audit records the event without interrupting the user. Rules can use regex, keywords, AI Bot detection or file scanning.' },
      { q: 'What types of files can YP-RAKSHA inspect?', a: 'YP-RAKSHA inspects PDF, Word, Excel and PowerPoint files, source code, images and archives through a four-stage file inspection process. Image text is read with OCR where an OCR model is available. Browser controls can also block file uploads, paste, drag-and-drop and screenshots on selected AI sites.' },
      { q: 'Does YP-RAKSHA help with compliance?', a: 'Yes. YP-RAKSHA supports programmes aligned to the DPDP Act, GDPR, the EU AI Act, ISO/IEC 42001 and the NIST AI RMF by providing controls and evidence such as logs and exportable packs. It supports compliance work but does not certify an organization as compliant.' }
    ]
  },
  {
    slug: 'qsecura-pq-ssl',
    name: 'QSecura PQ-SSL',
    tag: 'Post-Quantum Security',
    short: 'Post-quantum security for your web traffic, inside your own trust boundary.',
    description:
      'QSecura adds NIST-standard post-quantum cryptography alongside the classical protection your systems already use, so data sent today stays protected once quantum computers arrive.',
    icon: 'shield',
    image: '/media/M1-qsecura.webp',
    logo: '/qsecura-shield.png',
    website: 'https://qsecura.com',
    tags: ['Built on NIST FIPS 203 (ML-KEM) key agreement', 'Hybrid classical + post-quantum TLS 1.3', 'Runs on your own servers, operated by your team', 'Your certificate, CA and PKI stay as they are'],
    overview: [
      'QSecura PQ-SSL brings post-quantum key agreement to the web servers you already run. It adds one layer to your existing stack. Your web servers, applications, network design, certificate and classical encryption all stay as they are.'
    ],
    highlight: {
      title: 'Data recorded today can be read later',
      body: 'Attackers can record encrypted traffic now and decrypt it once a cryptographically relevant quantum computer exists ("harvest now, decrypt later"). Data that must stay confidential for years, such as account histories, health records, identity data and contracts, needs post-quantum protection now.'
    },
    pillars: {
      title: 'How it works',
      items: [
        { title: 'Hybrid key agreement', text: 'ML-KEM (FIPS 203) runs next to the classical exchange and both feed one key, so the session stays protected against a quantum computer.' },
        { title: 'Only key agreement changes', text: 'Identity stays as it is, with the same certificate. AES encryption stays as it is. Key agreement is the step that harvest-now attacks target.' },
        { title: 'Inside your trust boundary', text: 'The QSecura gateway runs on your own server, so your traffic is decrypted on hardware you control and no external service sits in your traffic path.' },
        { title: 'Incremental rollout', text: 'Add it to your web servers one at a time, without rebuilding your applications or replacing your PKI.' }
      ]
    },
    features: [
      { title: 'NIST-standard cryptography', text: 'Built on FIPS 203 (ML-KEM) and the IETF specification for hybrid key agreement in TLS 1.3.' },
      { title: 'Two ways to run it', text: 'A standalone gateway with no agent and no outbound connection, or a portal-based deployment where a small agent checks in periodically with the YesPanchi control plane and carries none of your traffic.' },
      { title: 'Keep your certificate and PKI', text: 'Your website keeps the certificate it uses today, from Let’s Encrypt or one you upload. YesPanchi does not issue it.' },
      { title: 'Coverage across your servers', text: 'Protects the edge, the origin and internal services on every server where you run it.' },
      { title: 'Updates as standards change', text: 'In portal mode, your team chooses the key-agreement method and the agent puts it in place with no downtime for your web servers. A standalone gateway changes when your team installs an update.' },
      { title: 'Assessment and roadmap', text: 'The YesPanchi team maps the TLS settings on every endpoint and builds a migration roadmap with you, longest-lived data first.' }
    ],
    value: [
      { title: 'Protect long-lived data', text: 'Keep sensitive data confidential for years, not just today.' },
      { title: 'Know what is exposed', text: 'The assessment lists every endpoint, its TLS settings and the data it carries, so you know what to fix first.' },
      { title: 'Stay in control', text: 'Your team operates it on servers you own and patch.' },
      { title: 'Low-friction rollout', text: 'Pilot on a few connections, check performance on your own traffic, then migrate the rest.' },
      { title: 'Small, published cost', text: 'Published third-party measurements from a large cloud provider show about 80–150 µs more compute and about 1,600 bytes more data per new connection. These are not QSecura’s own measurements, and we recommend measuring on your own traffic during the pilot.' }
    ],
    useCases: [
      { title: 'Banking', text: 'Account histories, statements and net-banking sessions.' },
      { title: 'Payments and fintech', text: 'Card and payment data moving between partners.' },
      { title: 'Insurance', text: 'Policy, claims and underwriting files.' },
      { title: 'Government', text: 'Citizen records and identity data.' },
      { title: 'Healthcare', text: 'Patient records, lab results and prescriptions.' },
      { title: 'Enterprise SaaS and APIs', text: 'Customer data behind portals and partner APIs.' }
    ],
    tech: { label: 'Technology', text: 'NIST FIPS 203 (ML-KEM) · Hybrid post-quantum TLS 1.3 · Standalone or portal-based deployment' },
    faqs: [
      { q: 'What is QSecura PQ-SSL?', a: 'QSecura PQ-SSL is a post-quantum security product from YesPanchi that protects web traffic against future quantum computers. It adds NIST-standard post-quantum key agreement (ML-KEM) alongside the classical encryption your servers already use. It runs on your own servers, inside your own trust boundary.' },
      { q: 'What is hybrid post-quantum TLS?', a: 'Hybrid post-quantum TLS runs a classical key exchange and a post-quantum key exchange together, and both feed one shared secret. With QSecura PQ-SSL, ML-KEM runs next to the classical elliptic-curve exchange, so the session stays protected against a quantum computer. The approach follows the IETF specification for hybrid key agreement in TLS 1.3.' },
      { q: 'Why does my website need post-quantum protection today?', a: 'If your data must stay secret for years, traffic sent today may already be at risk. A simple test: if the time your data must stay confidential, plus the time you need to migrate, is longer than the time until a quantum computer arrives, your traffic today is exposed. Account histories, health records, identity data and contracts often meet that test.' },
      { q: 'Which industries need QSecura PQ-SSL most?', a: 'Industries whose data must stay secret for years: banking, payments and fintech, insurance, government, healthcare, and enterprise SaaS and APIs. In each, records such as statements, claims files, citizen identity data and patient records stay sensitive long after they are sent.' },
      { q: 'How does QSecura PQ-SSL protect against HNDL attacks?', a: 'QSecura PQ-SSL protects against HNDL by running hybrid post-quantum key agreement on your web servers. The session key comes from both a classical exchange and ML-KEM, so recorded traffic stays protected against a quantum computer. The gateway runs on your own server, and you can add it one server at a time without replacing your PKI or rebuilding your applications.' }
    ]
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
