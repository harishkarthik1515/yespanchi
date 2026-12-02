/* Real contact details from the company’s provided content: phone, email, office and hours. */
export const contactInfo = [
  { icon: 'phone', title: 'Phone', lines: ['+91 98401 02079'], note: 'Call us anytime', action: { label: 'Call Now', href: 'tel:+919840102079' } },
  { icon: 'mail', title: 'Email', lines: ['hello@yespanchi.com'], note: 'Send us a message', action: { label: 'Send Email', href: 'mailto:hello@yespanchi.com' } },
  { icon: 'pin', title: 'Office', lines: ['IITMRP – Block C, X6RV+57R, Kanagam, Tharamani, Chennai'], note: 'Visit our primary office', action: { label: 'Get Directions', href: 'https://www.google.com/maps/dir/?api=1&destination=X6RV%2B57R+Tharamani+Chennai' } },
  { icon: 'clock', title: 'Working Hours', lines: ['Mon - Sat 9.30 - 18.30'], note: '', action: { label: 'Schedule Meeting', href: '/contact?topic=assessment#form' } }
] as const;

export const nextSteps = [
  { title: 'We read it', text: 'A senior consultant, not a bot, reviews your message within one business day.' },
  { title: '30-minute call', text: 'We understand your systems, regulators and timelines. No sales script.' },
  { title: 'Written proposal', text: 'Scope, timeline and a fixed price within 3 working days. No obligation.' }
];

export const contactFaqs = [
  { q: 'How can I contact YesPanchi for business enquiries?', a: 'You can contact YesPanchi through our website contact form, official email address hello@yespanchi.com or call +91 98401 02079 for business and technology-related enquiries.' },
  { q: 'How can I request a cybersecurity consultation?', a: 'Submit your cybersecurity requirements through our contact form. Our team will help you explore suitable security assessments and protection solutions.' },
  { q: 'Do you sign an NDA before we share details?', a: 'Always. We can sign your NDA or send our mutual NDA within the same day.' },
  { q: 'Do you work outside Chennai?', a: 'Yes, we work with clients across India, United Arab Emirates, Sri Lanka, United States, Philippines and Indonesia. Most engagements are remote; on-site visits are available.' },
  { q: 'How can I enquire about Post-Quantum Cryptography solutions?', a: 'Contact YesPanchi to explore Post-Quantum Cryptography, quantum-safe security solutions and strategies for preparing your organization against emerging quantum threats.' }
];
