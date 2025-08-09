# Real-Time Notification App (Frontend)

## 📣 Overview

This is a real-time notification web application frontend designed for two user roles: **Admin** and **User**.  
The app integrates with a provided backend to:

- Display notifications in real-time using **WebSocket**.
- Send push notifications using **Firebase Cloud Messaging (FCM)**.
- Manage users and notifications with role-based UI.

---

## 🚀 Features

### User Role (`/user`):

- Connects to WebSocket on load to receive live notifications.
- Displays notifications with title, message, and timestamp.
- Requests browser permission for push notifications.
- Registers FCM token with backend to receive push notifications.
- Shows native browser push notifications when app is active.

### Admin Role (`/admin`):

- Fetches all users from backend.
- Displays user list with relevant details.
- Allows admin to send notifications to any user.
- Notification form with user selector, title, and message inputs.

---

## 🛠️ Tech Stack

- **React.js** (Functional Components + Hooks)
- **TypeScript**
- **Axios** for REST API calls
- **@stomp/stompjs** for WebSocket client
- **Firebase Cloud Messaging (FCM)** for push notifications
- **Tailwind CSS** for styling
- **Redux** (or your state management) for user state

---

## 🔧 Setup Instructions

1. **Clone the repository:**

```bash
git clone https://github.com/yourusername/real-time-notification-app.git
cd real-time-notification-app
```
