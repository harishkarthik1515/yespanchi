import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';

/**
 * Careers resume upload: the public form posts a file here, we check it, then upload it to Cloudinary
 * server-side so the API secret never reaches the browser. Returns the file URL for the application.
 */
const MAX_RESUME_MB = 4; // Vercel caps function request bodies at 4.5 MB

// Extension -> magic bytes the file must start with, so a renamed executable is rejected.
const TYPES: Record<string, number[][]> = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  doc: [[0xd0, 0xcf, 0x11, 0xe0]],
  docx: [[0x50, 0x4b, 0x03, 0x04]],
  jpg: [[0xff, 0xd8, 0xff]],
  jpeg: [[0xff, 0xd8, 0xff]],
  png: [[0x89, 0x50, 0x4e, 0x47]]
};

export async function POST(req: Request) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? '';
  const apiKey = process.env.CLOUDINARY_API_KEY ?? '';
  const apiSecret = process.env.CLOUDINARY_API_SECRET ?? '';
  if (!cloudName || !apiKey || !apiSecret || apiSecret.startsWith('YOUR_')) {
    return NextResponse.json({ error: 'Uploads are not configured.' }, { status: 501 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });
  if (file.size > MAX_RESUME_MB * 1024 * 1024) return NextResponse.json({ error: `File is larger than ${MAX_RESUME_MB} MB.` }, { status: 413 });

  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const ok = TYPES[ext]?.some((sig) => sig.every((b, i) => head[i] === b));
  if (!ok) return NextResponse.json({ error: 'Please upload a PDF, Word document or JPG/PNG image.' }, { status: 415 });

  // shortcut: no rate limit on this public endpoint; add one (e.g. per-IP) if abuse shows up in Cloudinary usage
  const params = { folder: 'yespanchi/resumes', timestamp: Math.floor(Date.now() / 1000) };
  const toSign = Object.entries(params).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('&');
  const body = new FormData();
  // raw keeps the original file (Cloudinary blocks PDF delivery on the image pipeline by default)
  body.append('file', file, `resume.${ext}`);
  body.append('api_key', apiKey);
  body.append('timestamp', String(params.timestamp));
  body.append('folder', params.folder);
  body.append('signature', createHash('sha1').update(toSign + apiSecret).digest('hex'));

  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`, { method: 'POST', body });
    const data = (await res.json()) as { secure_url?: string; error?: { message: string } };
    if (!res.ok || !data.secure_url) throw new Error(data.error?.message ?? `HTTP ${res.status}`);
    return NextResponse.json({ url: data.secure_url });
  } catch (e) {
    console.error('[resume] upload failed', e);
    return NextResponse.json({ error: 'Upload failed. Please try again.' }, { status: 502 });
  }
}
