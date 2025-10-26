import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  onSnapshot,
  increment,
  query,
  orderBy,
  limit,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

const APP_ID = 'skilsnap-mvp';

// User Profile Operations
export const createUserProfile = async (userId, profileData) => {
  try {
    const profileRef = doc(db, `artifacts/${APP_ID}/users/${userId}/profiles`, 'profile');
    await setDoc(profileRef, {
      ...profileData,
      vCoins: profileData.vCoins || 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
};

export const getUserProfile = async (userId) => {
  try {
    const profileRef = doc(db, `artifacts/${APP_ID}/users/${userId}/profiles`, 'profile');
    const profileSnap = await getDoc(profileRef);
    
    if (profileSnap.exists()) {
      return { id: profileSnap.id, ...profileSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
};

export const updateUserProfile = async (userId, updates) => {
  try {
    const profileRef = doc(db, `artifacts/${APP_ID}/users/${userId}/profiles`, 'profile');
    await updateDoc(profileRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Listen to user profile changes
export const listenToUserProfile = (userId, callback) => {
  const profileRef = doc(db, `artifacts/${APP_ID}/users/${userId}/profiles`, 'profile');
  return onSnapshot(profileRef, (doc) => {
    if (doc.exists()) {
      callback({ id: doc.id, ...doc.data() });
    } else {
      callback(null);
    }
  });
};

// Video Operations
export const createVideo = async (videoData) => {
  try {
    const videosRef = collection(db, `artifacts/${APP_ID}/public/data/videos`);
    const docRef = await addDoc(videosRef, {
      ...videoData,
      likes: videoData.likes || 0,
      tips: videoData.tips || 0,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating video:', error);
    throw error;
  }
};

// Listen to videos
export const listenToVideos = (callback) => {
  const videosRef = collection(db, `artifacts/${APP_ID}/public/data/videos`);
  const q = query(videosRef, orderBy('createdAt', 'desc'), limit(50));
  
  return onSnapshot(q, (snapshot) => {
    const videos = [];
    snapshot.forEach((doc) => {
      videos.push({ id: doc.id, ...doc.data() });
    });
    callback(videos);
  });
};

// V-Coin Operations
export const tipCreator = async (videoId, creatorUserId, tipAmount = 10) => {
  try {
    // Update video tips count
    const videoRef = doc(db, `artifacts/${APP_ID}/public/data/videos`, videoId);
    await updateDoc(videoRef, {
      tips: increment(tipAmount),
    });

    // Update creator's V-Coins
    const profileRef = doc(db, `artifacts/${APP_ID}/users/${creatorUserId}/profiles`, 'profile');
    await updateDoc(profileRef, {
      vCoins: increment(tipAmount),
      updatedAt: serverTimestamp(),
    });

    return true;
  } catch (error) {
    console.error('Error tipping creator:', error);
    throw error;
  }
};

// Like video
export const likeVideo = async (videoId) => {
  try {
    const videoRef = doc(db, `artifacts/${APP_ID}/public/data/videos`, videoId);
    await updateDoc(videoRef, {
      likes: increment(1),
    });
    return true;
  } catch (error) {
    console.error('Error liking video:', error);
    throw error;
  }
};

// Hire request (for future implementation)
export const createHireRequest = async (requestData) => {
  try {
    const hireRef = collection(db, `artifacts/${APP_ID}/public/data/hireRequests`);
    const docRef = await addDoc(hireRef, {
      ...requestData,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating hire request:', error);
    throw error;
  }
};
