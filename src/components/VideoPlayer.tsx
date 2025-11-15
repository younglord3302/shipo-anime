import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Maximize, Play, Pause, SkipBack, SkipForward } from 'lucide-react';

interface VideoPlayerProps {
  url: string;
  title?: string;
  episodeTitle?: string;
  onNext?: () => void;
  onPrevious?: () => void;
  className?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  url,
  title,
  episodeTitle,
  onNext,
  onPrevious,
  className = ''
}) => {
  const playerRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const video = playerRef.current;
    if (!video) return;

    const updateProgress = () => {
      setPlayed(video.currentTime / video.duration);
    };

    const updateDuration = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, []);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    const video = playerRef.current;
    if (video) {
      video.currentTime = newProgress * duration;
      setPlayed(newProgress);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
    if (playerRef.current) {
      playerRef.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    const video = playerRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlayPause = () => {
    const video = playerRef.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipSeconds = (seconds: number) => {
    const video = playerRef.current;
    if (video) {
      video.currentTime = Math.max(0, Math.min(duration, video.currentTime + seconds));
    }
  };

  const toggleFullscreen = () => {
    const video = playerRef.current;
    if (!document.fullscreenElement && video) {
      video.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div
      className={`video-player relative group ${className}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Video Player */}
      <video
        ref={playerRef}
        src={url}
        muted={isMuted}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          backgroundColor: '#000'
        }}
      />

      {/* Overlay Controls */}
      {(showControls || !isPlaying) && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col justify-center items-center">
          {/* Center Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="bg-white/20 backdrop-blur-sm rounded-full p-6 mb-4 hover:bg-white/30 transition-colors duration-200"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white" fill="currentColor" />
            ) : (
              <Play className="w-8 h-8 text-white" fill="currentColor" />
            )}
          </button>

          {/* Title */}
          {(title || episodeTitle) && (
            <div className="text-center text-white mb-4 max-w-xl px-4">
              {title && <h2 className="text-lg font-semibold mb-1">{title}</h2>}
              {episodeTitle && <p className="text-sm opacity-90">{episodeTitle}</p>}
            </div>
          )}

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-4">
              <input
                type="range"
                min={0}
                max={1}
                step={0.001}
                value={played}
                onChange={handleSeek}
                className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-white mt-1">
                <span>{formatTime(played * duration)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              {/* Left Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => skipSeconds(-10)}
                  className="text-white hover:text-primary-400 transition-colors duration-200"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={togglePlayPause}
                  className="text-white hover:text-primary-400 transition-colors duration-200"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" fill="currentColor" />
                  )}
                </button>
                <button
                  onClick={() => skipSeconds(10)}
                  className="text-white hover:text-primary-400 transition-colors duration-200"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                {/* Volume */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-primary-400 transition-colors duration-200"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-2">
                {onPrevious && (
                  <button
                    onClick={onPrevious}
                    className="text-white hover:text-primary-400 transition-colors duration-200"
                  >
                    Previous
                  </button>
                )}
                {onNext && (
                  <button
                    onClick={onNext}
                    className="text-white hover:text-primary-400 transition-colors duration-200"
                  >
                    Next
                  </button>
                )}
                <button
                  onClick={toggleFullscreen}
                  className="text-white hover:text-primary-400 transition-colors duration-200"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
