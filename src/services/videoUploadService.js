import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '../config/firebase';

// Upload video file to Firebase Storage
export const uploadVideo = async (file, userId, metadata = {}) => {
  try {
    // Create a unique filename
    const timestamp = Date.now();
    const fileExtension = file.name.split('.').pop();
    const fileName = `videos/${userId}/${timestamp}.${fileExtension}`;
    
    // Create storage reference
    const storageRef = ref(storage, fileName);
    
    // Upload file with metadata
    const uploadResult = await uploadBytes(storageRef, file, {
      contentType: file.type,
      customMetadata: {
        userId: userId,
        uploadedAt: timestamp.toString(),
        ...metadata
      }
    });
    
    // Get download URL
    const downloadURL = await getDownloadURL(uploadResult.ref);
    
    return {
      success: true,
      url: downloadURL,
      fileName: fileName,
      size: file.size,
      type: file.type
    };
  } catch (error) {
    console.error('Error uploading video:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Upload thumbnail image
export const uploadThumbnail = async (file, userId, videoId) => {
  try {
    const timestamp = Date.now();
    const fileExtension = file.name.split('.').pop();
    const fileName = `thumbnails/${userId}/${videoId}_${timestamp}.${fileExtension}`;
    
    const storageRef = ref(storage, fileName);
    const uploadResult = await uploadBytes(storageRef, file, {
      contentType: file.type,
      customMetadata: {
        userId: userId,
        videoId: videoId,
        uploadedAt: timestamp.toString()
      }
    });
    
    const downloadURL = await getDownloadURL(uploadResult.ref);
    
    return {
      success: true,
      url: downloadURL,
      fileName: fileName
    };
  } catch (error) {
    console.error('Error uploading thumbnail:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Delete video from storage
export const deleteVideo = async (fileName) => {
  try {
    const storageRef = ref(storage, fileName);
    await deleteObject(storageRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting video:', error);
    return { success: false, error: error.message };
  }
};

// Generate thumbnail from video file
export const generateThumbnail = (file) => {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    video.addEventListener('loadeddata', () => {
      // Set canvas dimensions
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Seek to 1 second or 10% of video duration
      video.currentTime = Math.min(1, video.duration * 0.1);
    });
    
    video.addEventListener('seeked', () => {
      // Draw video frame to canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          resolve(null);
        }
      }, 'image/jpeg', 0.8);
    });
    
    video.addEventListener('error', () => {
      resolve(null);
    });
    
    // Load video
    video.src = URL.createObjectURL(file);
    video.load();
  });
};

// Validate video file
export const validateVideoFile = (file) => {
  const maxSize = 100 * 1024 * 1024; // 100MB
  const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo'];
  
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size must be less than 100MB' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only MP4, WebM, MOV, and AVI files are supported' };
  }
  
  return { valid: true };
};

// Get file size in human readable format
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Get video duration
export const getVideoDuration = (file) => {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    
    video.addEventListener('loadedmetadata', () => {
      resolve(video.duration);
    });
    
    video.addEventListener('error', () => {
      resolve(0);
    });
    
    video.src = URL.createObjectURL(file);
    video.load();
  });
};
