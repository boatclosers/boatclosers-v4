import { indexNowKey } from '@/lib/indexnow';

// Serves the IndexNow key so Bing can confirm this site sent the page list.
export const dynamic = 'force-dynamic';

export function GET() {
  const key = indexNowKey();
  if (!key) return new Response('Not found', { status: 404 });
  return new Response(key, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
