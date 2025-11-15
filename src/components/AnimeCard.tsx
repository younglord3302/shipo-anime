import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Play } from 'lucide-react';
import type { Anime } from '../types';

interface AnimeCardProps {
  anime: Anime;
  className?: string;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime, className = '' }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'currently_airing':
        return 'bg-green-600';
      case 'finished_airing':
        return 'bg-blue-600';
      case 'not_yet_aired':
        return 'bg-yellow-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'currently_airing':
        return 'Airing';
      case 'finished_airing':
        return 'Completed';
      case 'not_yet_aired':
        return 'Upcoming';
      default:
        return 'Unknown';
    }
  };

  return (
    <Link
      to={`/anime/${anime.id}`}
      className={`anime-card group ${className}`}
    >
      <div className="relative overflow-hidden rounded-t-lg">
        {/* Poster Image */}
        <img
          src={anime.image_url}
          alt={`${anime.title} poster`}
          className="anime-poster w-full"
          onError={(e) => {
            // Fallback for broken images
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder-anime.jpg';
          }}
        />

        {/* Overlay */}
        <div className="gradient-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="btn-primary flex items-center space-x-2">
            <Play className="w-4 h-4" fill="currentColor" />
            <span>Watch</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(anime.status)}`}>
          {getStatusText(anime.status)}
        </div>

        {/* Score Badge */}
        <div className="absolute top-2 left-2 backdrop-blur-sm bg-black/70 rounded-full px-2 py-1 flex items-center space-x-1">
          <Star className="w-3 h-3 text-yellow-400" fill="currentColor" />
          <span className="text-xs font-medium text-white">{anime.score}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-900">
        <h3 className="anime-title mb-2" title={anime.title}>
          {anime.title}
        </h3>

        <div className="space-y-1">
          {/* Genres */}
          <div className="flex flex-wrap gap-1">
            {anime.genres.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="text-xs px-2 py-1 bg-primary-600/20 text-primary-400 rounded-full"
              >
                {genre}
              </span>
            ))}
            {anime.genres.length > 2 && (
              <span className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded-full">
                +{anime.genres.length - 2}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex items-center justify-between text-sm">
            <div className="anime-info flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{anime.year}</span>
            </div>
            <div className="anime-info">
              {anime.episodes} {anime.episodes === 1 ? 'Episode' : 'Episodes'}
            </div>
          </div>

          {/* Type */}
          <div className="flex items-center justify-between">
            <span className="anime-info text-xs">{anime.type}</span>
            <span className="anime-info text-xs">{anime.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;
