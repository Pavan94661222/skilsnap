import React from 'react';
import { Home, Compass, PlusCircle, Briefcase, User, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = ({ activeTab, onTabChange, isGuru }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'explore', icon: Compass, label: 'Explore' },
    { id: 'upload', icon: PlusCircle, label: 'Upload', special: true, guruOnly: true },
    { id: 'recruiter', icon: Building2, label: 'Recruiters', special: true },
    { id: 'jobs', icon: Briefcase, label: 'Jobs', guruOnly: true },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const visibleTabs = tabs.filter(tab => !tab.guruOnly || isGuru);

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-30 glass-effect border-t border-dark-700 pb-safe"
    >
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.special) {
              return (
                <motion.button
                  key={tab.id}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onTabChange(tab.id)}
                  className="relative"
                >
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg -mt-6 ${
                    tab.id === 'recruiter' 
                      ? 'gradient-gold shadow-yellow-500/50' 
                      : 'gradient-primary shadow-primary-500/50'
                  }`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </motion.button>
              );
            }

            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all relative"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-primary-400' : 'text-dark-400'
                  }`}
                />
                <span
                  className={`text-xs font-medium transition-colors ${
                    isActive ? 'text-primary-400' : 'text-dark-400'
                  }`}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-primary-400"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default BottomNav;
