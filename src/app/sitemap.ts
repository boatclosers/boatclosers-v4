import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { STATE_GUIDES } from '@/lib/state-guides'
import { TOPIC_GUIDES } from '@/lib/topic-guides'

const BASE = 'https://www.boatclosers.com'

const guides = [
  'sell-a-boat-without-a-broker',
  'buy-a-boat-without-a-broker',
  'how-to-negotiate-boat-purchase',
  'marine-survey-what-it-covers',
  'boat-survey-came-back-bad',
  'seller-due-diligence-boat-sale',
  'documents-needed-private-boat-sale',
  'boat-deposit-and-escrow',
  'boat-bill-of-sale',
  'buy-used-boat-private-seller-florida',
  'texas-boat-bill-of-sale',
  'broker-vs-boatclosers-vs-diy',
  ...TOPIC_GUIDES.map((g) => g.slug),
  ...STATE_GUIDES.map((g) => g.slug),
]

// The real "last updated" date of each guide that has one. Pages without a known
// date send none: stamping every page with today's date on every visit teaches
// Google to ignore the dates.
const updated = new Map<string, string>([
  ['buy-a-boat-without-a-broker', '2026-12-16'],
  ['sell-a-boat-without-a-broker', '2026-12-27'],
  ['texas-boat-bill-of-sale', '2026-11-14'],
  ['broker-vs-boatclosers-vs-diy', '2026-11-14'],
  ...[...TOPIC_GUIDES, ...STATE_GUIDES].map((g): [string, string] => [g.slug, g.dateModified]),
])

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // myboatclosing.com is served by this same app: give it its own sitemap with
  // its own addresses (the /express pages say myboatclosing.com is their home).
  const host = ((await headers()).get('host') || '').toLowerCase()
  if (host.includes('myboatclosing.com')) {
    return [
      { url: 'https://myboatclosing.com', changeFrequency: 'weekly', priority: 1 },
      { url: 'https://myboatclosing.com/help', changeFrequency: 'monthly', priority: 0.8 },
    ]
  }

  return [
    {
      url: BASE,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE}/how-it-works`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/pricing`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/escrow`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/hub`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/guides`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/buyers-guide`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/sellers-guide`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/ai-agents`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/faq`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/hin-check`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/found-the-boat`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/have-a-buyer`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/broker-commission-calculator`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/boat-deal-checklist`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/boat-ai-prompts`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/lien-check`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...guides.map((slug) => ({
      url: `${BASE}/guides/${slug}`,
      ...(updated.has(slug) ? { lastModified: updated.get(slug) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
