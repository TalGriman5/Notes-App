# Notes App 📝

A full-stack notes application built end-to-end with **React**, **TypeScript**, **Vite**, **Node.js**, **Express**, and **MongoDB (Mongoose)**. It combines note management, authentication and role-based access, a local LLM-powered writing assistant, and an interactive security module demonstrating Stored XSS and HTML sanitization.

---

## Overview

The application enables users to create, read, update, and delete notes while supporting rich-text formatting, pagination caching, AI-assisted drafting via a local Ollama model, and live toggling of an HTML sanitizer to inspect and mitigate cross-site scripting (XSS) attacks.

---

## Key Features & Architecture

### Core Application & AI
- **Authentication & Authorization:** User registration and login secured with Bcrypt password hashing and JSON Web Tokens (JWT), paired with role-based permissions (read-only access for guests; edit and delete restricted to note owners).
- **Pagination & Client Caching:** Frontend caching mechanism that pre-fetches pages to improve navigation and pagination responsiveness.
- **Notes-Based AI Assistant:** Integrates a local LLM runtime (Ollama running `qwen2.5:3b`) that queries existing notes in MongoDB to help users draft content.

### Rich-Text & Interactive Security Lab
- **Rich-Text Notes:** Renders formatted note content in the UI (`<b>`, `<i>`, and other HTML tags).
- **Stored XSS & Keylogger Demo:** Demonstrates a stored XSS scenario using DOM event handlers that attach a `keydown` listener in the browser and send captured keystrokes to a standalone Node.js collector server (`attacker_server.js` on port `4000`, writing to `keylog.txt`).
- **HTML Sanitizer:** A pure-function sanitizer that filters raw HTML before rendering by stripping risky tags (such as `<script>`), removing event-handler attributes (such as `onerror`), and blocking executable URL schemes.
- **Live Sanitizer Toggle:** Includes a UI switch (`Sanitizer: ON / OFF`) on the main view to compare vulnerable rendering against sanitized rendering.

---

## Project Structure

```text
.
├── attacker_server.js
├── backend/
├── frontend/
└── README.md
```

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript, MongoDB, Mongoose
- **AI Runtime:** Ollama (`qwen2.5:3b`)
- **Security:** JWT, Bcrypt, Custom HTML Sanitizer
- **Testing:** Playwright (E2E & security flows), Jest & Supertest (Backend & API)

---

## Running the Project

### Prerequisites
1. **Environment Variables:** Create a `.env` file inside `backend/` with your MongoDB connection string (for example, `MONGODB_CONNECTION_URL=mongodb+srv://...`).
2. **Local AI (Ollama):** Install Ollama, start the service locally on `http://127.0.0.1:11434`, and pull the model:
   ```bash
   ollama pull qwen2.5:3b
   ```

### Start Services

**Backend Server:**
```bash
cd backend
npm install
npm run dev
```

**Frontend App:**
```bash
cd frontend
npm install
npm run dev
```

**XSS Collector Server (optional, for testing the keylogger demo):**
```bash
node attacker_server.js
```

---

## Running Tests

### End-to-End & Security Tests (Playwright)
With the backend, frontend, Ollama, and (if testing the keylogger flow) `attacker_server.js` running:
```bash
cd frontend
npm run test
```

### Backend Tests (Jest)
```bash
cd backend
npm run test
```
