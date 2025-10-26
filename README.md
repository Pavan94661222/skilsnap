# 🎥 SkilSnap MVP - Learn Skills, Hire Experts

SkilSnap is a modern short-form video platform that connects learners with skilled professionals (Gurus) in vocational and practical trades. Watch skill videos, tip creators with V-Coins, and hire local experts directly from the app.

## 🌟 Features

### Core Features
- **📱 Vertical Video Feed**: TikTok-style infinite scroll with autoplay
- **🎓 Skill-Based Content**: Plumbing, Welding, Carpentry, Farming, and more
- **💰 V-Coin Tipping**: Digital tipping system to reward creators
- **👨‍🔧 Direct Hiring**: Connect with local experts for services
- **📍 Location-Based**: Find skilled professionals in your area
- **🎨 Beautiful UI**: Modern, dark-mode interface with smooth animations

### Advanced Features
- **🔍 Advanced Search & Filtering**: Find experts by skill, location, experience, rating
- **💼 LinkedIn-Style Recruiter Portal**: Professional job board and talent discovery
- **💬 Real-Time Chat System**: Direct messaging between users and recruiters
- **📹 Real Video Upload**: Firebase Storage integration for actual video uploads
- **🔔 Push Notifications**: Real-time alerts for hire requests, tips, and messages
- **📊 Analytics Dashboard**: Creator insights and performance metrics

### User Types
1. **Learners**: Browse skills, tip creators, hire experts
2. **Gurus**: Upload content, earn V-Coins, get hired for services
3. **Recruiters**: Post jobs, discover talent, manage applications

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Firebase project (credentials provided)
- RapidAPI key for YouTube search

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Setup**
All environment variables are already configured in `.env`:
- Firebase credentials
- RapidAPI key for YouTube integration

3. **Run Development Server**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

4. **Build for Production**
```bash
npm run build
```

## 📁 Project Structure

```
skillsnap/
├── src/
│   ├── components/          # React components
│   │   ├── AuthScreen.jsx   # Authentication UI
│   │   ├── VideoFeed.jsx    # Main video feed
│   │   ├── ProfileScreen.jsx # User profile
│   │   ├── HireModal.jsx    # Hiring modal
│   │   ├── BottomNav.jsx    # Bottom navigation
│   │   ├── RecruiterPortal.jsx # LinkedIn-style recruiter portal
│   │   ├── SearchFilter.jsx # Advanced search and filtering
│   │   └── ChatSystem.jsx   # Real-time chat system
│   ├── config/
│   │   └── firebase.js      # Firebase configuration
│   ├── services/
│   │   ├── firestoreService.js  # Firestore operations
│   │   ├── youtubeApi.js        # YouTube API integration
│   │   ├── videoUploadService.js # Video upload with Firebase Storage
│   │   └── notificationService.js # Push notifications
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .env.example             # Environment variables template
├── firestore.rules          # Firebase security rules
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── tailwind.config.js       # Tailwind CSS config
```

## 🎯 User Flows

### Learner Journey
1. **Sign Up** → Enter phone number → Verify OTP → Set name & location
2. **Watch Videos** → Scroll through skill tutorials
3. **Engage** → Like videos, tip creators with V-Coins
4. **Hire** → Click "Hire Me" → Fill contact details → Connect with expert

### Guru Journey
1. **Sign Up** → Select "I'm a Guru" → Choose skill & location
2. **Upload Content** → Go to Profile → Upload Video → Add details
3. **Earn** → Receive V-Coins from tips
4. **Get Hired** → Receive service requests from learners

## 🔥 Firebase Collections

### User Profiles
**Path**: `/artifacts/skilsnap-mvp/users/{userId}/profiles/profile`

```javascript
{
  name: string,
  phoneNumber: string,
  isGuru: boolean,
  skillTag: string,
  location: string,
  vCoins: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Videos
**Path**: `/artifacts/skilsnap-mvp/public/data/videos/{videoId}`

```javascript
{
  userId: string,
  title: string,
  skillTag: string,
  videoUrl: string,
  channelTitle: string,
  location: string,
  likes: number,
  tips: number,
  createdAt: timestamp
}
```

### Hire Requests
**Path**: `/artifacts/skilsnap-mvp/public/data/hireRequests/{requestId}`

```javascript
{
  videoId: string,
  creatorUserId: string,
  learnerUserId: string,
  learnerName: string,
  learnerPhone: string,
  message: string,
  status: string,
  createdAt: timestamp
}
```

## 🎨 UI Features

### Advanced Animations
- Framer Motion for smooth page transitions
- Interactive button feedback with scale effects
- Floating V-Coin animations on tips
- Gradient overlays and glass-morphism effects

### Responsive Design
- Mobile-first approach
- Touch gestures for video navigation (swipe up/down)
- Mouse wheel support for desktop

### Design System
- **Primary Color**: Sky Blue (#0ea5e9)
- **Gold Accent**: For V-Coins and Guru badges
- **Dark Theme**: Professional dark mode UI
- **Glass Effects**: Modern frosted glass aesthetics

## 🔧 Technologies Used

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Firebase (Firestore + Auth)
- **Video API**: YouTube via RapidAPI

## 📝 Development Workflow

### Phase 1: Authentication ✅
- Phone/OTP simulation
- User profile creation
- Guru/Learner toggle

### Phase 2: Video Feed ✅
- YouTube API integration
- Vertical scroll feed
- Video player with autoplay

### Phase 3: Creator Features ✅
- Profile screen
- Upload simulation
- V-Coin balance display

### Phase 4: Monetization ✅
- V-Coin tipping system
- Hire Me modal
- Contact form

### Phase 5: Advanced Features ✅
- Real video upload with Firebase Storage
- LinkedIn-style recruiter portal
- Advanced search and filtering
- Real-time chat system
- Push notifications
- Firebase security rules

## 🚀 Future Enhancements

1. **Video Recording**: In-app camera recording
2. **Payment Gateway**: Real money transactions
3. **Reviews & Ratings**: Rate hired experts
4. **Analytics Dashboard**: Creator insights
5. **AI-Powered Matching**: Smart job-candidate matching
6. **Video Analytics**: Detailed video performance metrics
7. **Multi-language Support**: Localization for different regions
8. **Mobile App**: Native iOS and Android apps
9. **Advanced AI Features**: Content moderation, skill verification
10. **Enterprise Features**: Company accounts and team management

## 📱 Usage Instructions

### For Learners
1. Open the app and sign up as a Learner
2. Browse the video feed by scrolling
3. Double-tap to like videos
4. Tap the coin icon to tip creators
5. Tap "Hire Me" to request services

### For Gurus
1. Sign up as a Guru and select your skill
2. Go to Profile tab
3. Click "Upload New Video"
4. Fill in video details
5. Monitor your V-Coin earnings

## 🔒 Security Notes

- All API keys are in `.env` (not committed to Git in production)
- Firebase rules should be configured for production
- Phone authentication is simulated (use Firebase Auth SMS in production)

## 🐛 Known Limitations (MVP)

- OTP verification is simulated (use Firebase Auth SMS in production)
- Payment processing is not implemented (V-Coins are virtual)
- Limited to 6 curated videos (can be expanded easily)
- Push notifications require service worker setup
- Video processing is basic (no advanced editing features)

## 🎥 Curated Video Content

The app features high-quality, hand-picked home repair videos:

- **Real YouTube Videos**: Uses actual YouTube videos for authentic content
- **Professional Quality**: Curated selection of educational home repair content
- **No API Dependencies**: Works perfectly without external API calls
- **Consistent Experience**: Always loads the same high-quality videos
- **Fast Loading**: No rate limits or API delays

### Featured Video Categories
- 🔧 **Home Repair**: Leaky faucets, electrical outlets, wall patching
- 🚰 **Plumbing**: Professional plumbing techniques and repairs
- ⚡ **Electrical**: Safe electrical installation and repair
- 🎨 **Painting**: Wall repair and painting techniques

## 📞 Support

For questions or issues, please create an issue in the repository.

## 📄 License

This project is part of the SkilSnap MVP development.

---

**Built with ❤️ for vocational skill learning and local service hiring**
