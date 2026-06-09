import type { DisplayOttPlatform } from '../common/mediaData'
import { OttInlineLabel } from '../common/mediaUi'

interface OttFilterProps {
  platforms: DisplayOttPlatform[]
  activePlatform: DisplayOttPlatform | 'All'
  onChange: (platform: DisplayOttPlatform | 'All') => void
}

function OttFilter({ platforms, activePlatform, onChange }: OttFilterProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {(['All', ...platforms] as const).map((platform) => {
        const isActive = activePlatform === platform

        return (
          <button
            key={platform}
            type="button"
            onClick={() => onChange(platform)}
            className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-retro-teal text-white shadow-[0_12px_24px_rgba(12,141,144,0.18)]'
                : 'bg-card text-dark-brown hover:bg-warm-cream hover:text-vintage-orange'
            }`}
          >
            {platform === 'All' ? '전체' : <OttInlineLabel platform={platform} />}
          </button>
        )
      })}
    </div>
  )
}

export default OttFilter
