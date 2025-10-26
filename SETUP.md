# SkilSnap Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Create a `.env` file in the root directory with your Firebase credentials:
   ```env
   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your_firebase_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id

   # RapidAPI Configuration (Optional - app works without it)
   VITE_RAPIDAPI_KEY=your_rapidapi_key_here
   VITE_RAPIDAPI_HOST=real-time-shorts-search.p.rapidapi.com
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

## Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard

### 2. Enable Authentication
1. In Firebase Console, go to Authentication
2. Click "Get started"
3. Enable "Anonymous" authentication
4. Enable "Phone" authentication (for production)

### 3. Create Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users

### 4. Enable Storage
1. Go to Storage
2. Click "Get started"
3. Choose "Start in test mode"
4. Select the same location as Firestore

### 5. Deploy Security Rules
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init firestore`
4. Deploy rules: `firebase deploy --only firestore:rules`

## API Configuration (Optional)

The app includes a fallback system, so it works even without external APIs. However, for the best experience:

### YouTube API (via RapidAPI)
1. Go to [RapidAPI](https://rapidapi.com/)
2. Search for "Simple YouTube Search"
3. Subscribe to the API
4. Copy your API key
5. Add it to your `.env` file

## Troubleshooting

### Common Issues

1. **502/429 API Errors**
   - The app automatically falls back to demo content
   - Check your RapidAPI subscription limits
   - The app works perfectly without external APIs

2. **Firebase Connection Issues**
   - Verify your Firebase configuration
   - Check if your project is active
   - Ensure security rules are properly deployed

3. **Video Upload Issues**
   - Check Firebase Storage configuration
   - Verify storage rules allow uploads
   - Ensure file size is under 100MB

### Development Tips

1. **Use Demo Mode**: The app works great with mock data for development
2. **Check Console**: Look for helpful error messages and status updates
3. **API Status**: The app shows when it's using fallback content
4. **Offline Support**: The app works offline with cached content

## Production Deployment

### 1. Environment Variables
- Never commit `.env` files to version control
- Use your hosting platform's environment variable system
- Example for Vercel: Add variables in project settings

### 2. Firebase Security Rules
- Deploy production security rules
- Test thoroughly before going live
- Monitor Firebase usage and costs

### 3. API Limits
- Upgrade RapidAPI subscription for production
- Implement proper rate limiting
- Consider caching strategies

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify all environment variables are set
3. Ensure Firebase project is properly configured
4. Check network connectivity

The app is designed to be resilient and will work even with limited API access!
