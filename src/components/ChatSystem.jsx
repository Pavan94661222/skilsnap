import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, MoreVertical, ArrowLeft, Smile, Paperclip } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, onSnapshot, query, where, orderBy, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

const ChatSystem = ({ onClose, currentUser, otherUser, chatId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load messages
  useEffect(() => {
    if (!chatId) return;

    const messagesRef = collection(db, 'artifacts/skilsnap-mvp/public/data/chats', chatId, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messagesData = [];
      snapshot.forEach((doc) => {
        messagesData.push({ id: doc.id, ...doc.data() });
      });
      setMessages(messagesData);
    });

    return () => unsubscribe();
  }, [chatId]);

  // Mark messages as read
  useEffect(() => {
    if (messages.length > 0) {
      const unreadMessages = messages.filter(msg => 
        msg.senderId !== currentUser.id && !msg.read
      );
      
      if (unreadMessages.length > 0) {
        unreadMessages.forEach(msg => {
          updateDoc(doc(db, 'artifacts/skilsnap-mvp/public/data/chats', chatId, 'messages', msg.id), {
            read: true,
            readAt: serverTimestamp()
          });
        });
      }
    }
  }, [messages, currentUser.id, chatId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !chatId) return;

    try {
      await addDoc(collection(db, 'artifacts/skilsnap-mvp/public/data/chats', chatId, 'messages'), {
        senderId: currentUser.id,
        senderName: currentUser.name,
        text: newMessage.trim(),
        read: false,
        createdAt: serverTimestamp()
      });

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="h-screen bg-dark-900 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-dark-700 bg-dark-800">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-dark-700 flex items-center justify-center text-white transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center ring-2 ring-primary-500/30">
            <span className="text-white font-bold text-lg">
              {otherUser?.name?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
          
          <div>
            <h3 className="text-white font-semibold">{otherUser?.name || 'Unknown User'}</h3>
            <p className="text-dark-400 text-sm">
              {otherUser?.isGuru ? `${otherUser.skillTag} Expert` : 'Learner'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <Phone className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <Video className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <MoreVertical className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full glass-effect flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <p className="text-dark-400">Start a conversation</p>
            </div>
          </div>
        ) : (
          messages.map((message, index) => {
            const isOwn = message.senderId === currentUser.id;
            const showDate = index === 0 || 
              formatDate(messages[index - 1].createdAt) !== formatDate(message.createdAt);

            return (
              <div key={message.id}>
                {showDate && (
                  <div className="text-center my-4">
                    <span className="px-3 py-1 bg-dark-800 text-dark-400 text-sm rounded-full">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>
                )}
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md ${isOwn ? 'order-2' : 'order-1'}`}>
                    {!isOwn && (
                      <p className="text-dark-400 text-xs mb-1 ml-2">{message.senderName}</p>
                    )}
                    
                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        isOwn
                          ? 'gradient-primary text-white rounded-br-md'
                          : 'bg-dark-800 text-white rounded-bl-md'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        isOwn ? 'text-white/70' : 'text-dark-400'
                      }`}>
                        {formatTime(message.createdAt)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })
        )}
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-dark-800 px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-dark-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-dark-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-dark-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-dark-700 bg-dark-800">
        <form onSubmit={sendMessage} className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <Paperclip className="w-5 h-5" />
          </motion.button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-2xl text-white placeholder-dark-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all pr-12"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <Smile className="w-4 h-4" />
            </motion.button>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!newMessage.trim()}
            className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </form>
      </div>
    </div>
  );
};

export default ChatSystem;
