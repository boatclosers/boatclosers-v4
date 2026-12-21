import TopicGuidePage, { topicGuideMetadata } from '@/components/TopicGuide'
import WatchVideo from '@/components/WatchVideo'
import { getTopicGuide } from '@/lib/topic-guides'

const g = getTopicGuide('how-easy-it-is-to-buy-or-sell-a-boat-with-boatclosers')
export const metadata = topicGuideMetadata(g)

// Labels are written here because this server page can't read VIDEOS from the client component.
const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLakBAlm07cqc'
const videos = [
  { key: 'boatclosers', label: 'How BoatClosers works (5 min)' },
  { key: 'myBoatClosing', label: 'How My Boat Closing works (5 min)' },
  { key: 'myBoatInspector', label: 'How My Boat Inspector works (4 min)' },
  { key: 'myBoatListing', label: 'How My Boat Listing works (3 min)' },
  { key: 'myBoatLogs', label: 'How My Boat Logs works (3 min)' },
] as const

export default function Page() {
  return (
    <TopicGuidePage g={g}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '8px 0 28px' }}>
        {videos.map((v) => (
          <WatchVideo key={v.key} video={v.key} label={v.label} />
        ))}
      </div>
      <p style={{ marginTop: -16, marginBottom: 28, fontSize: 15, opacity: 0.8 }}>
        <a href={PLAYLIST_URL}>See all the how-to videos on YouTube</a>
      </p>
    </TopicGuidePage>
  )
}
