import type { Movie, OttPlatform } from '../../types'

export type DisplayOttPlatform =
  | 'Netflix'
  | 'Disney+'
  | 'TVING'
  | 'WATCHA'
  | 'Wavve'
  | 'Coupang Play'

const platformMap: Record<OttPlatform, DisplayOttPlatform> = {
  Netflix: 'Netflix',
  'Disney+': 'Disney+',
  'Prime Video': 'Coupang Play',
  'Apple TV+': 'TVING',
  MUBI: 'WATCHA',
  Max: 'Wavve',
  Hulu: 'TVING',
  'Paramount+': 'Wavve',
}

const platformUrls: Record<DisplayOttPlatform, string> = {
  Netflix: 'https://www.netflix.com/search?q=',
  'Disney+': 'https://www.disneyplus.com/search/',
  TVING: 'https://www.tving.com/search?q=',
  WATCHA: 'https://watcha.com/search?query=',
  Wavve: 'https://www.wavve.com/search?searchWord=',
  'Coupang Play': 'https://www.coupangplay.com/search?q=',
}

export const ottStyles: Record<DisplayOttPlatform, string> = {
  Netflix: 'bg-[#141414] text-white border border-white/10',
  'Disney+': 'bg-[#113ccf] text-white border border-white/10',
  TVING: 'bg-[#d81f26] text-white border border-white/10',
  WATCHA: 'bg-[#f45aa2] text-white border border-white/10',
  Wavve: 'bg-[#2445ff] text-white border border-white/10',
  'Coupang Play': 'bg-[#111827] text-white border border-white/10',
}

function dedupePlatforms(platforms: DisplayOttPlatform[]) {
  return Array.from(new Set(platforms))
}

export function getMoviePlatforms(platforms: OttPlatform[]) {
  return dedupePlatforms(platforms.map((platform) => platformMap[platform]))
}

export function getOttSearchUrl(platform: DisplayOttPlatform, movieTitle: Movie['title']) {
  return `${platformUrls[platform]}${encodeURIComponent(movieTitle)}`
}
