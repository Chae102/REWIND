import type { ReactNode } from 'react'
import { ottStyles, type DisplayOttPlatform } from './mediaData'

interface IconProps {
  className?: string
  filled?: boolean
}

export function HeartIcon({ className = '', filled = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21.35 10.55 20C5.4 15.24 2 12.09 2 8.25 2 5.42 4.24 3.25 7 3.25c1.56 0 3.06.73 4 1.88.94-1.15 2.44-1.88 4-1.88 2.76 0 5 2.17 5 5 0 3.84-3.4 6.99-8.55 11.76L12 21.35Z"
      />
    </svg>
  )
}

export function TrashIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M9 7V4.75h6V7m-7 4v6m4-6v6m4-6v6M6.5 7l.75 11.25A2 2 0 0 0 9.24 20h5.52a2 2 0 0 0 1.99-1.75L17.5 7" />
    </svg>
  )
}

export function StarIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="m12 2.75 2.83 5.73 6.32.92-4.58 4.47 1.08 6.3L12 17.2l-5.65 2.97 1.08-6.3L2.85 9.4l6.32-.92L12 2.75Z" />
    </svg>
  )
}

export function RatingPill({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-mustard px-3 py-1 text-sm font-semibold text-dark-brown ${className}`}>
      <StarIcon className="h-4 w-4" />
      {rating.toFixed(1)}
    </span>
  )
}

export function OttBadge({
  platform,
  as,
  href,
}: {
  platform: DisplayOttPlatform
  as?: 'button' | 'span' | 'a'
  href?: string
}) {
  const content = (
    <>
      <OttLogo platform={platform} />
      <span>{platform}</span>
    </>
  )

  const className = `inline-flex max-w-full items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${ottStyles[platform]}`

  if (as === 'a' && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {content}
      </a>
    )
  }

  if (as === 'button') {
    return <button type="button" className={className}>{content}</button>
  }

  return <span className={className}>{content}</span>
}

export function OttInlineLabel({ platform }: { platform: DisplayOttPlatform }) {
  return (
    <span className="inline-flex items-center gap-2">
      <OttLogo platform={platform} />
      <span>{platform}</span>
    </span>
  )
}

function OttLogo({ platform }: { platform: DisplayOttPlatform }) {
  const marks: Record<DisplayOttPlatform, ReactNode> = {
    Netflix: <span className="text-[0.7rem] font-black tracking-[0.08em]">N</span>,
    'Disney+': <span className="text-[0.62rem] font-black">D+</span>,
    TVING: <span className="text-[0.58rem] font-black tracking-[0.08em]">TV</span>,
    WATCHA: <span className="text-[0.58rem] font-black tracking-[0.08em]">W</span>,
    Wavve: <span className="text-[0.58rem] font-black tracking-[0.08em]">WV</span>,
    'Coupang Play': <span className="text-[0.52rem] font-black tracking-[0.05em]">CP</span>,
  }

  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/18 ring-1 ring-white/20">
      {marks[platform]}
    </span>
  )
}
