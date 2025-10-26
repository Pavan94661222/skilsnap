import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Briefcase, Star, MessageCircle, Phone, Mail, Award, TrendingUp, Users, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

const RecruiterPortal = ({ onClose, currentUser }) => {
  const [activeTab, setActiveTab] = useState('candidates');
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showJobModal, setShowJobModal] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    skillRequired: '',
    description: '',
    salary: '',
    experience: '',
    type: 'Full-time'
  });

  const skills = ['Home Repair', 'Plumbing', 'Welding', 'Carpentry', 'Farming', 'Electrical', 'Painting', 'Cooking', 'Mechanic', 'Gardening', 'Construction'];
  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat'];

  // Load candidates from user profiles
  useEffect(() => {
    const candidatesRef = collection(db, 'artifacts/skilsnap-mvp/users');
    const q = query(candidatesRef, where('isGuru', '==', true));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const candidatesData = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.profiles && data.profiles.profile) {
          candidatesData.push({
            id: doc.id,
            ...data.profiles.profile,
            videos: data.videos || 0,
            totalEarnings: data.totalEarnings || 0
          });
        }
      });
      setCandidates(candidatesData);
    });

    return () => unsubscribe();
  }, []);

  // Load job postings
  useEffect(() => {
    const jobsRef = collection(db, 'artifacts/skilsnap-mvp/public/data/jobs');
    const q = query(jobsRef, orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = [];
      snapshot.forEach((doc) => {
        jobsData.push({ id: doc.id, ...doc.data() });
      });
      setJobs(jobsData);
    });

    return () => unsubscribe();
  }, []);

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.skillTag?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = !selectedSkill || candidate.skillTag === selectedSkill;
    const matchesLocation = !selectedLocation || candidate.location?.includes(selectedLocation);
    
    return matchesSearch && matchesSkill && matchesLocation;
  });

  const handleContactCandidate = async (candidateId) => {
    try {
      await addDoc(collection(db, 'artifacts/skilsnap-mvp/public/data/recruiterContacts'), {
        recruiterId: currentUser.id,
        candidateId: candidateId,
        recruiterName: currentUser.name,
        candidateName: candidates.find(c => c.id === candidateId)?.name,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      alert('Contact request sent to candidate!');
    } catch (error) {
      console.error('Error contacting candidate:', error);
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'artifacts/skilsnap-mvp/public/data/jobs'), {
        ...newJob,
        recruiterId: currentUser.id,
        recruiterName: currentUser.name,
        status: 'active',
        applications: 0,
        createdAt: serverTimestamp()
      });
      setShowJobModal(false);
      setNewJob({
        title: '',
        company: '',
        location: '',
        skillRequired: '',
        description: '',
        salary: '',
        experience: '',
        type: 'Full-time'
      });
    } catch (error) {
      console.error('Error creating job:', error);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-dark-900/95 backdrop-blur-sm border-b border-dark-700">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Recruiter Portal</h1>
              <p className="text-dark-400 text-sm">Find & Hire Skilled Professionals</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-dark-700">
          <button
            onClick={() => setActiveTab('candidates')}
            className={`flex-1 py-3 px-4 text-center font-semibold transition-all ${
              activeTab === 'candidates'
                ? 'text-primary-400 border-b-2 border-primary-400'
                : 'text-dark-400 hover:text-white'
            }`}
          >
            Candidates
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex-1 py-3 px-4 text-center font-semibold transition-all ${
              activeTab === 'jobs'
                ? 'text-primary-400 border-b-2 border-primary-400'
                : 'text-dark-400 hover:text-white'
            }`}
          >
            Job Board
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-500" />
            <input
              type="text"
              placeholder="Search candidates or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
          >
            <option value="">All Skills</option>
            {skills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="px-4">
        {activeTab === 'candidates' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                {filteredCandidates.length} Skilled Professionals
              </h2>
            </div>

            <div className="grid gap-4">
              {filteredCandidates.map((candidate, index) => (
                <motion.div
                  key={candidate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6 border border-dark-700 hover:border-primary-500/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center ring-2 ring-yellow-500/30">
                      <span className="text-white font-bold text-xl">
                        {candidate.name?.[0]?.toUpperCase() || 'G'}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{candidate.name}</h3>
                          <div className="flex items-center gap-2 text-dark-300 text-sm mb-2">
                            <MapPin className="w-4 h-4" />
                            <span>{candidate.location}</span>
                          </div>
                          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-500/20 text-primary-400 text-sm font-semibold">
                            <Award className="w-4 h-4" />
                            {candidate.skillTag} Expert
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-yellow-400 text-sm mb-1">
                            <Star className="w-4 h-4 fill-current" />
                            <span>4.8</span>
                          </div>
                          <div className="text-dark-400 text-xs">
                            {candidate.videos || 0} videos
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mt-4 text-sm text-dark-300">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{candidate.totalEarnings || 0} V-Coins earned</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{Math.floor(Math.random() * 1000) + 100} views</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleContactCandidate(candidate.id)}
                          className="flex-1 gradient-primary text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Contact
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-4 py-2 bg-dark-800 text-white rounded-lg font-semibold flex items-center justify-center gap-2 border border-dark-700 hover:bg-dark-700 transition-all"
                        >
                          <Phone className="w-4 h-4" />
                          Call
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Job Postings</h2>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowJobModal(true)}
                className="gradient-primary text-white py-2 px-4 rounded-lg font-semibold flex items-center gap-2"
              >
                <Briefcase className="w-4 h-4" />
                Post Job
              </motion.button>
            </div>

            <div className="grid gap-4">
              {jobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6 border border-dark-700 hover:border-primary-500/50 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                      <p className="text-primary-400 font-semibold mb-2">{job.company}</p>
                      <div className="flex items-center gap-4 text-dark-300 text-sm mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          <span>{job.skillRequired}</span>
                        </div>
                      </div>
                      <p className="text-dark-300 text-sm line-clamp-2">{job.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <span className="text-green-400 font-semibold">₹{job.salary}</span>
                        <span className="text-dark-400">{job.experience} experience</span>
                        <span className="text-dark-400">{job.applications || 0} applications</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Job Creation Modal */}
      <AnimatePresence>
        {showJobModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowJobModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-effect rounded-2xl p-6 border border-dark-700 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Post New Job</h2>
                <button
                  onClick={() => setShowJobModal(false)}
                  className="w-10 h-10 rounded-full hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleCreateJob} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Job Title
                    </label>
                    <input
                      type="text"
                      value={newJob.title}
                      onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                      placeholder="e.g., Senior Plumber"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                      placeholder="Your company name"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      placeholder="e.g., Mumbai, Maharashtra"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Skill Required
                    </label>
                    <select
                      value={newJob.skillRequired}
                      onChange={(e) => setNewJob({ ...newJob, skillRequired: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    >
                      <option value="">Select skill</option>
                      {skills.map(skill => (
                        <option key={skill} value={skill}>{skill}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Job Description
                  </label>
                  <textarea
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    placeholder="Describe the job requirements, responsibilities, and benefits..."
                    rows="4"
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Salary Range
                    </label>
                    <input
                      type="text"
                      value={newJob.salary}
                      onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                      placeholder="e.g., 25,000 - 40,000"
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Experience Required
                    </label>
                    <select
                      value={newJob.experience}
                      onChange={(e) => setNewJob({ ...newJob, experience: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    >
                      <option value="">Select experience</option>
                      <option value="0-1 years">0-1 years</option>
                      <option value="1-3 years">1-3 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Job Type
                    </label>
                    <select
                      value={newJob.type}
                      onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      required
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Freelance">Freelance</option>
                    </select>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full gradient-primary text-white py-4 rounded-xl font-semibold shadow-lg shadow-primary-500/30"
                >
                  Post Job
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RecruiterPortal;
