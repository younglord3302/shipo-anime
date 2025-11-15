import type { Anime, AnimeEpisode } from '../types';

export const animeData: Anime[] = [
  {
    id: '1',
    title: 'One Piece',
    title_japanese: 'ワンピース',
    synopsis: 'Monkey D. Luffy and his pirate crew search for the legendary treasure known as One Piece.',
    image_url: 'https://cdn.myanimelist.net/images/anime/12/206333.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/13/84127.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=9aGxgcOx0f8',
    episodes: 1100,
    duration: 24,
    status: 'currently_airing',
    genres: ['Action', 'Adventure', 'Shounen'],
    studios: ['Toei Animation'],
    score: 8.58,
    popularity: 27,
    season: 'Fall',
    year: 1999,
    rating: 'PG-13',
    type: 'TV',
    source: 'manga'
  },
  {
    id: '2',
    title: 'Attack on Titan',
    title_japanese: '進撃の巨人',
    synopsis: 'Humanity fights for survival against giant humanoid Titans that threaten their existence.',
    image_url: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=MGRm4IzK1SQ',
    episodes: 87,
    duration: 24,
    status: 'finished_airing',
    genres: ['Action', 'Drama', 'Fantasy'],
    studios: ['WIT Studio'],
    score: 9.04,
    popularity: 1,
    season: 'Spring',
    year: 2013,
    rating: 'R-17+',
    type: 'TV',
    source: 'manga'
  },
  {
    id: '3',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    title_japanese: '鬼滅の刃',
    synopsis: 'A young man becomes a Demon Slayer to save his sister from demonic transformation.',
    image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=VQGCKyvzIM4',
    episodes: 44,
    duration: 23,
    status: 'finished_airing',
    genres: ['Action', 'Historical', 'Shounen'],
    studios: ['Ufotable'],
    score: 8.46,
    popularity: 2,
    season: 'Spring',
    year: 2019,
    rating: 'PG-13',
    type: 'TV',
    source: 'manga'
  },
  {
    id: '4',
    title: 'Your Name',
    title_japanese: '君の名は。',
    synopsis: 'A high school boy and girl swap bodies and begin communicating to meet each other.',
    image_url: 'https://cdn.myanimelist.net/images/anime/5/87048.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/5/87048.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=xU47nhruN-Q',
    episodes: 1,
    duration: 106,
    status: 'finished_airing',
    genres: ['Romance', 'Drama', 'Supernatural'],
    studios: ['CoMix Wave Films'],
    score: 8.83,
    popularity: 75,
    season: 'Summer',
    year: 2016,
    rating: 'PG-13',
    type: 'Movie',
    source: 'novel'
  },
  {
    id: '5',
    title: 'Jujutsu Kaisen',
    title_japanese: '呪術廻戦',
    synopsis: 'Yuji Itadori, a high school student, encounters a cursed spirit and becomes a Jujutsu Sorcerer.',
    image_url: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=CgdJQyNmPd8',
    episodes: 24,
    duration: 24,
    status: 'finished_airing',
    genres: ['Action', 'Fantasy', 'Shounen'],
    studios: ['MAPPA'],
    score: 8.55,
    popularity: 19,
    season: 'Fall',
    year: 2020,
    rating: 'R-17+',
    type: 'TV',
    source: 'manga'
  },
  {
    id: '6',
    title: 'My Hero Academia',
    title_japanese: '僕のヒーローアカデミア',
    synopsis: 'Izuku Midoriya dreams of becoming a hero in a world where superpowers are common.',
    image_url: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg',
    cover_image_url: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg',
    trailer_url: 'https://www.youtube.com/watch?v=OF6cHKBL9QE',
    episodes: 138,
    duration: 24,
    status: 'currently_airing',
    genres: ['Action', 'Comedy', 'Shounen'],
    studios: ['Bones'],
    score: 8.14,
    popularity: 104,
    season: 'Spring',
    year: 2016,
    rating: 'PG-13',
    type: 'TV',
    source: 'manga'
  }
];

export const animeEpisodes: AnimeEpisode[] = [
  // One Piece Episodes
  {
    id: '1-1',
    anime_id: '1',
    episode_number: 1,
    title: "I'm Luffy! The Man Who's Gonna Be King of the Pirates!",
    synopsis: "Monkey D. Luffy meets the pirate Red-Haired Shanks and decides to become a pirate.",
    duration: 24,
    aired_date: '1999-10-20',
    video_url: 'https://example.com/episodes/one-piece-1.mp4'
  },
  {
    id: '1-2',
    anime_id: '1',
    episode_number: 2,
    title: "Enter the Great Swordsman! Pirate Hunter Roronoa Zoro",
    synopsis: "Luffy recruits Roronoa Zoro as his first crewmate.",
    duration: 24,
    aired_date: '1999-10-27',
    video_url: 'https://example.com/episodes/one-piece-2.mp4'
  },
  // Attack on Titan Episodes
  {
    id: '2-1',
    anime_id: '2',
    episode_number: 1,
    title: "To You, in 2000 Years: The Fall of Shiganshina, Part 1",
    synopsis: "The story begins with the fall of Wall Maria to the Titans.",
    duration: 24,
    aired_date: '2013-04-07',
    video_url: 'https://example.com/episodes/attack-on-titan-1.mp4'
  },
  {
    id: '2-2',
    anime_id: '2',
    episode_number: 2,
    title: "That Day: The Fall of Shiganshina, Part 2",
    synopsis: "The Titans breach Wall Maria and Eren Yeager witnesses the death of his mother.",
    duration: 24,
    aired_date: '2013-04-14',
    video_url: 'https://example.com/episodes/attack-on-titan-2.mp4'
  }
];

export const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy',
  'Harem', 'Horror', 'Magic', 'Mecha', 'Music', 'Mystery',
  'Psychological', 'Romance', 'School', 'Sci-Fi', 'Shoujo',
  'Shoujo Ai', 'Shounen', 'Shounen Ai', 'Sports', 'Super Power', 'Vampire'
];

export const seasons = ['Winter', 'Spring', 'Summer', 'Fall'];

export const animeTypes = ['TV', 'Movie', 'OVA', 'ONA', 'Special', 'Music'];
