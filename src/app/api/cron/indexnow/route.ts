import { NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';
import { indexNowKey } from '@/lib/indexnow';

// Weekly (see vercel.json). Sends every public page in the sitemap to IndexNow,
// which shares it with Bing, Yandex, Seznam and others. ?dry=1 lists what would be sent.
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const ok = secret
    ? req.headers.get('authorization') === `Bearer ${secret}`
    : (req.headers.get('user-agent') || '').startsWith('vercel-cron'); // no secret set: only Vercel's scheduler
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const key = indexNowKey();
  if (!key) return NextResponse.json({ error: 'No IndexNow key (set INDEXNOW_KEY)' }, { status: 500 });

  const entries = await sitemap();
  const byHost = new Map<string, string[]>();
  for (const e of entries) {
    try {
      const u = new URL(e.url);
      if (u.protocol !== 'https:' || u.hostname.endsWith('.vercel.app') || u.hostname === 'localhost') continue;
      byHost.set(u.hostname, [...(byHost.get(u.hostname) || []), u.toString()]);
    } catch {}
  }

  const dry = new URL(req.url).searchParams.get('dry') === '1';
  const results: { host: string; urls: number; status?: number }[] = [];
  for (const [host, urlList] of byHost) {
    if (dry) { results.push({ host, urls: urlList.length }); continue; }
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `https://${host}/indexnow.txt`, urlList: urlList.slice(0, 10000) }),
    }).catch(() => null);
    results.push({ host, urls: urlList.length, status: res?.status });
  }
  return NextResponse.json({ ok: true, dry, results });
}
