import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Calendar,
  Play,
  Clock,
  Award,
  Users,
  Tag,
  ChevronLeft
} from 'lucide-react';
import { animeData, animeEpisodes } from '../data/animeData';

const AnimeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isTrailerShown, setIsTrailerShown] = useState(false);

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Anime not found</h2>
          <Link to="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const anime = animeData.find(a => a.id === id);
  const episodes = animeEpisodes.filter(e => e.anime_id === id);

  if (!anime) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Anime not found</h2>
          <Link to="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'currently_airing':
        return 'text-green-400 bg-green-400/20';
      case 'finished_airing':
        return 'text-blue-400 bg-blue-400/20';
      case 'not_yet_aired':
        return 'text-yellow-400 bg-yellow-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'currently_airing':
        return 'Currently Airing';
      case 'finished_airing':
        return 'Completed';
      case 'not_yet_aired':
        return 'Upcoming';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Hero Section with Cover Image */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src={anime.cover_image_url || anime.image_url}
          alt={`${anime.title} cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>

        {/* Cover Overlay Content */}
        <div className="absolute bottom-8 left-8 right-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Poster */}
            <div className="flex justify-center md:justify-start">
              <img
                src={anime.image_url}
                alt={`${anime.title} poster`}
                className="w-48 h-72 rounded-lg object-cover shadow-2xl"
              />
            </div>

            {/* Info */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{anime.title}</h1>
                {anime.title_japanese && (
                  <p className="text-xl text-gray-300">{anime.title_japanese}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(anime.status)}`}>
                  {getStatusText(anime.status)}
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />
                  <span className="text-lg font-semibold">{anime.score}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-300">
                  <Calendar className="w-4 h-4" />
                  <span>{anime.year}</span>
                </div>
                <div className="text-lg font-medium">{anime.type}</div>
              </div>

              <div className="flex flex-wrap gap-2">
                {anime.genres.slice(0, 3).map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                {anime.trailer_url && (
                  <button
                    onClick={() => setIsTrailerShown(!isTrailerShown)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" fill="currentColor" />
                    <span>Watch Trailer</span>
                  </button>
                )}
                {episodes.length > 0 && (
                  <button className="btn-secondary flex items-center space-x-2">
                    <Play className="w-4 h-4" fill="currentColor" />
                    <span>Start Watching</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Video (conditional) */}
      {isTrailerShown && anime.trailer_url && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${anime.trailer_url.split('v=')[1]}`}
              title={`${anime.title} trailer`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Synopsis */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed text-lg">{anime.synopsis}</p>
            </div>

            {/* Episodes */}
            {episodes.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Episodes ({episodes.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {episodes.map((episode) => (
                    <div
                      key={episode.id}
                      className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer border border-gray-700 hover:border-primary-500"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">
                            Episode {episode.episode_number}
                          </h3>
                          <p className="text-gray-300 mb-2">{episode.title}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-400">
                            <Clock className="w-3 h-3" />
                            <span>{episode.duration} minutes</span>
                          </div>
                        </div>
                        <Play className="w-6 h-6 text-primary-400" fill="currentColor" />
                      </div>
                      {episode.synopsis && (
                        <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                          {episode.synopsis}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Staff & Studios */}
            {anime.studios.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Production</h2>
                <div className="space-y-2">
                  {anime.studios.map((studio) => (
                    <div key={studio} className="text-gray-300">
                      <strong>Studio:</strong> {studio}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Information */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-gray-400">Score:</span>
                  <span className="font-semibold">{anime.score}/10</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-gray-400">Popularity:</span>
                  <span className="font-semibold">#{anime.popularity}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Tag className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-gray-400">Type:</span>
                  <span className="font-semibold">{anime.type}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-gray-400">Aired:</span>
                  <span className="font-semibold">{anime.season} {anime.year}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-gray-400">Duration:</span>
                  <span className="font-semibold">{anime.duration} min</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Episodes:</span>
                  <span className="font-semibold">{anime.episodes}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Rating:</span>
                  <span className="font-semibold">{anime.rating}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Source:</span>
                  <span className="font-semibold capitalize">{anime.source.replace('_', ' ')}</span>
                </div>
              </div>
            </div>

            {/* Genres */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeDetails;
