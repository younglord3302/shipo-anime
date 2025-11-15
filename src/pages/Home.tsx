import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, TrendingUp } from 'lucide-react';
import AnimeCard from '../components/AnimeCard';
import { animeData } from '../data/animeData';

const Home: React.FC = () => {
  // Get featured anime (top rated)
  const featuredAnime = [...animeData]
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  // Get currently airing anime
  const currentlyAiring = animeData.filter(anime => anime.status === 'currently_airing');

  // Get recent anime (by year, descending)
  const recentAnime = [...animeData]
    .sort((a, b) => b.year - a.year)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-900 via-primary-800 to-secondary-900">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">
              Welcome to <span className="text-primary-400">Shipo</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Discover, stream, and enjoy the best anime series and movies from around the world
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/anime"
                className="btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                <span>Browse Anime</span>
              </Link>
              <button className="btn-secondary text-lg px-8 py-4">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Anime Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Star className="w-8 h-8 text-yellow-400" fill="currentColor" />
              <h2 className="text-3xl font-bold text-white">Top Rated Anime</h2>
            </div>
            <Link
              to="/anime?sort=score"
              className="text-primary-400 hover:text-primary-300 transition-colors duration-200"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAnime.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        </div>
      </section>

      {/* Currently Airing Section */}
      {currentlyAiring.length > 0 && (
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <h2 className="text-3xl font-bold text-white">Currently Airing</h2>
              </div>
              <Link
                to="/anime?status=airing"
                className="text-primary-400 hover:text-primary-300 transition-colors duration-200"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentlyAiring.slice(0, 4).map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Releases Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">NEW</span>
              </div>
              <h2 className="text-3xl font-bold text-white">Recent Releases</h2>
            </div>
            <Link
              to="/anime?sort=year"
              className="text-primary-400 hover:text-primary-300 transition-colors duration-200"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentAnime.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Your Anime Journey Today
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join millions of anime fans worldwide and explore the diverse world of Japanese animation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/anime"
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              Browse Library
            </Link>
            <Link
              to="/anime?sort=score"
              className="bg-white/20 text-white hover:bg-white/30 font-medium py-3 px-8 rounded-lg transition-colors duration-200 text-lg border-2 border-white/30"
            >
              Top Ranked
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
