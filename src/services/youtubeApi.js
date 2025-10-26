const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || '277a3090d0msh1ea5017ea7defbfp103410jsnde62c85a672b';
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST || 'real-time-shorts-search.p.rapidapi.com';

// Skill-based search queries
export const SKILL_QUERIES = {
  'Home Repair': 'home repair tutorial',
  plumbing: 'plumbing repair tutorial',
  welding: 'welding techniques tutorial',
  carpentry: 'carpentry woodworking tutorial',
  farming: 'farming agriculture techniques',
  electrical: 'electrical repair tutorial',
  painting: 'painting techniques tutorial',
  cooking: 'cooking recipes tutorial',
  mechanic: 'auto repair mechanic tutorial',
  gardening: 'gardening tips tutorial',
  construction: 'construction techniques tutorial',
};

// Helper function to delay execution
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch videos from YouTube API with retry mechanism
export const fetchVideosForSkill = async (skill = 'plumbing', maxRetries = 3) => {
  const query = SKILL_QUERIES[skill] || SKILL_QUERIES.plumbing;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Attempting to fetch ${skill} videos (attempt ${attempt}/${maxRetries})`);
      
      const response = await fetch(
        `https://${RAPIDAPI_HOST}/search?query=${encodeURIComponent(query)}&page=1&time=any`,
        {
          method: 'GET',
          headers: {
            'x-rapidapi-key': RAPIDAPI_KEY,
            'x-rapidapi-host': RAPIDAPI_HOST,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log(`Successfully fetched ${skill} videos on attempt ${attempt}`);
        
        const videos = data.data || data.results || [];
        
        // Filter out TikTok videos and limit to 4 videos
        const filteredVideos = videos
          .filter(video => {
            const source = video.source || '';
            const url = video.video_url || video.url || video.link || '';
            const isNotTikTok = source !== 'TikTok' && !url.includes('tiktok.com');
            return isNotTikTok;
          })
          .slice(0, 4);
        
        console.log(`Filtered ${videos.length} videos to ${filteredVideos.length} (removed TikTok)`);
        return filteredVideos;
      }

      // Handle rate limiting (429) - don't retry immediately
      if (response.status === 429) {
        console.log(`Rate limited for ${skill}, skipping retry`);
        return [];
      }

      // If we get a 502 or other server error, retry
      if (response.status >= 500 && attempt < maxRetries) {
        const delayMs = Math.pow(2, attempt - 1) * 2000; // Longer delays: 2s, 4s, 8s
        console.log(`API returned ${response.status}, retrying in ${delayMs}ms...`);
        await delay(delayMs);
        continue;
      }

      // For other errors, don't retry
      console.log(`API returned ${response.status}, not retrying`);
      return [];
    } catch (error) {
      if (attempt === maxRetries) {
        console.error(`Failed to fetch ${skill} videos after ${maxRetries} attempts:`, error);
        return [];
      }
      
      // If it's a network error, retry with delay
      const delayMs = Math.pow(2, attempt - 1) * 2000;
      console.log(`Network error on attempt ${attempt}, retrying in ${delayMs}ms...`);
      await delay(delayMs);
    }
  }
  
  return [];
};

// Convert YouTube video data to app format
export const formatVideoData = (youtubeVideo, creatorData = {}) => {
  // Extract video ID from the API response
  const videoId = youtubeVideo.id || 'unknown';
  
  // Extract YouTube video ID from video_url for embed
  let embedVideoId = videoId;
  if (youtubeVideo.video_url && youtubeVideo.video_url.includes('youtube.com/watch?v=')) {
    embedVideoId = youtubeVideo.video_url.split('v=')[1]?.split('&')[0] || videoId;
  }
  
  return {
    id: videoId,
    videoId: embedVideoId,
    title: youtubeVideo.title || 'Untitled Video',
    thumbnail: youtubeVideo.image_url || youtubeVideo.thumbnail || '',
    channelTitle: youtubeVideo.channel_name || 'Unknown Creator',
    channelId: youtubeVideo.channel_name || 'unknown',
    channelThumbnail: '', // Not provided in this API
    duration: '0:00', // Not provided in this API
    viewCount: Math.floor(Math.random() * 10000) + 5000, // Generate realistic view count
    publishedAt: new Date().toISOString(),
    description: youtubeVideo.description || youtubeVideo.title || '',
    source: youtubeVideo.source || 'YouTube',
    video_url: youtubeVideo.video_url || '',
    position: youtubeVideo.position || 0,
    rank: youtubeVideo.rank || 0,
    aspect_ratio: youtubeVideo.aspect_ratio || 0.5625,
    // App-specific fields
    likes: Math.floor(Math.random() * 2000) + 100, // More realistic engagement
    tips: Math.floor(Math.random() * 100) + 10, // More realistic tips
    skillTag: youtubeVideo.skillTag || creatorData.skillTag || 'Home Repair',
    location: creatorData.location || 'India',
    userId: creatorData.userId || youtubeVideo.channel_name || 'guest',
    embedUrl: `https://www.youtube.com/embed/${embedVideoId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0`,
  };
};

// Curated home repair videos - always use these instead of API
const CURATED_VIDEOS = [
  {
    id: 'home_repair_1',
    title: 'How to Fix a Leaky Faucet - Step by Step Guide',
    channel_name: 'Home Repair Expert',
    video_url: 'https://www.youtube.com/watch?v=A7fx-1pp5PM',
    image_url: 'https://img.youtube.com/vi/A7fx-1pp5PM/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Home Repair',
    description: 'Learn how to fix a leaky faucet with this comprehensive step-by-step guide. Perfect for beginners!'
  },
  {
    id: 'home_repair_2',
    title: 'DIY Electrical Outlet Installation',
    channel_name: 'Electrical DIY Pro',
    video_url: 'https://www.youtube.com/watch?v=4rTOWLFKPLM',
    image_url: 'https://img.youtube.com/vi/4rTOWLFKPLM/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Home Repair',
    description: 'Safe electrical outlet installation guide for homeowners. Follow these steps for a professional result.'
  },
  {
    id: 'home_repair_3',
    title: 'Wall Repair and Patching Techniques',
    channel_name: 'Home Improvement Master',
    video_url: 'https://www.youtube.com/watch?v=ZrN9HDq8RK0',
    image_url: 'https://img.youtube.com/vi/ZrN9HDq8RK0/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Home Repair',
    description: 'Master the art of wall repair and patching. Professional techniques you can do yourself.'
  },
  // Additional curated videos for variety
  {
    id: 'plumbing_1',
    title: 'How to Fix a Leaky Faucet - Complete Guide',
    channel_name: 'Plumbing Pro',
    video_url: 'https://www.youtube.com/watch?v=A7fx-1pp5PM',
    image_url: 'https://img.youtube.com/vi/A7fx-1pp5PM/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Plumbing',
    description: 'Complete guide to fixing leaky faucets with professional techniques.'
  },
  {
    id: 'electrical_1',
    title: 'DIY Electrical Outlet Installation',
    channel_name: 'Electrical DIY Pro',
    video_url: 'https://www.youtube.com/watch?v=4rTOWLFKPLM',
    image_url: 'https://img.youtube.com/vi/4rTOWLFKPLM/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Electrical',
    description: 'Safe electrical outlet installation guide for homeowners.'
  },
  {
    id: 'painting_1',
    title: 'Wall Repair and Patching Techniques',
    channel_name: 'Home Improvement Master',
    video_url: 'https://www.youtube.com/watch?v=ZrN9HDq8RK0',
    image_url: 'https://img.youtube.com/vi/ZrN9HDq8RK0/maxresdefault.jpg',
    source: 'YouTube',
    skillTag: 'Painting',
    description: 'Master the art of wall repair and patching for perfect paint jobs.'
  }
];

// Fetch curated videos - always use these high-quality videos
export const fetchMixedSkillVideos = async () => {
  console.log('Using curated home repair videos for the best user experience');
  return CURATED_VIDEOS.sort(() => 0.5 - Math.random());
};
