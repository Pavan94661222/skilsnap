import React, { useState } from 'react';
import { X, Briefcase, MapPin, Coins, Phone, MessageSquare, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HireModal = ({ video, onClose, onConfirm }) => {
  const [step, setStep] = useState(1); // 1: Confirm, 2: Contact Details, 3: Success
  const [contactDetails, setContactDetails] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleConfirm = () => {
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(contactDetails);
    setStep(3);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg glass-effect rounded-2xl border border-dark-700 overflow-hidden"
        >
          {/* Header */}
          <div className="gradient-primary p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Hire Expert</h2>
                <p className="text-white/80 text-sm">Connect with local professional</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Creator Info */}
                <div className="flex items-center gap-4 p-4 bg-dark-800 rounded-xl">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center ring-2 ring-primary-500/30">
                    <span className="text-white font-bold text-xl">
                      {video?.channelTitle?.[0]?.toUpperCase() || 'G'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg">{video?.channelTitle}</h3>
                    <div className="flex items-center gap-2 text-dark-300 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{video?.location}</span>
                    </div>
                    <div className="inline-flex items-center gap-1 mt-1 px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
                      <Coins className="w-3 h-3" />
                      <span>{video?.tips || 0} V-Coins earned</span>
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div className="space-y-3">
                  <h4 className="text-white font-semibold">Service Details</h4>
                  <div className="p-4 bg-dark-800 rounded-xl space-y-2">
                    <p className="text-dark-300 text-sm">Skill Category</p>
                    <p className="text-white font-semibold">{video?.skillTag}</p>
                  </div>
                  <div className="p-4 bg-dark-800 rounded-xl space-y-2">
                    <p className="text-dark-300 text-sm">Video Tutorial</p>
                    <p className="text-white font-semibold line-clamp-2">{video?.title}</p>
                  </div>
                </div>

                {/* Pricing Info */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-dark-300 text-sm">Connection Fee</p>
                      <p className="text-yellow-400 font-bold text-xl">50 V-Coins</p>
                    </div>
                    <Coins className="w-8 h-8 text-yellow-400" />
                  </div>
                  <p className="text-dark-400 text-xs mt-2">
                    This fee will be deducted from the expert's account when they accept your request
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 px-6 py-3 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-all"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirm}
                    className="flex-1 px-6 py-3 gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30"
                  >
                    Continue
                  </motion.button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-white mb-4">Your Contact Details</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={contactDetails.name}
                      onChange={(e) => setContactDetails({ ...contactDetails, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
                      <input
                        type="tel"
                        value={contactDetails.phone}
                        onChange={(e) => setContactDetails({ ...contactDetails, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Message (Optional)
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-dark-500" />
                      <textarea
                        value={contactDetails.message}
                        onChange={(e) => setContactDetails({ ...contactDetails, message: e.target.value })}
                        placeholder="Describe your requirements..."
                        rows="4"
                        className="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 px-6 py-3 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-all"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="flex-1 px-6 py-3 gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30"
                    >
                      Send Request
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-3">Request Sent!</h3>
                <p className="text-dark-300 mb-6">
                  The expert will contact you shortly on your provided phone number.
                </p>
                <div className="p-4 bg-dark-800 rounded-xl">
                  <p className="text-dark-400 text-sm">
                    You'll receive a confirmation call within 24 hours
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HireModal;
