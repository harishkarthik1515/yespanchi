// Server-side content reads. Uses Firestore Lite with the public web config (public read rules), so content
// works as soon as the web keys are set. Falls back to the built-in content when Firebase is not configured,
// a read fails, or a collection is still empty.
import { cache } from 'react';
import { getApps, initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore/lite';
import { firebaseConfig, firebaseConfigured } from '@/lib/firebase/config';
import { seed } from '@/lib/cms-seed';
import { clientSectorNames } from '@/lib/data';
import {
  type Announcement, type Client, type CmsLeader, type CmsRole, type CmsTalk, type CollectionId, type GalleryItem, type Insight, type UpcomingEvent
} from '@/lib/cms-schema';

const db = () => getFirestore(getApps()[0] ?? initializeApp(firebaseConfig));

const read = cache(async (name: CollectionId): Promise<Record<string, unknown>[] | null> => {
  if (!firebaseConfigured) return null;
  try {
    const snap = await getDocs(collection(db(), name));
    return snap.empty ? null : snap.docs.map((d) => ({ ...d.data(), id: d.id }));
  } catch (e) {
    console.error(`[cms] reading "${name}" failed, serving built-in content`, e);
    return null;
  }
});

const byOrder = <T extends { order?: number }>(a: T, b: T) => (a.order ?? 999) - (b.order ?? 999);

export const getInsights = cache(async (): Promise<Insight[]> => {
  // Newsletters, blogs, white papers and case studies share one collection, so the built-in content
  // is kept per type until that type has its own entries in Firestore.
  const stored = ((await read('insights')) as Insight[] | null) ?? [];
  const storedTypes = new Set(stored.map((i) => i.type));
  const rows = [...stored, ...seed.insights.filter((i) => !storedTypes.has(i.type))];
  return rows
    .map((i) => ({ ...i, slug: i.slug || i.id || '', image: i.image || '/media/insights.jpg', read: Number(i.read) || 5, author: i.author || 'YesPanchi team' }))
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const getTalks = cache(async (): Promise<CmsTalk[]> =>
  (((await read('talks')) as CmsTalk[] | null) ?? seed.talks).filter((t) => t.images?.length).sort(byOrder));

/** Upcoming only (today or later), soonest first. */
export const getEvents = cache(async (): Promise<UpcomingEvent[]> => {
  const today = new Date().toISOString().slice(0, 10);
  return (((await read('events')) as UpcomingEvent[] | null) ?? seed.events).filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
});

export const getRoles = cache(async (): Promise<CmsRole[]> =>
  (((await read('roles')) as CmsRole[] | null) ?? seed.roles)
    .map((r) => ({ ...r, slug: r.slug || r.id || '', doing: r.doing ?? [], lookingFor: r.lookingFor ?? [], niceToHave: r.niceToHave ?? [] }))
    .sort(byOrder));

export const getLeadership = cache(async (): Promise<CmsLeader[]> =>
  (((await read('leadership')) as CmsLeader[] | null) ?? seed.leadership)
    .map((l) => ({ ...l, photo: l.photo ?? '', linkedin: l.linkedin ?? '', highlights: l.highlights ?? [] }))
    .sort(byOrder));

export const getGallery = cache(async (): Promise<GalleryItem[]> => (((await read('gallery')) as GalleryItem[] | null) ?? seed.gallery).sort(byOrder));

/** Client logos grouped into sector rows, in the console's sector order; empty sectors are left out. */
export const getClientSectors = cache(async () => {
  const list = (((await read('clients')) as Client[] | null) ?? seed.clients).filter((c) => c.logo).sort(byOrder);
  const names = Array.from(new Set([...clientSectorNames, ...list.map((c) => c.sector)]));
  return names.map((sector) => ({ sector, clients: list.filter((c) => c.sector === sector) })).filter((s) => s.clients.length);
});

/** Announcement-bar messages that are not hidden and inside their optional date window (India time), in order. */
export const getAnnouncements = cache(async (): Promise<Announcement[]> => {
  const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
  return (((await read('announcements')) as Announcement[] | null) ?? seed.announcements)
    .filter((a) => a.message && !a.hidden && (!a.start || a.start <= today) && (!a.end || a.end >= today))
    .sort(byOrder);
});
