export interface Anime {
  id: string;
  title: string;
  title_japanese?: string;
  synopsis: string;
  image_url: string;
  cover_image_url?: string;
  trailer_url?: string;
  episodes: number;
  duration: number;
  status: 'finished_airing' | 'currently_airing' | 'not_yet_aired';
  genres: string[];
  studios: string[];
  score: number;
  popularity: number;
  season: string;
  year: number;
  rating: 'G' | 'PG' | 'PG-13' | 'R-17+' | 'R+';
  type: 'TV' | 'Movie' | 'OVA' | 'ONA' | 'Special' | 'Music';
  source: 'manga' | 'light novel' | 'novel' | 'original' | 'visual novel' | 'game';
}

export interface AnimeEpisode {
  id: string;
  anime_id: string;
  episode_number: number;
  title: string;
  synopsis?: string;
  duration: number;
  aired_date?: string;
  video_url?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar_url?: string;
  favorites: string[]; // anime ids
  watchlist: string[];  // anime ids
}

export interface SearchFilters {
  genre?: string;
  season?: string;
  year?: number;
  status?: string;
  type?: string;
  score?: number;
  query?: string;
}
