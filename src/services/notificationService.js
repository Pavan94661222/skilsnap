// Notification service for SkilSnap
// This would integrate with Firebase Cloud Messaging in production

class NotificationService {
  constructor() {
    this.permission = null;
    this.isSupported = 'Notification' in window;
  }

  // Request notification permission
  async requestPermission() {
    if (!this.isSupported) {
      console.log('Notifications not supported');
      return false;
    }

    try {
      this.permission = await Notification.requestPermission();
      return this.permission === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  // Check if notifications are supported and permitted
  isAvailable() {
    return this.isSupported && this.permission === 'granted';
  }

  // Show local notification
  showNotification(title, options = {}) {
    if (!this.isAvailable()) {
      console.log('Notifications not available');
      return;
    }

    const defaultOptions = {
      body: '',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'skilsnap-notification',
      requireInteraction: false,
      ...options
    };

    try {
      const notification = new Notification(title, defaultOptions);
      
      // Auto-close after 5 seconds
      setTimeout(() => {
        notification.close();
      }, 5000);

      return notification;
    } catch (error) {
      console.error('Error showing notification:', error);
    }
  }

  // Show hire request notification
  showHireRequestNotification(creatorName, skillTag) {
    return this.showNotification(
      'New Hire Request!',
      {
        body: `${creatorName} wants to hire you for ${skillTag} services`,
        icon: '/icons/hire-request.png',
        tag: 'hire-request',
        requireInteraction: true,
        actions: [
          { action: 'accept', title: 'Accept' },
          { action: 'decline', title: 'Decline' }
        ]
      }
    );
  }

  // Show V-Coin tip notification
  showTipNotification(amount, fromUser) {
    return this.showNotification(
      'V-Coin Tip Received!',
      {
        body: `You received ${amount} V-Coins from ${fromUser}`,
        icon: '/icons/v-coin.png',
        tag: 'v-coin-tip'
      }
    );
  }

  // Show new message notification
  showMessageNotification(senderName, message) {
    return this.showNotification(
      `New message from ${senderName}`,
      {
        body: message.length > 50 ? message.substring(0, 50) + '...' : message,
        icon: '/icons/message.png',
        tag: 'new-message',
        requireInteraction: true
      }
    );
  }

  // Show job application notification
  showJobApplicationNotification(jobTitle, applicantName) {
    return this.showNotification(
      'New Job Application',
      {
        body: `${applicantName} applied for ${jobTitle}`,
        icon: '/icons/job-application.png',
        tag: 'job-application',
        requireInteraction: true
      }
    );
  }

  // Show recruiter contact notification
  showRecruiterContactNotification(recruiterName, company) {
    return this.showNotification(
      'Recruiter Interested!',
      {
        body: `${recruiterName} from ${company} wants to connect with you`,
        icon: '/icons/recruiter.png',
        tag: 'recruiter-contact',
        requireInteraction: true
      }
    );
  }

  // Show video upload success notification
  showUploadSuccessNotification(videoTitle) {
    return this.showNotification(
      'Video Uploaded Successfully!',
      {
        body: `"${videoTitle}" is now live on SkilSnap`,
        icon: '/icons/video-upload.png',
        tag: 'video-upload'
      }
    );
  }

  // Show achievement notification
  showAchievementNotification(achievement) {
    return this.showNotification(
      'Achievement Unlocked!',
      {
        body: achievement,
        icon: '/icons/achievement.png',
        tag: 'achievement',
        requireInteraction: true
      }
    );
  }

  // Show system notification
  showSystemNotification(title, message, type = 'info') {
    const icons = {
      info: '/icons/info.png',
      success: '/icons/success.png',
      warning: '/icons/warning.png',
      error: '/icons/error.png'
    };

    return this.showNotification(title, {
      body: message,
      icon: icons[type] || icons.info,
      tag: 'system-notification'
    });
  }

  // Clear all notifications
  clearAll() {
    if (this.isSupported) {
      // Note: There's no direct way to clear all notifications
      // This would need to be handled by the service worker
      console.log('Clearing all notifications...');
    }
  }

  // Get notification permission status
  getPermissionStatus() {
    if (!this.isSupported) return 'unsupported';
    return this.permission || Notification.permission;
  }
}

// Create singleton instance
const notificationService = new NotificationService();

export default notificationService;

// Export individual methods for convenience
export const {
  requestPermission,
  isAvailable,
  showNotification,
  showHireRequestNotification,
  showTipNotification,
  showMessageNotification,
  showJobApplicationNotification,
  showRecruiterContactNotification,
  showUploadSuccessNotification,
  showAchievementNotification,
  showSystemNotification,
  clearAll,
  getPermissionStatus
} = notificationService;
