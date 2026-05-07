# 🎬 Streamify — Production-Grade Video Streaming Backend

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

A fully-featured, production-style REST API backend for a video streaming platform — built with Node.js, Express, and MongoDB. Inspired by YouTube's core architecture.

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [API Reference](#-api-reference) · [Architecture](#-architecture) · [Environment Variables](#-environment-variables)

</div>

---

## 📌 Overview

**Streamify** is a backend system that replicates the core functionality of a video streaming platform. It handles everything from user authentication and video uploads to social interactions like likes, comments, and playlists — all backed by a clean, modular REST API architecture.

> This is not a tutorial project. This is a production-style backend demonstrating real-world patterns: stateless JWT auth, cloud media storage, aggregation pipelines, and error-first architecture.

---

## ✨ Features

### 🔐 Authentication & Security
- Stateless JWT-based authentication (Access + Refresh token strategy)
- Secure user registration and login
- Protected routes via custom auth middleware
- Secure logout with token invalidation

### 👤 User Management
- User profile creation and updates
- Email and username validation (duplicate prevention)
- Secure password hashing (bcrypt)

### 🎥 Video System
- Video upload with Cloudinary cloud storage integration
- Full CRUD operations on videos
- Toggle publish/unpublish status
- Video metadata stored in MongoDB

### 👍 Likes & Dislikes
- Like/dislike toggle on videos
- No duplicate interaction enforcement
- User-to-video relationship handling

### 💬 Comments
- Add, fetch, and delete comments on videos
- User-comment relationship mapping

### 📂 Playlists
- Create and manage playlists
- Add/remove videos from playlists
- User-specific playlist management
- Full update and delete support

### ☁️ File Handling
- Multer middleware for local file buffering
- Cloudinary integration for remote media storage
- Video and thumbnail URL persistence in MongoDB

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| File Storage | Cloudinary |
| File Upload | Multer |
| Password Hashing | bcrypt |
| Environment Config | dotenv |

---

## 📁 Architecture

```
streamify/
├── src/
│   ├── controllers/         # Business logic per feature
│   │   ├── auth.controller.js
│   │   ├── video.controller.js
│   │   ├── comment.controller.js
│   │   ├── like.controller.js
│   │   └── playlist.controller.js
│   │
│   ├── models/              # Mongoose schemas
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   ├── comment.model.js
│   │   └── playlist.model.js
│   │
│   ├── routes/              # Express route definitions
│   │   ├── auth.routes.js
│   │   ├── video.routes.js
│   │   ├── comment.routes.js
│   │   ├── like.routes.js
│   │   └── playlist.routes.js
│   │
│   ├── middlewares/         # Reusable middleware
│   │   ├── auth.middleware.js
│   │   └── multer.middleware.js
│   │
│   ├── utils/               # Utility helpers
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── asyncHandler.js
│   │   └── cloudinary.js
│   │
│   ├── db/                  # Database connection
│   │   └── index.js
│   │
│   └── app.js               # Express app setup
│
├── .env.example
├── .gitignore
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Cloudinary account

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/streamify.git
cd streamify

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Fill in your values (see Environment Variables section)

# 4. Start the development server
npm run dev
```

The server will start at `http://localhost:8000`.

---

## 🔑 Environment Variables

Create a `.env` file in the root directory using the template below:

```env
# Server
PORT=8000

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net

# JWT
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 📡 API Reference

### Auth Routes — `/api/v1/auth`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/register` | Register a new user | ❌ |
| POST | `/login` | Login and receive tokens | ❌ |
| POST | `/logout` | Logout and invalidate token | ✅ |
| POST | `/refresh-token` | Get new access token | ❌ |

---

### User Routes — `/api/v1/users`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| GET | `/profile` | Get current user profile | ✅ |
| PATCH | `/update` | Update email or username | ✅ |

---

### Video Routes — `/api/v1/videos`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/` | Upload a new video | ✅ |
| GET | `/:videoId` | Get video details | ❌ |
| PATCH | `/:videoId` | Update video info | ✅ |
| DELETE | `/:videoId` | Delete a video | ✅ |
| PATCH | `/:videoId/toggle-publish` | Toggle publish status | ✅ |

---

### Like Routes — `/api/v1/likes`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/video/:videoId` | Like a video | ✅ |
| DELETE | `/video/:videoId` | Dislike / remove like | ✅ |

---

### Comment Routes — `/api/v1/comments`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/:videoId` | Add a comment | ✅ |
| GET | `/:videoId` | Get all comments for a video | ❌ |
| DELETE | `/:commentId` | Delete a comment | ✅ |

---

### Playlist Routes — `/api/v1/playlists`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/` | Create a playlist | ✅ |
| GET | `/:playlistId` | Get playlist details | ✅ |
| PATCH | `/:playlistId` | Update playlist info | ✅ |
| DELETE | `/:playlistId` | Delete a playlist | ✅ |
| PATCH | `/:playlistId/add/:videoId` | Add video to playlist | ✅ |
| PATCH | `/:playlistId/remove/:videoId` | Remove video from playlist | ✅ |

---

## 🗄 Database Design

### Collections & Relationships

```
User ──────────┬──── Video (owner ref)
               ├──── Comment (author ref)
               ├──── Like (user ref → video ref)
               └──── Playlist (owner ref → [video refs])
```

**User Schema** — stores credentials, tokens, and profile data  
**Video Schema** — stores metadata, Cloudinary URLs, owner reference, publish status  
**Comment Schema** — references user and video via ObjectId  
**Playlist Schema** — stores an array of video ObjectId references with owner info

Relationships are handled using Mongoose `populate()` and MongoDB **aggregation pipelines** for efficient data joins.

---

## 🧠 Key Engineering Decisions

### Stateless JWT Auth
Instead of server-side sessions, this system uses a dual-token strategy: short-lived **access tokens** for API requests and long-lived **refresh tokens** stored in the database. This enables scalable, stateless authentication.

### Error-First Architecture
All errors are handled through a custom `ApiError` class and a global error handler. Controllers throw structured errors; the middleware catches and formats them consistently.

### Async Handler Wrapper
A reusable `asyncHandler` utility wraps all async controller functions, eliminating repetitive try/catch blocks and centralizing error propagation.

### Cloud Media Storage
Video files are first buffered locally via **Multer**, then uploaded to **Cloudinary**. Only the returned CDN URL is persisted in MongoDB — keeping the database lean and delegating media concerns to the cloud.

### MongoDB Aggregation Pipelines
Used for complex data queries — such as fetching videos with owner details, computing like counts, or building paginated results — without multiple round trips to the database.

---

## 📊 Response Format

All API responses follow a consistent structure:

**Success:**
```json
{
  "statusCode": 200,
  "data": { },
  "message": "Operation successful",
  "success": true
}
```

**Error:**
```json
{
  "statusCode": 404,
  "message": "Video not found",
  "success": false,
  "errors": []
}
```

---

## 🔒 Security Practices

- Passwords hashed with **bcrypt** before storage — never stored in plaintext
- JWT secrets stored in environment variables, never hardcoded
- Auth middleware validates tokens on every protected route
- Ownership checks before allowing update or delete operations
- `.gitignore` configured to exclude `.env` and `node_modules`

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Built with ❤️ by <strong>Your Name</strong> · <a href="https://github.com/yourusername">GitHub</a>
</div>