// What the admin console can edit. Forms are generated from these definitions, so adding a field here
// is all it takes to make it editable. Shared by the server (reads) and the console (forms).
import type { InsightItem } from '@/lib/mock/insights';
import { insightTypes, topics } from '@/lib/mock/insights';
import type { Talk } from '@/lib/talks';
import { talkKinds } from '@/lib/talks';
import type { Role } from '@/lib/mock/careers';
import type { Leader } from '@/lib/mock/about';
import { clientSectorNames } from '@/lib/data';

/* ---------- Content types ---------- */
export type Insight = InsightItem & { id?: string; file?: string; featured?: boolean };
export type CmsTalk = Talk & { id?: string; highlight?: boolean; order?: number };
export type UpcomingEvent = { id?: string; title: string; date: string; time?: string; venue: string; summary: string; link?: string; image?: string };
export type CmsRole = Role & { id?: string; order?: number };
export type CmsLeader = Leader & { id?: string; order?: number };
export type GalleryItem = { id?: string; src: string; caption: string; event?: string; order?: number };
export type Client = { id?: string; name: string; sector: string; logo: string; order?: number };
export type Announcement = {
  id?: string; badge: string; message: string; linkText?: string; link?: string;
  newTab?: boolean; hidden?: boolean; start?: string; end?: string; order?: number;
};

/* ---------- Form definitions ---------- */
export type FieldType = 'text' | 'url' | 'textarea' | 'markdown' | 'date' | 'number' | 'select' | 'bool' | 'image' | 'images' | 'file' | 'list';
export type Field = { key: string; label: string; type: FieldType; options?: readonly string[]; required?: boolean; help?: string };
export type CollectionId = 'insights' | 'talks' | 'events' | 'roles' | 'gallery' | 'clients' | 'leadership' | 'announcements';

export type Section = {
  key: string;
  label: string;
  group: string;
  collection: CollectionId;
  /** Fixed values applied on save and used to filter the list (e.g. Blogs = insights with type "blogs"). */
  fixed?: Record<string, string>;
  /** Field whose slugified value becomes the document id for new entries. */
  slugFrom?: string;
  titleField: string;
  subtitle?: (d: Record<string, unknown>) => string;
  sort: { field: string; dir: 'asc' | 'desc' };
  fields: Field[];
};

const insightFields: Field[] = [
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'slug', label: 'URL slug', type: 'text', help: 'Lowercase words joined by hyphens. Left empty, it is made from the title.' },
  { key: 'date', label: 'Publish date', type: 'date', required: true },
  { key: 'topic', label: 'Topic', type: 'select', options: topics, required: true },
  { key: 'author', label: 'Author', type: 'text', required: true },
  { key: 'read', label: 'Reading time (minutes)', type: 'number' },
  { key: 'excerpt', label: 'Short summary', type: 'textarea', required: true, help: 'Shown on cards and in search results.' },
  { key: 'image', label: 'Cover image', type: 'image', required: true },
  { key: 'body', label: 'Article text', type: 'markdown', help: 'Blank line = new paragraph. "## " starts a heading, "- " starts a bullet. On a white paper this is the Overview.' },
  { key: 'takeaways', label: 'Key takeaways (white papers, one per line)', type: 'list' },
  { key: 'audience', label: 'Who it is for (white papers, one per line)', type: 'list' },
  { key: 'file', label: 'PDF download', type: 'file', help: 'Optional. Shown as a Download PDF button.' },
  { key: 'featured', label: 'Show on the home page (Trends and insights)', type: 'bool' }
];

const insightSection = (slug: InsightItem['type']): Section => ({
  key: slug,
  label: insightTypes.find((t) => t.slug === slug)!.title,
  group: 'Insights',
  collection: 'insights',
  fixed: { type: slug },
  slugFrom: 'title',
  titleField: 'title',
  subtitle: (d) => `${d.date ?? ''} · ${d.topic ?? ''}`,
  sort: { field: 'date', dir: 'desc' },
  fields: insightFields
});

export const sections: Section[] = [
  insightSection('newsletters'),
  insightSection('blogs'),
  insightSection('white-papers'),
  insightSection('case-studies'),
  {
    key: 'upcoming', label: 'Upcoming events', group: 'Events', collection: 'events', titleField: 'title',
    subtitle: (d) => `${d.date ?? ''} · ${d.venue ?? ''}`, sort: { field: 'date', dir: 'asc' },
    fields: [
      { key: 'title', label: 'Event title', type: 'text', required: true },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'time', label: 'Time', type: 'text', help: 'For example 10:00 to 13:00 IST' },
      { key: 'venue', label: 'Venue or "Online"', type: 'text', required: true },
      { key: 'summary', label: 'Summary', type: 'textarea', required: true },
      { key: 'link', label: 'Registration link', type: 'url' },
      { key: 'image', label: 'Image', type: 'image' }
    ]
  },
  {
    key: 'talks', label: 'Talks & appearances', group: 'Events', collection: 'talks', titleField: 'title',
    subtitle: (d) => `${d.kind ?? ''} · ${d.host ?? ''}`, sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'host', label: 'Host, venue or channel', type: 'text', required: true },
      { key: 'kind', label: 'Type', type: 'select', options: talkKinds, required: true },
      { key: 'year', label: 'Year', type: 'text' },
      { key: 'images', label: 'Photos', type: 'images', required: true, help: 'The first photo is the cover.' },
      { key: 'highlight', label: 'Show in Highlights (large cards)', type: 'bool' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  },
  {
    key: 'gallery', label: 'Photo gallery', group: 'Events', collection: 'gallery', titleField: 'caption',
    subtitle: (d) => String(d.event ?? ''), sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'src', label: 'Photo', type: 'image', required: true },
      { key: 'caption', label: 'Caption', type: 'text', required: true },
      { key: 'event', label: 'Event (groups photos)', type: 'text' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  },
  {
    key: 'roles', label: 'Open roles', group: 'Careers', collection: 'roles', slugFrom: 'title', titleField: 'title',
    subtitle: (d) => `${d.team ?? ''} · ${d.location ?? ''}`, sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'title', label: 'Role title', type: 'text', required: true },
      { key: 'slug', label: 'URL slug', type: 'text', help: 'Left empty, it is made from the title.' },
      { key: 'team', label: 'Team', type: 'text', required: true },
      { key: 'location', label: 'Location', type: 'text', required: true },
      { key: 'type', label: 'Employment type', type: 'text', required: true },
      { key: 'experience', label: 'Experience', type: 'text', required: true },
      { key: 'level', label: 'Level', type: 'select', options: ['Student', 'Early career', 'Experienced'], required: true },
      { key: 'about', label: 'About the role', type: 'textarea', required: true },
      { key: 'doing', label: 'What you will do (one per line)', type: 'list' },
      { key: 'lookingFor', label: 'What we look for (one per line)', type: 'list' },
      { key: 'niceToHave', label: 'Nice to have (one per line)', type: 'list' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  },
  {
    key: 'announcements', label: 'Announcement bar', group: 'Website', collection: 'announcements', titleField: 'message',
    subtitle: (d) => [d.hidden ? 'Hidden' : 'Shown', d.start && `from ${d.start}`, d.end && `until ${d.end}`].filter(Boolean).join(' · '),
    sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'badge', label: 'Badge text', type: 'text', required: true, help: 'A short word, for example New.' },
      { key: 'message', label: 'Message', type: 'text', required: true },
      { key: 'linkText', label: 'Link text', type: 'text', help: 'For example Explore QSecura PQ-SSL. Leave empty for no link.' },
      { key: 'link', label: 'Link URL', type: 'text', help: 'A page on this site such as /products/qsecura-pq-ssl, or a full https:// address.' },
      { key: 'newTab', label: 'Open the link in a new tab', type: 'bool' },
      { key: 'hidden', label: 'Hide from the website', type: 'bool' },
      { key: 'start', label: 'Show from (optional)', type: 'date' },
      { key: 'end', label: 'Show until (optional)', type: 'date', help: 'Shown through the end of this day.' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  },
  {
    key: 'leadership', label: 'Leadership', group: 'Website', collection: 'leadership', slugFrom: 'name', titleField: 'name',
    subtitle: (d) => String(d.role ?? ''), sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'role', label: 'Role', type: 'text', required: true, help: 'For example CTO – Chief Technical Officer' },
      { key: 'photo', label: 'Photo', type: 'image', help: 'Portrait, about 4:5. Left empty, the card shows initials.' },
      { key: 'linkedin', label: 'LinkedIn profile', type: 'url' },
      { key: 'bio', label: 'Bio', type: 'textarea', required: true },
      { key: 'highlights', label: 'Highlights (one per line)', type: 'list' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  },
  {
    key: 'clients', label: 'Client logos', group: 'Website', collection: 'clients', titleField: 'name',
    subtitle: (d) => String(d.sector ?? ''), sort: { field: 'order', dir: 'asc' },
    fields: [
      { key: 'name', label: 'Client name', type: 'text', required: true, help: 'Used as the logo alt text.' },
      { key: 'sector', label: 'Sector (row on the website)', type: 'select', options: clientSectorNames, required: true },
      { key: 'logo', label: 'Logo', type: 'image', required: true, help: 'PNG or SVG with a transparent or white background works best.' },
      { key: 'order', label: 'Order (smaller shows first)', type: 'number' }
    ]
  }
];

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 80);
