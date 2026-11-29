# Vezore 🎓

**An Intelligent AI-Powered Video Learning Platform**

Vezore is a video-learning platform designed to make learning more interactive and efficient. It allows users to upload, manage, and watch educational videos, with plans to integrate AI-powered learning capabilities.It provides learning according to the video context not just same generated answers.

## 🚀 Project Overview

The goal of Vezore is to transform traditional video watching into an intelligent learning experience through AI-powered summaries, notes, and contextual question answering.

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Cloud Storage

- Cloudinary
- Multer
- Streamifier

### Planned AI Technologies

- Gemini API
- FFmpeg
- Embeddings
- Vector Search
- Retrieval-Augmented Generation (RAG)

## ✨ Implemented Features

- Upload videos through a React interface.
- Store video files using Cloudinary.
- Store video metadata in MongoDB.
- Fetch and display all uploaded videos.
- Retrieve individual videos using their IDs.
- Play videos directly in the application.
- Delete videos from Cloudinary and MongoDB.
- Update video titles and descriptions.
- Display video thumbnails.

## 📁 Project Structure

```text
Vezore/
│
├── client/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- MongoDB
- Cloudinary account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/prezure2006/Vezore-Smart-learning-Platform.git
cd Vezore
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend using your configured npm development script.

### 3. Setup the frontend

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the Vite development server using your configured npm script.

## 🛣️ Roadmap

- [x] Backend foundation and database connection
- [x] Cloudinary video upload integration
- [x] Video metadata persistence
- [x] Fetch all videos
- [x] Fetch individual videos
- [x] Video playback
- [x] Update video information API
- [x] Delete video API
- [x] Frontend video upload
- [x] Frontend video deletion
- [x] F# Vezore — Intelligent Video & Learning Platform

**Vezore** is an AI-powered learning and video management platform. Users can upload videos (up to 10 MB), generate timestamped speech transcriptions, produce automated summaries, and chat directly with an AI assistant about the video's content.

> **Development Principle:** Build one feature, understand its workflow, test it, debug it, and then move forward. Functionality first, AI capabilities next, and UI polish last.

---

## Overview & User Flow (V1)

1. **Authentication:** Users sign up or log in, generating a session JWT so they remain authenticated until the token expires.
2. **Video Management:** Once authenticated, users are routed to the main dashboard where they can upload, watch, edit metadata, and delete videos.
3. **AI Learning Tools:** For any uploaded video, users can generate timestamped transcripts (with click-to-seek playback), view AI-generated summaries, and ask contextual questions via an AI chatbot.

---

## Tech Stack & Architecture

- **Frontend:** React, Vite, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Media Storage:** Cloudinary
- **Audio Processing:** FFmpeg & FFprobe
- **Speech Recognition:** Groq API (Whisper Large V3)
- **AI Summarization & Chat:** OpenRouter / Agent SDK (Gemini 3.5 Flash)

### Backend API Routes

- **Authentication:** User registration, login, and session verification
- **Video Management:** Upload, fetch all, fetch single, update metadata, and delete
- **Video Transcription:** Audio extraction via FFmpeg and transcription via Groq Whisper
- **Summary Generation:** Automated content summarization
- **AI Chat:** Context-aware Q&A based on video transcripts

---

## Implementation Notes: AI SDK Integration

- **Singleton Client Pattern:** The AI client is initialized once and reused across requests to keep API configuration centralized, avoid unnecessary object creation, and maintain a clean separation of responsibilities.
- **ESM Compatibility:** Because the official SDK is ESM-only, the CommonJS backend utilizes dynamic `import()` when initializing the client.
- **Agent Architecture:** Transitioned from standard client SDK calls to the Agent SDK to power the interactive chatbot using Gemini 3.5 Flash.

---

## Project Status & Roadmap

### Completed

- [x] React + Vite frontend setup
- [x] Express.js backend and MongoDB connection
- [x] Authentication routes and JWT session handling
- [x] Cloudinary integration for video storage and thumbnail generation
- [x] Full CRUD operations for videos (Upload, Listing, Playback, Edit, Delete)
- [x] FFmpeg installation and audio extraction/conversion pipeline
- [x] Groq Whisper Large V3 integration and end-to-end transcription API
- [x] Frontend transcript rendering with interactive timestamp seeking
- [x] Transcript search functionality
- [x] Transcript export and utility tools
- [x] Automated video summary generation
- [x] Interactive "Ask AI" video chatbot
- [x] Final UI refinements and polish

### Next Milestones

[]- Deploy

---

## Engineering Log: Bugs & Resolutions

A core focus of building Vezore independently was diagnosing and resolving real-world full-stack issues across media processing, APIs, and state management.

| Issue / Error                                               | Root Cause                                                         | Resolution                                                              |
| :---------------------------------------------------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------- |
| **Cloudinary Dependency Conflict**                          | Incompatible package peer dependencies during setup                | Resolved version conflicts between Cloudinary and storage packages      |
| **`LIMIT_UNEXPECTED_FILE`**                                 | Multipart form field name did not match Multer configuration       | Standardized the upload field name to `video`                           |
| **Mongoose Validation Error**                               | `duration` field was marked required but not supplied on upload    | Made `duration` optional with a default fallback value                  |
| **Videos Not Rendering**                                    | Frontend was not fetching or mapping API response data properly    | Integrated `GET` API requests inside `useEffect` and mapped results     |
| **EditPage Route Error**                                    | Component was passed directly inside `<Routes>`                    | Passed the component properly via the `element` prop in `<Route>`       |
| **`Cannot read properties of undefined (reading 'title')`** | Request payload in Postman was sent via Params instead of Body     | Switched Postman request format to `Body -> raw -> JSON`                |
| **Missing Video Description**                               | Frontend referenced `data.video.descr` instead of the schema field | Updated property reference to `data.video.description`                  |
| **JSX Input Syntax Error**                                  | `<input>` tag was written with closing content                     | Converted to proper self-closing `<input />` syntax                     |
| **Premature Form Submission**                               | Event handler was invoked immediately during render                | Passed function reference using `onSubmit={handleSubmit}`               |
| **Missing `POST` Method**                                   | `fetch()` defaulted to `GET` when submitting data                  | Explicitly added `method: 'POST'` to the fetch configuration            |
| **FFmpeg Missing Audio Stream**                             | Initial audio extraction failed on certain video files             | Inspected media streams using `FFprobe` and tested commands manually    |
| **Windows Invalid File Path**                               | Unquoted or improperly constructed path strings in Node            | Used properly quoted relative paths from the server directory           |
| **Audio Extraction Verification**                           | Unclear if Node was passing valid arguments to FFmpeg              | Added path logging and verified generated audio files on disk           |
| **Transcription Pipeline Uncertainty**                      | Hard to isolate errors between audio extraction and API calls      | Tested Groq Whisper API independently before integrating into the route |
| **Auth Integration**                                        | Session handling and route protection edge cases                   | Implemented JWT generation and verified middleware flow                 |

### Key Debugging Takeaways

1. **Read the exact error message** before modifying code blindly.
2. **Isolate the layer:** Determine whether a failure originates in the frontend, backend, database, file system, or external API.
3. **Test components independently:** Verify FFmpeg commands in the terminal and test backend routes in Postman before connecting React.
4. **Inspect media first:** Use `FFprobe` to verify audio streams exist rather than making assumptions about uploaded files.
5. **Validate request contracts:** Double-check HTTP methods, headers, URL parameters, JSON body keys, and Multer field names.
6. **JavaScript & Async Fundamentals:**
   - Declare variables outside `try/catch` blocks when both scopes require access.
   - Always check `response.ok` before parsing `await response.json()`.
   - Remember JavaScript uses lowercase booleans (`true` / `false`).

---

## Core Lessons Learned

Building Vezore demonstrated that full-stack engineering goes far beyond writing UI components or isolated endpoints. It requires designing clean data schemas, managing file systems, orchestrating asynchronous pipelines, and understanding how decoupled services communicate.

Working with AI models also highlighted that inference is only one piece of the puzzle—reliable AI applications depend heavily on proper data preparation, media preprocessing, error handling, and structured response parsing.rontend video editing

- [ ] ffmpeg for audio and video extraction
- [ ] AI-powered video transcription
- [ ] AI-generated summaries
- [ ] Intelligent note generation
- [ ] Video-based question answering using RAG
-
