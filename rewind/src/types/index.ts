export type Decade = '1970s' | '1980s' | '1990s' | '2000s' | '2010s' | '2020s'

export type OttPlatform =
  | 'Netflix'
  | 'Disney+'
  | 'Prime Video'
  | 'Apple TV+'
  | 'MUBI'
  | 'Max'
  | 'Hulu'
  | 'Paramount+'

export interface Movie {
  id: string
  title: string
  year: number
  decade: Decade
  rating: number
  rank: number
  runtime: string
  director: string
  genres: string[]
  description: string
  synopsis: string
  ott: OttPlatform[]
  posterUrl: string
  backdropUrl: string
}

export interface Era {
  decade: Decade
  title: string
  description: string
  lead: string
  featuredMovieId: string
  accentLabel: string
}
