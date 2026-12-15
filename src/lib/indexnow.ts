import { createHash } from 'crypto';

// IndexNow lets Bing (and the AI tools that use Bing, like ChatGPT search) know
// right away when pages are added or changed. The key is public by design: search
// engines read it at /indexnow.txt to confirm the site is ours. It comes from the
// INDEXNOW_KEY setting, or is made one-way from an existing setting, so no
// secret is ever shown.
export function indexNowKey(): string | null {
  const set = process.env.INDEXNOW_KEY?.trim();
  if (set && /^[a-zA-Z0-9-]{8,128}$/.test(set)) return set;
  const base = process.env.CRON_SECRET || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!base) return null;
  return createHash('sha256').update(`indexnow:${base}`).digest('hex').slice(0, 32);
}
