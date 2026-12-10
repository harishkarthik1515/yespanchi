// The website's built-in content. Served whenever Firebase is not configured or a collection is still empty,
// and offered in the console as "Import current website content" so editing starts from what is live today.
import { insightItems } from '@/lib/mock/insights';
import { highlights, talks } from '@/lib/talks';
import { roles } from '@/lib/mock/careers';
import { gallery } from '@/lib/gallery';
import { clients } from '@/lib/data';
import { leadership } from '@/lib/mock/about';
import type { Announcement, Client, CmsLeader, CmsRole, CmsTalk, GalleryItem, Insight, UpcomingEvent } from '@/lib/cms-schema';

const HOME_PICKS = ['technology-outlook-2026', 'dpdp-act-ai-agents', 'pqc-readiness-bfsi'];

export const seed = {
  insights: insightItems.map((i): Insight => ({ ...i, featured: HOME_PICKS.includes(i.slug) })),
  talks: [...highlights.map((t) => ({ ...t, highlight: true })), ...talks].map((t, n): CmsTalk => ({ ...t, order: n })),
  events: [] as UpcomingEvent[],
  roles: roles.map((r, n): CmsRole => ({ ...r, order: n })),
  gallery: gallery.map((g, n): GalleryItem => ({ ...g, order: n })),
  clients: clients.map((c, n): Client => ({ ...c, order: n })),
  leadership: leadership.map((l, n): CmsLeader => ({ ...l, order: n })),
  // shortcut: the second and third messages are drafted from existing site content until the final copy is shared
  announcements: [
    { badge: 'New', message: 'QSecura PQ-SSL is live. Quantum-safe security for websites, web apps and mobile platforms.', linkText: 'Explore QSecura PQ-SSL', link: '/products/qsecura-pq-ssl' },
    { badge: 'Free', message: 'Is your website quantum-safe? Run our free PQC checker.', linkText: 'Check your website now', link: 'https://yespanchi.qsecura.com/', newTab: true },
    { badge: 'Product', message: 'YP-RAKSHA brings employees, applications and AI agents under one AI governance layer.', linkText: 'Explore YP-RAKSHA', link: '/products/yp-raksha' }
  ].map((a, n): Announcement => ({ ...a, order: n }))
};
