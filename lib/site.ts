export const SITE = {
  name: 'YesPanchi',
  legalName: 'YesPanchi Tech Services Pvt. Ltd.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yespanchi.com',
  tagline: 'Quantum-Safe Security and AI Governance',
  description:
    'YesPanchi Tech Services, Chennai: cybersecurity, VAPT, ISO 27001 & PCI-DSS audits, post-quantum security (QSecura PQ-SSL), YP-RAKSHA continuous protection, and YP-PRAKAAR enterprise AI governance.',
  founded: '2021',
  locality: 'Chennai',
  region: 'Tamil Nadu',
  country: 'IN',
  address: 'IITMRP – Block C, X6RV+57R, Kanagam, Tharamani, Chennai',
  email: 'hello@yespanchi.com',
  phone: '+91 98401 02079',
  whatsapp: '919840102079',
  hours: 'Mon - Sat, 9:30 AM – 6:30 PM IST',
  social: {
    x: 'https://x.com/YesPanchiTech',
    linkedin: 'https://www.linkedin.com/company/yespanchi'
  }
} as const;

export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString();
