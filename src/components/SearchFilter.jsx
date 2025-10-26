import React, { useState } from 'react';
import { Search, Filter, X, MapPin, Award, Clock, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchFilter = ({ onSearch, onFilter, isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    skill: '',
    location: '',
    experience: '',
    rating: '',
    priceRange: '',
    availability: ''
  });

  const skills = ['Home Repair', 'Plumbing', 'Welding', 'Carpentry', 'Farming', 'Electrical', 'Painting', 'Cooking', 'Mechanic', 'Gardening', 'Construction'];
  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat'];
  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const ratings = ['4+ Stars', '4.5+ Stars', '5 Stars'];
  const priceRanges = ['Under ₹500', '₹500-1000', '₹1000-2000', '₹2000+'];
  const availabilityOptions = ['Available Now', 'Available Today', 'Available This Week'];

  const handleSearch = () => {
    onSearch(searchTerm);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      skill: '',
      location: '',
      experience: '',
      rating: '',
      priceRange: '',
      availability: ''
    };
    setFilters(emptyFilters);
    onFilter(emptyFilters);
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-dark-900 rounded-t-3xl border-t border-dark-700 max-h-[80vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-dark-900 border-b border-dark-700 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Search & Filter</h2>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
                <input
                  type="text"
                  placeholder="Search skills, experts, or services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 gradient-primary text-white px-4 py-1.5 rounded-lg text-sm font-semibold"
                >
                  Search
                </motion.button>
              </div>
            </div>

            {/* Filters */}
            <div className="p-4 space-y-6">
              {/* Skill Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-primary-400" />
                  <h3 className="text-lg font-semibold text-white">Skill Category</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => handleFilterChange('skill', filters.skill === skill ? '' : skill)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filters.skill === skill
                          ? 'gradient-primary text-white shadow-lg shadow-primary-500/30'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-green-400" />
                  <h3 className="text-lg font-semibold text-white">Location</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {locations.map(location => (
                    <button
                      key={location}
                      onClick={() => handleFilterChange('location', filters.location === location ? '' : location)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filters.location === location
                          ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-lg font-semibold text-white">Experience Level</h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {experienceLevels.map(level => (
                    <button
                      key={level}
                      onClick={() => handleFilterChange('experience', filters.experience === level ? '' : level)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        filters.experience === level
                          ? 'gradient-gold text-white shadow-lg shadow-yellow-500/30'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-lg font-semibold text-white">Rating</h3>
                </div>
                <div className="space-y-2">
                  {ratings.map(rating => (
                    <button
                      key={rating}
                      onClick={() => handleFilterChange('rating', filters.rating === rating ? '' : rating)}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                        filters.rating === rating
                          ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">💰</span>
                  <h3 className="text-lg font-semibold text-white">Price Range</h3>
                </div>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <button
                      key={range}
                      onClick={() => handleFilterChange('priceRange', filters.priceRange === range ? '' : range)}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                        filters.priceRange === range
                          ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability Filter */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">Availability</h3>
                </div>
                <div className="space-y-2">
                  {availabilityOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('availability', filters.availability === option ? '' : option)}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                        filters.availability === option
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50'
                          : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white border border-dark-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-dark-700">
                {hasActiveFilters && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={clearFilters}
                    className="flex-1 px-6 py-3 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-all border border-dark-700"
                  >
                    Clear All
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 gradient-primary text-white py-3 rounded-xl font-semibold shadow-lg shadow-primary-500/30"
                >
                  Apply Filters
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchFilter;
