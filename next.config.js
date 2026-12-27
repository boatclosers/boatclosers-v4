/** @type {import('next').NextConfig} */

// Security headers applied to every response. These are the safe, standard ones
// that close the real risks (clickjacking, MIME-sniffing) and harden the site
// without restricting the resources the app needs (Stripe, Supabase, etc.).
const securityHeaders = [
  // Stops your site from being embedded in a scammer's frame (clickjacking).
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // Stops browsers from guessing content types (a common attack vector).
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Don't leak full URLs to other sites in the referer header.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Force HTTPS for a year (the site is already HTTPS everywhere on Vercel).
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  // The app doesn't use these device features — deny them by default. The microphone is
  // allowed for this site only: the voice-answer buttons need it.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(), payment=(self)' },
  // Anti-framing at the CSP level too (belt + suspenders). Kept minimal on
  // purpose so it can't break Stripe/Supabase resource loading.
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
]

// The free BoatClosers Hurricane Plan is its own app, shown inside this site
// at boatclosers.com/hurricane-plan. Visitors never leave boatclosers.com;
// these rules quietly fetch the pages from the Hurricane Plan app.
const HURRICANE_PLAN_APP = 'https://hurricane-plan.vercel.app'

const nextConfig = {
  // Search engines and AI crawlers get each page's title, description and canonical
  // tag in the page <head> up front, instead of streamed in later. Next.js leaves
  // plain Googlebot off its default list, so Google could miss them.
  htmlLimitedBots:
    /Googlebot|[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|meta-externalagent|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|Amazonbot|CCBot|Bytespider/i,
  async rewrites() {
    return [
      { source: '/hurricane-plan', destination: `${HURRICANE_PLAN_APP}/hurricane-plan` },
      { source: '/hurricane-plan/:path*', destination: `${HURRICANE_PLAN_APP}/hurricane-plan/:path*` },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      // Support files, not pages. Google still loads them to draw the site; this
      // only stops it from listing them as pages it "crawled but didn't index".
      // (favicon.ico is left alone on purpose: Google shows it in search results.)
      ...['/manifest.webmanifest', '/manifest-mbc.webmanifest', '/hurricane-plan/_next/static/media/:path*'].map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      })),
    ]
  },
}

module.exports = nextConfig
