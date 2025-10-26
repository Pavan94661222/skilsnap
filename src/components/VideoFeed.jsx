import React, { useState, useRef, useEffect } from 'react';
import { Heart, Coins, Briefcase, Share2, MessageCircle, MoreVertical, MapPin, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoFeed = ({ videos, onLike, onTip, onHire, currentUser }) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [likedVideos, setLikedVideos] = useState(new Set());
  const [showTipAnimation, setShowTipAnimation] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const touchStartY = useRef(0);

  const currentVideo = videos[currentVideoIndex];

  useEffect(() => {
    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > 50) {
        if (e.deltaY > 0 && currentVideoIndex < videos.length - 1) {
          setCurrentVideoIndex(prev => prev + 1);
        } else if (e.deltaY < 0 && currentVideoIndex > 0) {
          setCurrentVideoIndex(prev => prev - 1);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel);
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [currentVideoIndex, videos.length]);

  // Load more videos when approaching end
  useEffect(() => {
    if (currentVideoIndex >= videos.length - 2 && videos.length > 0) {
      // Trigger loading more videos (this would be handled by parent component)
      console.log('Near end of videos, should load more...');
    }
  }, [currentVideoIndex, videos.length]);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentVideoIndex < videos.length - 1) {
        setCurrentVideoIndex(prev => prev + 1);
      } else if (diff < 0 && currentVideoIndex > 0) {
        setCurrentVideoIndex(prev => prev - 1);
      }
    }
  };

  const handleLike = () => {
    if (currentVideo && !likedVideos.has(currentVideo.id)) {
      setLikedVideos(prev => new Set([...prev, currentVideo.id]));
      onLike(currentVideo.id);
    }
  };

  const handleTip = () => {
    if (currentVideo) {
      onTip(currentVideo.id, currentVideo.userId);
      setShowTipAnimation(true);
      setTimeout(() => setShowTipAnimation(false), 1000);
    }
  };

  const handleVideoClick = () => {
    setIsPlaying(!isPlaying);
  };

  if (!currentVideo) {
    return (
      <div className="h-screen flex items-center justify-center bg-dark-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-dark-400">Loading amazing skills...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Video Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentVideo.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          {/* YouTube Embed */}
          <div 
            className="w-full h-full cursor-pointer"
            onClick={handleVideoClick}
          >
            <iframe
              ref={videoRef}
              src={`${currentVideo.embedUrl}&autoplay=${isPlaying ? 1 : 0}`}
              className="w-full h-full object-cover pointer-events-none"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 gradient-overlay" />
        </motion.div>
      </AnimatePresence>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-white font-bold text-xl text-shadow">SkilSnap</span>
        </motion.div>
        <button className="text-white/80 hover:text-white transition-colors">
          <MoreVertical className="w-6 h-6" />
        </button>
      </div>

      {/* Video Info - Bottom Left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute bottom-24 left-0 right-20 z-20 p-6 space-y-4"
      >
        {/* Creator Info */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center ring-2 ring-white/30">
            <span className="text-white font-bold text-lg">
              {currentVideo.channelTitle?.[0]?.toUpperCase() || 'G'}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg text-shadow">
              {currentVideo.channelTitle}
            </h3>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <MapPin className="w-4 h-4" />
              <span>{currentVideo.location}</span>
            </div>
          </div>
        </div>

        {/* Skill Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-white/20">
          <Award className="w-4 h-4 text-yellow-400" />
          <span className="text-white font-semibold text-sm">{currentVideo.skillTag}</span>
        </div>

        {/* Video Title */}
        <div className="space-y-2">
          <h2 className="text-white text-xl font-bold text-shadow-lg line-clamp-2">
            {currentVideo.title}
          </h2>
          <p className="text-white/70 text-sm line-clamp-2">
            {currentVideo.description}
          </p>
        </div>
      </motion.div>

      {/* Action Buttons - Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute bottom-24 right-4 z-20 flex flex-col items-center gap-6"
      >
        {/* Like Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          className="flex flex-col items-center gap-1"
        >
          <div className={`w-14 h-14 rounded-full glass-effect flex items-center justify-center transition-all ${
            likedVideos.has(currentVideo.id)
              ? 'bg-red-500/30 border-2 border-red-500'
              : 'border border-white/30 hover:border-red-500/50'
          }`}>
            <Heart
              className={`w-7 h-7 transition-all ${
                likedVideos.has(currentVideo.id)
                  ? 'fill-red-500 text-red-500'
                  : 'text-white'
              }`}
            />
          </div>
          <span className="text-white text-xs font-semibold">
            {(currentVideo.likes || 0) + (likedVideos.has(currentVideo.id) ? 1 : 0)}
          </span>
        </motion.button>

        {/* Tip Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleTip}
          className="flex flex-col items-center gap-1 relative"
        >
          <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center border border-yellow-300/30 hover:border-yellow-300/50 transition-all shadow-lg shadow-yellow-500/30">
            <Coins className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">{currentVideo.tips || 0}</span>
          
          {/* Tip Animation */}
          <AnimatePresence>
            {showTipAnimation && (
              <motion.div
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 0, y: -50, scale: 1.5 }}
                exit={{ opacity: 0 }}
                className="absolute top-0 text-yellow-400 font-bold text-lg"
              >
                +10
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Hire Me Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onHire(currentVideo)}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center border border-primary-300/30 hover:border-primary-300/50 transition-all shadow-lg shadow-primary-500/30">
            <Briefcase className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">Hire</span>
        </motion.button>

        {/* Comment Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-14 h-14 rounded-full glass-effect flex items-center justify-center border border-white/30 hover:border-white/50 transition-all">
            <MessageCircle className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">
            {Math.floor(Math.random() * 100)}
          </span>
        </motion.button>

        {/* Share Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-14 h-14 rounded-full glass-effect flex items-center justify-center border border-white/30 hover:border-white/50 transition-all">
            <Share2 className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-xs font-semibold">Share</span>
        </motion.button>
      </motion.div>

      {/* Progress Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex gap-1">
        {videos.slice(0, 5).map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all ${
              index === currentVideoIndex % 5
                ? 'w-8 bg-white'
                : 'w-1 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoFeed;
