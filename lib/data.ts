/**
 * Site content.
 * Items marked SAMPLE are placeholder/dummy content for the prototype  
 * replace with real copy before launch.
 */
import type { IconName } from '@/components/Icon';

/* ---------------- Products ---------------- */
export type Product = {
  slug: string;
  name: string;
  tag: string;
  short: string;
  description: string;
  icon: IconName;
  builtFor: string[];
  /** Product's own website, linked from its detail page (e.g. qsecura.com). */
  website?: string;
  logo?: string;
  coreTechnologies?: string[];
  overview?: string[];
  challenge?: { title: string; lead: string; body: string };
  pillars?: { title: string; text: string }[];
  workflow?: { title: string; text: string }[];
  keyFeatures?: { title: string; text: string }[];
  businessValue?: { title: string; text: string }[];
  useCases?: { industry: string; text: string }[];
  techStack?: string;
  comparisonTable?: { headers: [string, string, string]; rows: [string, string, string][] };
  ctaLine?: string;
};

export const products: Product[] = [
  {
    slug: 'yp-prakaar',
    name: 'YP-PRAKAAR',
    tag: 'Enterprise AI & Governance',
    short: 'Enterprise intelligence, governed and trusted',
    description:
      'YP-PRAKAAR is YesPanchi’s product for enterprise AI and governance, bringing AI agents, models and decisions under one trusted, auditable layer.',
    icon: 'ai',
    builtFor: ['Enterprise IT & platform engineering teams', 'Security & governance teams', 'Multi-agent AI operations'],
    coreTechnologies: [
      'OpenAI-compatible AI gateway',
      'Model Context Protocol (MCP) integration',
      'Distributed worker-pool architecture',
      'OpenTelemetry (OTLP) observability',
      'Grafana, New Relic, and Honeycomb integrations'
    ],
    overview: [
      'YP-PRAKAAR is a centralized operating layer for managing enterprise AI models, autonomous agents, tools, and workflows. It helps organizations reduce fragmented AI deployments by providing a common control plane for model access, agent coordination, usage policies, operational monitoring, and governance.',
      'Designed for enterprise IT, security, and platform engineering teams, YP-PRAKAAR supports AI adoption across departments while improving visibility, cost accountability, and operational resilience.'
    ],
    challenge: {
      title: 'The Enterprise AI Challenge',
      lead: 'From Fragmented AI to Unified Intelligence',
      body: 'Organizations increasingly deploy AI across customer support, finance, healthcare, legal, human resources, operations, and cybersecurity. Without centralized oversight, these deployments can create disconnected systems, inconsistent access controls, unpredictable costs, limited visibility, and operational dependencies. YP-PRAKAAR addresses these challenges through a unified AI gateway and governance layer that brings models, agents, and enterprise workflows under centralized management.'
    },
    pillars: [
      { title: 'CONNECT: Unified AI Access', text: 'Integrate multiple LLM providers, manage AI agents, and connect enterprise tools through a common API and centralized routing layer.' },
      { title: 'CONTROL: Access and Cost Management', text: 'Apply virtual API keys, team-level budgets, usage policies, identity integration, and token consumption tracking to improve governance and financial accountability.' },
      { title: 'GOVERN: Visibility and Policy Enforcement', text: 'Centralize audit logging, access policies, distributed tracing, and AI traffic oversight to support enterprise governance and responsible AI adoption.' },
      { title: 'RECOVER: Operational Resilience', text: 'Use automated failure detection, execution-state analysis, dependency mapping, and recovery workflows to improve AI service continuity when agents or model providers fail.' }
    ],
    workflow: [
      { title: 'Detect Failures', text: 'Monitor system telemetry and execution status to identify failed or unresponsive agents.' },
      { title: 'Analyze Execution History', text: 'Review available logs, task context, and execution state to understand the failure.' },
      { title: 'Map Dependencies', text: 'Identify connected tools, APIs, databases, and workflow dependencies.' },
      { title: 'Reconstruct Task State', text: 'Determine completed actions, pending steps, and available recovery context.' },
      { title: 'Initiate Recovery', text: 'Route work to a suitable replacement agent or recovery workflow, subject to configured policies and safeguards.' }
    ],
    keyFeatures: [
      { title: 'Unified AI Gateway', text: 'Centralized access to 23+ LLM providers through an OpenAI-compatible API.' },
      { title: 'Multi-Agent Orchestration', text: 'Manage AI agents, tools, and enterprise workflows through a shared operating layer.' },
      { title: 'MCP Integration', text: 'Support Model Context Protocol connectivity for integrating compatible AI tools and services.' },
      { title: 'Agent Recovery', text: 'Structured failure detection and recovery workflows to improve service resilience.' },
      { title: 'Enterprise Governance', text: 'Centralized access controls, audit logging, policy enforcement, and usage oversight.' },
      { title: 'AI Cost Optimization', text: 'Virtual keys, budget controls, token analytics, and usage monitoring.' },
      { title: 'Observability and Tracing', text: 'Integrations with OpenTelemetry-based monitoring and observability platforms.' },
      { title: 'YP-PRAKAAR Edge', text: 'A desktop routing approach designed to bring supported AI application traffic under centralized enterprise oversight.' },
      { title: 'Scalable Architecture', text: 'Worker-pool processing, load balancing, and caching capabilities designed for enterprise workloads.' }
    ],
    businessValue: [
      { title: 'Simplify Enterprise AI', text: 'Reduce the complexity of managing multiple AI providers, models, agents, and integrations.' },
      { title: 'Strengthen AI Governance', text: 'Improve visibility into AI usage and apply consistent access, cost, and operational policies.' },
      { title: 'Improve Business Continuity', text: 'Support recovery from model-provider disruptions and agent execution failures through configurable resilience mechanisms.' },
      { title: 'Control AI Expenditure', text: 'Track consumption and allocate budgets across teams, applications, and business units.' },
      { title: 'Support Responsible AI Adoption', text: 'Establish a stronger foundation for security, accountability, and centralized AI oversight across the organization.' }
    ],
    useCases: [
      { industry: 'Banking & Financial Services', text: 'AI-assisted loan processing, fraud investigation, risk analysis, and regulatory reporting.' },
      { industry: 'FinTech & Digital Payments', text: 'Digital lending workflows, payment operations, merchant risk analysis, and customer support automation.' },
      { industry: 'Healthcare', text: 'Clinical workflow assistance, patient scheduling, healthcare documentation, and research support.' },
      { industry: 'Cybersecurity & Security Operations', text: 'Threat intelligence analysis, SIEM investigation, incident response assistance, and security workflow automation.' },
      { industry: 'Manufacturing & Industry 4.0', text: 'Predictive maintenance, production planning, quality inspection, and smart-factory workflows.' },
      { industry: 'Insurance & InsurTech', text: 'Claims processing, underwriting assistance, fraud analysis, and policy servicing.' },
      { industry: 'Government & Public Sector', text: 'Citizen service automation, document processing, application workflows, and administrative support.' },
      { industry: 'Logistics & Supply Chain', text: 'Fleet coordination, route optimization, shipment tracking, and warehouse workflow automation.' }
    ],
    techStack: 'OpenAI-compatible APIs · Large Language Models (LLMs) · Model Context Protocol (MCP) · Agent Orchestration · OpenTelemetry (OTLP) · Grafana · New Relic · Honeycomb · Worker-Pool Architecture',
    ctaLine: 'Bring AI models, agents, tools, and workflows into one governed operating environment with YP-PRAKAAR.'
  },
  {
    // [CONFIRM scope] per content doc D2
    slug: 'yp-raksha',
    name: 'YP-RAKSHA',
    tag: 'AI Governance',
    short: 'Protection that never switches off',
    description:
      'YP-RAKSHA is YesPanchi’s cybersecurity product for continuous protection, helping teams detect risk early, respond quickly and stay compliant.',
    icon: 'shield',
    builtFor: ['Banks & financial institutions', 'Government & public sector', 'Enterprise security & compliance teams'],
    coreTechnologies: [
      'Continuous vulnerability and exposure tracking',
      'Risk dashboard for leadership',
      'Compliance mapping (ISO 27001, PCI DSS, RBI)',
      'Incident and evidence management',
      'Role-based access and audit trail'
    ],
    overview: [
      'YP-RAKSHA brings vulnerability findings, risk scores, compliance controls and incidents into one place, so security teams always know where they stand rather than finding out at audit time.',
      'Leadership gets a clear risk view, auditors get evidence on demand, and engineers get a prioritised list of what to fix next.'
    ],
    challenge: {
      title: 'The Challenge',
      lead: 'Security that only happens before an audit',
      body: 'Most organisations test once a year, fix what they can, and lose sight of their exposure in between. New systems, vendors and releases add risk every week. YP-RAKSHA keeps protection running all year, with findings, controls and evidence kept current.'
    },
    pillars: [
      { title: 'Detect', text: 'Track vulnerabilities and exposure across applications, networks and cloud continuously, not once a year.' },
      { title: 'Prioritise', text: 'Score risk by business impact so teams fix what matters first, with a dashboard leadership can read.' },
      { title: 'Comply', text: 'Map controls and findings to ISO 27001, PCI DSS and RBI requirements, with evidence ready for auditors.' },
      { title: 'Respond', text: 'Manage incidents and their evidence in one place, with role-based access and a full audit trail.' }
    ],
    keyFeatures: [
      { title: 'Continuous Exposure Tracking', text: 'An always-current view of vulnerabilities and exposed assets.' },
      { title: 'Leadership Risk Dashboard', text: 'Risk in business terms for boards and executives.' },
      { title: 'Compliance Mapping', text: 'Controls mapped to ISO 27001, PCI DSS and RBI expectations.' },
      { title: 'Incident & Evidence Management', text: 'Incidents, actions and evidence tracked together.' },
      { title: 'Role-Based Access & Audit Trail', text: 'Every change recorded, every user scoped to their role.' }
    ],
    businessValue: [
      { title: 'Know Your Risk Every Day', text: 'Replace point-in-time reports with a live view of your security posture.' },
      { title: 'Stay Audit-Ready', text: 'Keep evidence, policies and checklists current all year, not only before an audit.' },
      { title: 'Respond Faster', text: 'Detect issues early and close them before they become incidents.' }
    ],
    useCases: [
      { industry: 'Banking & Financial Services', text: 'Continuous VAPT tracking and RBI-aligned compliance evidence.' },
      { industry: 'FinTech & Digital Payments', text: 'PCI DSS readiness across fast-changing payment stacks.' },
      { industry: 'Government & Public Sector', text: 'Exposure tracking and incident management for citizen-facing systems.' },
      { industry: 'Enterprise IT', text: 'ISO 27001 control monitoring and audit trails across business units.' }
    ],
    techStack: 'Vulnerability and exposure tracking · Risk scoring · Compliance mapping (ISO 27001, PCI DSS, RBI) · Incident management · Role-based access control · Audit logging',
    ctaLine: 'Keep protection running all year with YP-RAKSHA.'
  },
  {
    slug: 'qsecura-pq-ssl',
    name: 'QSecura PQ-SSL',
    tag: 'Post-Quantum Security',
    short: 'Quantum-safe security for websites, web apps and mobile platforms',
    description:
      'QSecura PQ-SSL protects your connections with post-quantum cryptography built on NIST standards, so data sent today stays private tomorrow.',
    icon: 'shield',
    logo: '/qsecura-shield.png',
    website: 'https://qsecura.com',
    builtFor: ['Websites & web applications', 'Mobile platforms', 'Enterprises preparing for quantum-era threats'],
    // SAMPLE: detail copy below is drafted from the product summary; confirm with the QSecura team before launch.
    coreTechnologies: ['NIST post-quantum cryptography (ML-KEM, ML-DSA)', 'Hybrid classical + post-quantum TLS', 'Quantum-safe certificates', 'Web, API and mobile app support'],
    overview: [
      'QSecura PQ-SSL brings post-quantum cryptography to the connections your customers use every day: websites, web apps, APIs and mobile apps.',
      'It pairs today’s trusted encryption with NIST-standard post-quantum algorithms, so traffic stays protected against current attackers and against the quantum computers of tomorrow.'
    ],
    challenge: {
      title: 'The challenge',
      lead: 'Data stolen today can be decrypted tomorrow.',
      body: 'Attackers are already recording encrypted traffic to break later with quantum computers ("harvest now, decrypt later"). Anything with a long shelf life, such as financial, health, identity or government data, is at risk now, not in ten years.'
    },
    pillars: [
      { title: 'Quantum-safe key exchange', text: 'Session keys are agreed with NIST post-quantum algorithms, so recorded traffic cannot be decrypted later.' },
      { title: 'Hybrid by design', text: 'Classical and post-quantum cryptography run together, keeping compatibility with today’s browsers and devices.' },
      { title: 'Quantum-safe certificates', text: 'Certificates and signatures built to resist quantum attacks, for websites and APIs.' },
      { title: 'Simple deployment', text: 'Rolls out across websites, web apps and mobile platforms without rebuilding your applications.' }
    ],
    keyFeatures: [
      { title: 'NIST-standard algorithms', text: 'Built on the post-quantum standards published by NIST.' },
      { title: 'Websites and web apps', text: 'Quantum-safe HTTPS for public sites and customer portals.' },
      { title: 'Mobile platforms', text: 'Protects the traffic between mobile apps and your back end.' },
      { title: 'APIs and integrations', text: 'Secures service-to-service and partner API connections.' },
      { title: 'Crypto agility', text: 'Swap algorithms as standards evolve without re-engineering.' },
      { title: 'Expert support', text: 'Guidance from the YesPanchi post-quantum team through rollout.' }
    ],
    businessValue: [
      { title: 'Protect long-lived data', text: 'Keep customer and business data confidential for years, not just today.' },
      { title: 'Get ahead of regulation', text: 'Prepare for post-quantum requirements from regulators and auditors early.' },
      { title: 'Keep customer trust', text: 'Show customers their data is protected with next-generation security.' },
      { title: 'Low-friction rollout', text: 'Adopt quantum-safe security without disrupting existing systems.' }
    ],
    useCases: [
      { industry: 'Banking & Payments', text: 'Quantum-safe connections for internet banking, UPI and payment gateways.' },
      { industry: 'Government & Public Sector', text: 'Protect citizen portals and the long-lived records behind them.' },
      { industry: 'Healthcare', text: 'Keep patient data private across portals and mobile apps.' },
      { industry: 'E-commerce', text: 'Secure checkout and customer accounts against future decryption.' },
      { industry: 'Enterprise IT', text: 'Protect internal apps, APIs and partner integrations.' },
      { industry: 'Telecom & SaaS', text: 'Quantum-safe transport for high-volume customer traffic.' }
    ],
    techStack: 'NIST post-quantum cryptography (ML-KEM, ML-DSA) · Hybrid TLS · Quantum-safe certificates · Web, API and mobile support',
    ctaLine: 'Start protecting today’s data from tomorrow’s quantum threats with QSecura PQ-SSL.'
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

/* Partners: from the 2025 company brochure and supplied material. */
export const groupCompanies = [
  { name: 'Kriscon Global', logo: '/partners/kriscon-global.png' },
  { name: 'PaRiSu Charitable and Educational Trust', logo: '/partners/parisu-trust.png' },
  { name: 'C-Suite Academy', logo: '/partners/c-suite-academy.png' }
];
/* Signed MoUs, newest first. Add a new entry here and it renders on /events/mous in the same layout. */
export type Mou = {
  date: string; partner: string; partnerLogo: string; headline: string; tags: string[];
  summaryTitle: string; summary: string[]; focus: string[]; collaborators: string[];
  photos: { src: string; alt: string }[];
  /** scan of the signed MoU, shown with an "Open full high-res image" link */
  document?: string;
  quote: string; source: string; link: string;
};
export const mous: Mou[] = [
  {
    date: '2026-08-14',
    partner: 'IITM C-DOT Samgnya Technologies Foundation',
    partnerLogo: '/mous/iitm-cdot-samgnya-logo.png',
    headline: 'YesPanchi Tech Services and IITM C-DOT Samgnya Technologies Foundation Sign MoU',
    tags: ['Quantum Technologies', 'Cybersecurity', 'Research', 'Innovation', 'Technology Collaboration'],
    summaryTitle: 'A Partnership Built for What Comes Next',
    summary: [
      'YesPanchi Tech Services Pvt. Ltd. is pleased to announce its Memorandum of Understanding (MoU) with IITM C-DOT Samgnya Technologies Foundation, marking a collaborative effort to advance Quantum Technologies, Cybersecurity, Research, Innovation, and Capacity Building.',
      'This partnership reflects a shared commitment to strengthening technological capabilities, fostering research-led innovation, and building a future-ready technology ecosystem.'
    ],
    focus: ['Quantum Tech', 'Cybersecurity', 'Research & R&D', 'Tech Innovation', 'Capacity Building', 'Knowledge Sharing'],
    collaborators: ['Panchi S', 'Sai Srikanth J', 'Kumar M S', 'Ravindra Barlingay', 'Venkata Sudhakar Guduru', 'Ramya Raman', 'Puvaneswaran M'],
    photos: [
      { src: '/mous/iitm-cdot-samgnya-1.jpg', alt: 'YesPanchi and IITM C-DOT Samgnya teams at the MoU signing' },
      { src: '/mous/iitm-cdot-samgnya-2.jpg', alt: 'MoU handover between YesPanchi and IITM C-DOT Samgnya' },
      { src: '/mous/iitm-cdot-samgnya-3.jpg', alt: 'Handshake after signing the MoU' }
    ],
    quote: 'We are excited about the journey ahead and the opportunities this partnership will create for research, innovation, and technological advancement.',
    source: 'Official YesPanchi Portal & LinkedIn',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7494296705430081536'
  }
];
export const collaborations = [
  { partner: 'CyberFIT', text: 'YesPanchi and CyberFIT join hands to provide secure data erasure services.', image: '/gallery/yespanchi-and-cyberfit-join-hands-to-provide-secure-data-erasure-services.jpg' }
];

export const values = [
  { title: 'Integrity', text: 'We do what we say, and we tell clients the truth about their risk.' },
  { title: 'Clarity', text: 'Clear answers, not jargon, for leaders who need to make decisions.' },
  { title: 'Craftsmanship', text: 'Careful, thorough work in every test, audit and product we ship.' },
  { title: 'Continuous learning', text: "Security keeps moving, so we keep learning, from today’s systems to the quantum era." }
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
    { name: 'MoUs & Collaborations', sub: 'Institutional & research tie-ups', href: '/events/mous', icon: 'hands' as IconName },
    { name: 'Photo Gallery', sub: 'Event snapshots & community', href: '/events/gallery', icon: 'photo' as IconName }
  ]
};
