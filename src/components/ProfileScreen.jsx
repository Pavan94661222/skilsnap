import React, { useState, useRef } from 'react';
import { Coins, Award, MapPin, TrendingUp, Video, Edit3, Upload, X, Camera, FileVideo, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { uploadVideo, generateThumbnail, validateVideoFile, formatFileSize, getVideoDuration } from '../services/videoUploadService';
import { createVideo } from '../services/firestoreService';

const ProfileScreen = ({ user, onUpload, onClose }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    skillTag: user?.skillTag || '',
    location: user?.location || '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStep, setUploadStep] = useState(1); // 1: File selection, 2: Details, 3: Uploading, 4: Complete
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validation = validateVideoFile(file);
      if (validation.valid) {
        setSelectedFile(file);
        setUploadStep(2);
      } else {
        alert(validation.error);
      }
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadStep(3);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      // Upload video
      const uploadResult = await uploadVideo(selectedFile, user.id, {
        title: uploadForm.title,
        skillTag: uploadForm.skillTag,
        location: uploadForm.location
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (uploadResult.success) {
        // Generate thumbnail
        const thumbnail = await generateThumbnail(selectedFile);
        
        // Create video document in Firestore
        const videoId = await createVideo({
          userId: user.id,
          title: uploadForm.title,
          skillTag: uploadForm.skillTag,
          location: uploadForm.location,
          videoUrl: uploadResult.url,
          thumbnailUrl: thumbnail ? URL.createObjectURL(thumbnail) : '',
          channelTitle: user.name,
          channelId: user.id,
          description: `${uploadForm.skillTag} tutorial by ${user.name}`,
          likes: 0,
          tips: 0,
          duration: await getVideoDuration(selectedFile),
          fileSize: uploadResult.size,
          fileName: uploadResult.fileName
        });

        setUploadStep(4);
        setTimeout(() => {
          setShowUploadModal(false);
          resetUploadForm();
          onUpload({ ...uploadForm, videoId });
        }, 2000);
      } else {
        throw new Error(uploadResult.error);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed: ' + error.message);
      setUploadStep(2);
    } finally {
      setIsUploading(false);
    }
  };

  const resetUploadForm = () => {
    setUploadForm({ title: '', skillTag: user?.skillTag || '', location: user?.location || '' });
    setSelectedFile(null);
    setUploadProgress(0);
    setUploadStep(1);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const stats = [
    { label: 'V-Coins Earned', value: user?.vCoins || 0, icon: Coins, color: 'text-yellow-400' },
    { label: 'Videos Posted', value: Math.floor(Math.random() * 50) + 10, icon: Video, color: 'text-primary-400' },
    { label: 'Total Views', value: `${Math.floor(Math.random() * 50) + 10}K`, icon: TrendingUp, color: 'text-green-400' },
  ];

  return (
    <div className="min-h-screen bg-dark-900 pb-20">
      {/* Header */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-800"></div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
        >
          <X className="w-6 h-6" />
        </button>
        
        {/* Profile Picture */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="absolute -bottom-16 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center ring-8 ring-dark-900 shadow-2xl">
            <span className="text-white font-bold text-5xl">
              {user?.name?.[0]?.toUpperCase() || 'G'}
            </span>
          </div>
          {user?.isGuru && (
            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full gradient-gold flex items-center justify-center ring-4 ring-dark-900">
              <Award className="w-6 h-6 text-white" />
            </div>
          )}
        </motion.div>
      </div>

      {/* Profile Info */}
      <div className="mt-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{user?.name}</h1>
          <div className="flex items-center justify-center gap-2 text-dark-300 mb-3">
            <MapPin className="w-4 h-4" />
            <span>{user?.location}</span>
          </div>
          {user?.isGuru && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-gold">
              <Award className="w-4 h-4 text-white" />
              <span className="text-white font-semibold">{user?.skillTag} Expert</span>
            </div>
          )}
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-xl p-4 text-center border border-dark-700"
            >
              <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-dark-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        {user?.isGuru && (
          <div className="space-y-3 mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowUploadModal(true)}
              className="w-full gradient-primary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30"
            >
              <Upload className="w-5 h-5" />
              Upload New Video
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-dark-800 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 border border-dark-700 hover:bg-dark-700 transition-all"
            >
              <Edit3 className="w-5 h-5" />
              Edit Profile
            </motion.button>
          </div>
        )}

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-xl p-6 border border-dark-700"
        >
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-yellow-400" />
            Achievements
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-dark-800 rounded-lg">
              <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Top Creator</h4>
                <p className="text-dark-400 text-sm">Earned 1000+ V-Coins</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-dark-800 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Content Master</h4>
                <p className="text-dark-400 text-sm">Posted 50+ videos</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !isUploading && setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass-effect rounded-2xl p-6 border border-dark-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Upload Video</h2>
                {!isUploading && (
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="w-10 h-10 rounded-full hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                )}
              </div>

              {/* Step 1: File Selection */}
              {uploadStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                      <Camera className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Select Video File</h3>
                    <p className="text-dark-400">Choose a video file to upload (MP4, WebM, MOV, AVI)</p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openFileDialog}
                    className="w-full gradient-primary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30"
                  >
                    <FileVideo className="w-5 h-5" />
                    Choose Video File
                  </motion.button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </motion.div>
              )}

              {/* Step 2: Video Details */}
              {uploadStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {selectedFile && (
                    <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
                      <div className="flex items-center gap-3">
                        <FileVideo className="w-8 h-8 text-primary-400" />
                        <div className="flex-1">
                          <p className="text-white font-semibold">{selectedFile.name}</p>
                          <p className="text-dark-400 text-sm">{formatFileSize(selectedFile.size)}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleUpload} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">
                        Video Title
                      </label>
                      <input
                        type="text"
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                        placeholder="e.g., How to fix a leaky faucet"
                        className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">
                        Skill Tag
                      </label>
                      <select
                        value={uploadForm.skillTag}
                        onChange={(e) => setUploadForm({ ...uploadForm, skillTag: e.target.value })}
                        className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                        required
                      >
                        <option value="Home Repair">Home Repair</option>
                        <option value="Plumbing">Plumbing</option>
                        <option value="Welding">Welding</option>
                        <option value="Carpentry">Carpentry</option>
                        <option value="Farming">Farming</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Painting">Painting</option>
                        <option value="Cooking">Cooking</option>
                        <option value="Mechanic">Auto Mechanic</option>
                        <option value="Gardening">Gardening</option>
                        <option value="Construction">Construction</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={uploadForm.location}
                        onChange={(e) => setUploadForm({ ...uploadForm, location: e.target.value })}
                        placeholder="Your service area"
                        className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                        required
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setUploadStep(1)}
                        className="flex-1 px-6 py-3 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-all"
                      >
                        Back
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="flex-1 gradient-primary text-white py-3 rounded-xl font-semibold shadow-lg shadow-primary-500/30"
                      >
                        Upload Video
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 3: Uploading */}
              {uploadStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center space-y-6"
                >
                  <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto">
                    <Upload className="w-12 h-12 text-white animate-pulse" />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Uploading Video...</h3>
                    <p className="text-dark-400">Please wait while we process your video</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-dark-300">
                      <span>Progress</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-dark-800 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Complete */}
              {uploadStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto"
                  >
                    <CheckCircle className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Upload Complete!</h3>
                    <p className="text-dark-400">Your video has been successfully uploaded and is now live</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileScreen;
