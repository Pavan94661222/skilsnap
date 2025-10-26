import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ApiStatusIndicator = ({ isOnline, isUsingFallback }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isUsingFallback) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isUsingFallback]);

  if (!show && !isUsingFallback) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
      >
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-lg ${
          isUsingFallback 
            ? 'bg-yellow-500/90 text-yellow-900' 
            : isOnline 
            ? 'bg-green-500/90 text-green-900' 
            : 'bg-red-500/90 text-red-900'
        }`}>
          {isUsingFallback ? (
            <>
              <AlertCircle className="w-4 h-4" />
              <span>Using demo content - API unavailable</span>
            </>
          ) : isOnline ? (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>API connected</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4" />
              <span>Offline mode</span>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ApiStatusIndicator;
