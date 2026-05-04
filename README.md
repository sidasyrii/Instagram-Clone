# 📸 InstantChat - Full Stack Social Media Platform

![InstantChat Banner](file:///C:/Users/SidakArora/.gemini/antigravity/brain/ab2ad90a-3001-42e6-921c-dd6e870128fd/instagram_clone_banner_1777890069448.png)

A premium, full-stack social media application inspired by Instagram, built with
the MERN stack, real-time capabilities, and a state-of-the-art UI refactor using
**Shadcn UI**.

## ✨ Key Features

- **🎨 Modern Shadcn UI**: Fully refactored layout using Shadcn components for a
  sleek, premium, and native feel.
- **🎞️ Reels & Video Support**: Native video upload and viewing experience in a
  dedicated Reels section.
- **🏷️ User Tagging**: Tag multiple users in posts with an interactive
  hover-to-reveal badge system.
- **📤 Versatile Sharing**: Share posts via direct message, copy deep-links to
  clipboard, or use the native Web Share API on mobile.
- **🔗 Deep Linking**: Every post now has its own dedicated detail page for
  seamless social sharing and SEO.
- **🗄️ Archives & Privacy**: Archive your posts to hide them from the public
  feed while keeping them in your private collection.
- **🔐 Authentication**: Secure User Signup & Login with JWT and Bcrypt
  encryption.
- **📱 Mobile-First Layout**: Standard Instagram-style navigation with a
  bottom-bar on mobile and a sleek sidebar on desktop.
- **❤️ Real-time Interactions**: Like, comment, and bookmark posts with
  immediate visual feedback via **Pending Action Spinners**.
- **💬 Real-time Messaging**: Instant chat functionality powered by Socket.io,
  featuring online status and message history.
- **🔍 Explore & Search**: Algorithmic user suggestions and a robust search
  interface to find people.
- **☁️ Cloud Media**: High-performance image and video storage managed by
  Cloudinary.

## 🚀 Tech Stack

### Frontend

- **Framework**: React.js (Vite)
- **UI Architecture**: shadcn/ui (Radix UI)
- **Styling**: Tailwind CSS (Mobile-First)
- **State Management**: Redux Toolkit & Redux Persist
- **Icons**: Lucide React & React Icons
- **Notifications**: Sonner

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Real-time**: Socket.io
- **Media Processing**: Sharp (Image Optimization) & Cloudinary
- **Authentication**: JWT (Stateless)

## 🛠️ Installation & Setup

### Prerequisites

- Node.js installed
- MongoDB Atlas account
- Cloudinary account for media storage

### Step 1: Clone the repository

```bash
git clone <your-repo-url>
cd Instagram-Clone
```

### Step 2: Backend Configuration

Create a `.env` file in the root directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Step 3: Frontend Configuration

Create a `.env` file in the `frontend` directory:

```env
VITE_APP_BASE_URL=http://localhost:8000
```

### Step 4: Install & Run

```bash
# Install and build everything
npm run build

# Start both servers (Development)
# Run in root for Backend
npm run dev

# Run in /frontend for Frontend
npm run dev
```

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request
for UI improvements or new features.

---

Developed with ❤️ by Sidak Arora | Powered by **InstantChat**
