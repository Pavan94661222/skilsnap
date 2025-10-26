import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth } from './config/firebase';
import { authenticateUser } from './config/firebase';
import { 
  createUserProfile, 
  getUserProfile, 
  listenToUserProfile,
  createVideo,
  likeVideo,
  tipCreator,
  createHireRequest 
} from './services/firestoreService';
import { fetchVideosForSkill, formatVideoData, fetchMixedSkillVideos } from './services/youtubeApi';
import AuthScreen from './components/AuthScreen';
import VideoFeed from './components/VideoFeed';
import ProfileScreen from './components/ProfileScreen';
import HireModal from './components/HireModal';
import BottomNav from './components/BottomNav';
import RecruiterPortal from './components/RecruiterPortal';
import SearchFilter from './components/SearchFilter';
import ChatSystem from './components/ChatSystem';
import ApiStatusIndicator from './components/ApiStatusIndicator';
import { Loader2, Search, Filter } from 'lucide-react';

function App() {
  // Authentication State
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [userId, setUserId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // App State
  const [activeTab, setActiveTab] = useState('home');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideoForHire, setSelectedVideoForHire] = useState(null);
  const [showRecruiterPortal, setShowRecruiterPortal] = useState(false);
  const [showSearchFilter, setShowSearchFilter] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Initialize Firebase and Authentication
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check for global variables (if provided by platform)
        const customToken = window.__initial_auth_token || null;
        
        // Authenticate user
        const user = await authenticateUser(customToken);
        setUserId(user.uid);
        setIsAuthReady(true);
        
        console.log('User authenticated:', user.uid);
      } catch (error) {
        console.error('Authentication error:', error);
        setIsAuthReady(true); // Still show UI even if auth fails
      }
    };

    initializeApp();
  }, []);

  // Listen to user profile changes
  useEffect(() => {
    if (!userId) return;

    const unsubscribe = listenToUserProfile(userId, (profile) => {
      if (profile) {
        setCurrentUser(profile);
      }
    });

    return () => unsubscribe();
  }, [userId]);

  // Load videos
  useEffect(() => {
    const loadVideos = async () => {
      if (!isAuthReady) return;
      
      try {
        setLoading(true);
        
        // Fetch videos from YouTube API
        const youtubeVideos = await fetchMixedSkillVideos();
        
        // Using curated videos - no fallback needed
        setIsUsingFallback(false);
        
        // Format videos for app
        const formattedVideos = youtubeVideos.map(video => 
          formatVideoData(video, {
            skillTag: video.skillTag || 'General',
            location: 'India',
            userId: video.channel?.id || 'guest'
          })
        );
        
        setVideos(formattedVideos);
        setLoading(false);
      } catch (error) {
        console.error('Error loading videos:', error);
        // Even if there's an error, the fetchMixedSkillVideos function should return mock videos
        setLoading(false);
      }
    };

    loadVideos();
  }, [isAuthReady, currentUser]);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handle Authentication
  const handleAuthenticate = async (userData) => {
    try {
      // Create user profile in Firestore
      await createUserProfile(userId, {
        name: userData.name,
        phoneNumber: userData.phoneNumber,
        isGuru: userData.isGuru,
        skillTag: userData.skillTag,
        location: userData.location,
        vCoins: 0,
      });

      // Fetch the created profile
      const profile = await getUserProfile(userId);
      setCurrentUser(profile);
    } catch (error) {
      console.error('Error creating profile:', error);
    }
  };

  // Handle Video Like
  const handleLike = async (videoId) => {
    try {
      await likeVideo(videoId);
      // Update local state
      setVideos(prev => prev.map(v => 
        v.id === videoId ? { ...v, likes: (v.likes || 0) + 1 } : v
      ));
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  // Handle V-Coin Tip
  const handleTip = async (videoId, creatorUserId) => {
    try {
      // Check if this is an API-sourced video (has encoded ID) or local video
      const isApiVideo = videoId && (videoId.includes('=') || videoId.length > 20);
      
      if (isApiVideo) {
        // For API videos, just update local state (no Firebase document exists)
        console.log('Tipping API-sourced video locally');
        setVideos(prev => prev.map(v => 
          v.id === videoId ? { ...v, tips: (v.tips || 0) + 10 } : v
        ));
      } else {
        // For local videos, update Firebase
        await tipCreator(videoId, creatorUserId, 10);
        setVideos(prev => prev.map(v => 
          v.id === videoId ? { ...v, tips: (v.tips || 0) + 10 } : v
        ));
      }
    } catch (error) {
      console.error('Error tipping creator:', error);
      // Still update local state even if Firebase fails
      setVideos(prev => prev.map(v => 
        v.id === videoId ? { ...v, tips: (v.tips || 0) + 10 } : v
      ));
    }
  };

  // Handle Hire Request
  const handleHire = (video) => {
    setSelectedVideoForHire(video);
  };

  const handleHireConfirm = async (contactDetails) => {
    try {
      await createHireRequest({
        videoId: selectedVideoForHire.id,
        creatorUserId: selectedVideoForHire.userId,
        learnerUserId: userId,
        learnerName: contactDetails.name,
        learnerPhone: contactDetails.phone,
        message: contactDetails.message,
        skillTag: selectedVideoForHire.skillTag,
        location: selectedVideoForHire.location,
      });
      console.log('Hire request created successfully');
    } catch (error) {
      console.error('Error creating hire request:', error);
    }
  };

  // Handle Video Upload
  const handleUpload = async (uploadData) => {
    try {
      // In a real app, you would upload the video file here
      // For MVP, we'll just create a placeholder
      const videoId = await createVideo({
        userId: userId,
        title: uploadData.title,
        skillTag: uploadData.skillTag,
        location: uploadData.location,
        videoUrl: 'https://via.placeholder.com/400x600?text=Video+Uploaded',
        channelTitle: currentUser.name,
        channelId: userId,
        description: `${uploadData.skillTag} tutorial by ${currentUser.name}`,
        likes: 0,
        tips: 0,
      });

      console.log('Video uploaded successfully:', videoId);
      setActiveTab('home');
    } catch (error) {
      console.error('Error uploading video:', error);
    }
  };

  // Handle Tab Change
  const handleTabChange = (tab) => {
    if (tab === 'upload') {
      setActiveTab('profile');
      // The ProfileScreen will show upload modal for gurus
    } else if (tab === 'recruiter') {
      setShowRecruiterPortal(true);
    } else {
      setActiveTab(tab);
    }
  };

  // Handle Search
  const handleSearch = (term) => {
    setSearchTerm(term);
    // Filter videos based on search term
    // This would be implemented with actual filtering logic
  };

  // Handle Filter
  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    // Apply filters to videos
    // This would be implemented with actual filtering logic
  };

  // Handle Chat
  const handleStartChat = (user) => {
    setSelectedChatUser(user);
    setShowChat(true);
  };

  // Show loading screen while initializing
  if (!isAuthReady) {
    return (
      <div className="h-screen flex items-center justify-center bg-dark-900">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Loader2 className="w-16 h-16 text-primary-400 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg font-semibold">Loading SkilSnap...</p>
        </motion.div>
      </div>
    );
  }

  // Show auth screen if user is not authenticated
  if (!currentUser) {
    return <AuthScreen onAuthenticate={handleAuthenticate} />;
  }

  return (
    <div className="relative min-h-screen bg-dark-900">
      {/* API Status Indicator */}
      <ApiStatusIndicator isOnline={isOnline} isUsingFallback={isUsingFallback} />
      
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {loading ? (
              <div className="h-screen flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <Loader2 className="w-16 h-16 text-primary-400 animate-spin mx-auto mb-4" />
                  <p className="text-white text-lg font-semibold">Loading videos...</p>
                </motion.div>
              </div>
            ) : (
              <>
                {/* Search and Filter Bar */}
                <div className="fixed top-16 left-0 right-0 z-20 p-4 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSearchFilter(true)}
                    className="flex-1 flex items-center gap-2 px-4 py-3 glass-effect rounded-xl border border-white/20 text-white hover:border-primary-500/50 transition-all"
                  >
                    <Search className="w-5 h-5" />
                    <span className="text-sm">Search skills & experts</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowSearchFilter(true)}
                    className="px-4 py-3 glass-effect rounded-xl border border-white/20 text-white hover:border-primary-500/50 transition-all"
                  >
                    <Filter className="w-5 h-5" />
                  </motion.button>
                </div>

                <VideoFeed
                  videos={videos}
                  onLike={handleLike}
                  onTip={handleTip}
                  onHire={handleHire}
                  currentUser={currentUser}
                />
              </>
            )}
          </motion.div>
        )}

        {activeTab === 'explore' && (
          <motion.div
            key="explore"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-screen flex items-center justify-center"
          >
            <div className="text-center p-8">
              <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔍</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Explore Skills</h2>
              <p className="text-dark-400">Discover new skills and experts in your area</p>
              <p className="text-dark-500 text-sm mt-4">Coming Soon!</p>
            </div>
          </motion.div>
        )}

        {activeTab === 'jobs' && (
          <motion.div
            key="jobs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-screen flex items-center justify-center"
          >
            <div className="text-center p-8">
              <div className="w-24 h-24 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💼</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Job Requests</h2>
              <p className="text-dark-400">Manage your service requests and bookings</p>
              <p className="text-dark-500 text-sm mt-4">Coming Soon!</p>
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ProfileScreen
              user={currentUser}
              onUpload={handleUpload}
              onClose={() => setActiveTab('home')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        isGuru={currentUser?.isGuru}
      />

      {/* Hire Modal */}
      {selectedVideoForHire && (
        <HireModal
          video={selectedVideoForHire}
          onClose={() => setSelectedVideoForHire(null)}
          onConfirm={handleHireConfirm}
        />
      )}

      {/* Recruiter Portal */}
      {showRecruiterPortal && (
        <RecruiterPortal
          onClose={() => setShowRecruiterPortal(false)}
          currentUser={currentUser}
        />
      )}

      {/* Search & Filter Modal */}
      <SearchFilter
        onSearch={handleSearch}
        onFilter={handleFilter}
        isOpen={showSearchFilter}
        onClose={() => setShowSearchFilter(false)}
      />

      {/* Chat System */}
      {showChat && selectedChatUser && (
        <ChatSystem
          onClose={() => {
            setShowChat(false);
            setSelectedChatUser(null);
          }}
          currentUser={currentUser}
          otherUser={selectedChatUser}
          chatId={`${currentUser.id}_${selectedChatUser.id}`}
        />
      )}
    </div>
  );
}

export default App;
