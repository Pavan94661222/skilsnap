import React, { useState } from 'react';
import { Phone, ArrowRight, Sparkles, Video, TrendingUp, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const AuthScreen = ({ onAuthenticate }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isGuru, setIsGuru] = useState(false);
  const [name, setName] = useState('');
  const [skillTag, setSkillTag] = useState('');
  const [location, setLocation] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      setIsOtpSent(true);
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length === 6) {
      onAuthenticate({
        phoneNumber,
        isGuru,
        name: name || `User${phoneNumber.slice(-4)}`,
        skillTag: skillTag || 'General',
        location: location || 'India',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-4 shadow-lg shadow-primary-500/50"
          >
            <Video className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            SkilSnap
            <Sparkles className="w-6 h-6 text-yellow-400" />
          </h1>
          <p className="text-dark-300 text-lg">Learn Skills. Hire Experts.</p>
        </div>

        {/* Features Highlight */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass-effect rounded-xl p-4 text-center border border-dark-700"
          >
            <TrendingUp className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-xs text-dark-300">Trending Skills</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass-effect rounded-xl p-4 text-center border border-dark-700"
          >
            <Award className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
            <p className="text-xs text-dark-300">Expert Gurus</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass-effect rounded-xl p-4 text-center border border-dark-700"
          >
            <Video className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-xs text-dark-300">Short Videos</p>
          </motion.div>
        </div>

        {/* Auth Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-2xl p-8 border border-dark-700 shadow-2xl"
        >
          {/* User Type Toggle */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setIsGuru(false)}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                !isGuru
                  ? 'gradient-primary text-white shadow-lg shadow-primary-500/30'
                  : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
              }`}
            >
              I'm a Learner
            </button>
            <button
              onClick={() => setIsGuru(true)}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                isGuru
                  ? 'gradient-gold text-white shadow-lg shadow-yellow-500/30'
                  : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
              }`}
            >
              I'm a Guru
            </button>
          </div>

          {!isOtpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit number"
                    className="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={phoneNumber.length !== 10}
                className="w-full gradient-primary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-primary-500/50 transition-all"
              >
                Send OTP
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit OTP"
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white text-center text-2xl tracking-widest placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                  required
                />
              </div>

              {isGuru && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Your Skill
                    </label>
                    <select
                      value={skillTag}
                      onChange={(e) => setSkillTag(e.target.value)}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    >
                      <option value="">Select your skill</option>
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
                      Your Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Mumbai, Maharashtra"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>
                </>
              )}

              {!isGuru && (
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Your Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Mumbai, Maharashtra"
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    required
                  />
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={otp.length !== 6 || !name}
                className="w-full gradient-primary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-primary-500/50 transition-all"
              >
                Start Learning
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  setIsOtpSent(false);
                  setOtp('');
                }}
                className="w-full text-dark-400 text-sm hover:text-primary-400 transition-colors"
              >
                Change phone number
              </button>
            </form>
          )}
        </motion.div>

        {/* Footer */}
        <p className="text-center text-dark-500 text-sm mt-6">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
};

export default AuthScreen;
