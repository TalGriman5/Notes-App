# Notes App 📝 - HW4 (Security & XSS)

This is a full-stack application built for the Web Development course assignment. It allows users to view and manage notes, utilizing a React frontend and an Express backend connected to a MongoDB database.

In this final version (HW4), we transformed the app to support Rich-Text HTML notes, successfully demonstrated a Cross-Site Scripting (XSS) vulnerability with a custom Keylogger, and implemented a robust HTML Sanitizer to defend against it. This builds upon the user authentication, caching, and local LLM AI Assistant introduced in HW3.

## 🚀 New Features in HW4

* **Rich-Text Notes:** Note content is now rendered as HTML using React's `dangerouslySetInnerHTML`, allowing users to format their notes with tags like `<b>`, `<i>`, etc.
* **XSS Vulnerability & Keylogger:** Demonstrated a Stored XSS attack by injecting a malicious payload (using DOM event handlers) into a note. When rendered, the payload installs a global keydown listener on the victim's browser.
* **Attacker Server:** A standalone Node.js process running on port 4000 that listens for cross-origin POST requests from the keylogger payload and stealthily records all intercepted keystrokes into a `keylog.txt` file.
* **HTML Sanitizer (Defense):** A custom, pure-function sanitizer that intercepts raw HTML before rendering. It safely drops dangerous tags (like `<script>`), removes event-handler attributes (like `onerror`), and blocks executable URL schemes.
* **Interactive UI Toggle:** Added a toggle button on the homepage (`Sanitizer: ON / OFF`) to demonstrate the attack live. When OFF, the keylogger successfully steals keystrokes; when ON, the payload is neutralized.

## ✨ Carried Over from HW3

* **User Authentication:** Secure registration and login using Bcrypt and JSON Web Tokens (JWT).
* **Role-Based Permissions:** Read-only access for guests; exclusive edit/delete permissions for note owners.
* **Smart Caching:** Frontend caching mechanism that pre-fetches pages to optimize pagination performance.
* **Notes-Based AI Assistant:** A local LLM agent (Ollama) that helps users draft notes by querying the existing MongoDB database.

## 🛠️ Technologies Used

* **Frontend:** React, TypeScript, Vite
* **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose)
* **Security Demo:** Custom Node HTTP server (Attacker), DOMPurify concepts (Sanitizer)
* **Authentication:** Bcrypt, JSON Web Token (JWT)
* **AI Engine:** Ollama (Local LLM runtime running the `qwen2.5:3b` model)
* **Testing:** Playwright (Frontend E2E & XSS Validation), Jest & Supertest (Backend)

## ⚙️ How to Run the Project

### Prerequisites

1. **Environment Variables:** Create a `.env` file inside the `backend` folder with your MongoDB connection string (e.g., `MONGODB_CONNECTION_URL=mongodb+srv://...`).
2. **Local AI Setup:** * Install Ollama and pull the required model: `ollama pull qwen2.5:3b`
   * Ensure Ollama is running locally on `http://127.0.0.1:11434`.

### 1. Start the Backend Server (Terminal 1)
```bash
cd backend
npm install
npm run dev
```

### 2. Start the Frontend App (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

### 3. Start the Attacker Server (Terminal 3)
This server is required to test the XSS keylogger vulnerability.
```bash
# From the root directory of the repository
node attacker_server.js
```


## 🧪 Running Tests
### Frontend End-to-End & Security Tests (Playwright)
The Playwright tests now cover HW3 flows (Auth, AI) as well as the new HW4 Security flows (Rich-text rendering, testing the XSS attack when the sanitizer is OFF, and verifying the defense when the sanitizer is ON).

Ensure all 3 terminals (Backend, Frontend, and Attacker Server) are running, as well as Ollama, then open a 4th terminal:
```bash
cd frontend
npm run test
```

### Backend Tests (Jest)
The backend tests cover CRUD operations, User Authentication, and AI completion endpoints. No new backend endpoints were added in HW4.
```bash
cd backend
npm run test
```