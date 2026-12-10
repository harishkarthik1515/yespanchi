export const SITE = {
  name: 'YesPanchi',
  legalName: 'YesPanchi Tech Services Pvt. Ltd.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yespanchi.com',
  tagline: 'Quantum-Safe Security and AI Governance',
  description:
    'YesPanchi Tech Services, Chennai: cybersecurity, VAPT, ISO 27001 & PCI-DSS audits, post-quantum security (QSecura PQ-SSL), YP-RAKSHA enterprise AI governance, and YP-PRAKAAR quantum-secure payments.',
  founded: '2021',
  locality: 'Chennai',
  region: 'Tamil Nadu',
  country: 'IN',
  address: 'C-504, 5th Floor, C Block, IIT Madras Research Park, Kanagam, Tharamani, Chennai',
  /** Google Maps listing for the office (Get directions / Open in Maps). */
  mapUrl: 'https://maps.app.goo.gl/9gY92jqcYrxFSVM86',
  email: 'hello@yespanchi.com',
  phone: '+91 98401 02079',
  whatsapp: '919840102079',
  social: {
    x: 'https://x.com/YesPanchiTech',
    linkedin: 'https://www.linkedin.com/company/yespanchi'
  }
} as const;

/** One WhatsApp link everywhere: same number and pre-filled message. */
export const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi YesPanchi, I would like to know more about your security services.')}`;

export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString();
