# Notes App 📝 - HW3

This is a full-stack application built for the Web Development course assignment. It allows users to view and manage notes, utilizing a React frontend and an Express backend connected to a MongoDB database. 

In this advanced version (HW3), we introduced user authentication, frontend caching for optimized performance, and a custom Notes-based AI Assistant powered by a local LLM.

## 🚀 New Features in HW3

* **User Authentication & Authorization:** Users can register and log in using securely hashed passwords (Bcrypt) and JSON Web Tokens (JWT). 
* **Role-Based Permissions:** Guests have read-only access to notes. Logged-in users can create new notes and have exclusive permissions to edit or delete their own notes.
* **Smart Caching:** Implemented a frontend caching mechanism that pre-fetches and stores up to 5 pages of notes, drastically reducing database pressure and minimizing user waiting time during pagination.
* **Notes-Based AI Assistant:** Integrated a local LLM agent that assists users in drafting notes. The agent uses "tool calling" (`filter_notes`) to search the existing MongoDB database and grounds its responses in the app's actual data.

## 🛠️ Technologies Used

* **Frontend:** React, TypeScript, Vite
* **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose)
* **Authentication:** Bcrypt, JSON Web Token (JWT)
* **AI Engine:** Ollama (Local LLM runtime running the `qwen2.5:3b` model)
* **Testing:** Playwright (Frontend E2E), Jest & Supertest (Backend)

## 📁 Project Structure

The repository is divided into two main folders:
* `/frontend` - Contains the React application, caching logic, AI UI components, and Playwright tests.
* `/backend` - Contains the Express server, MongoDB schemas (Users & Notes), AI agent loop services, routing, and Jest tests.

## ⚙️ How to Run the Project

### Prerequisites
1. **Environment Variables:** Create a `.env` file inside the `backend` folder with your MongoDB connection string (e.g., `MONGODB_CONNECTION_URL=mongodb+srv://...`).
2. **Local AI Setup:** * Install [Ollama](https://ollama.com/download).
   * Pull the required model by running: `ollama pull qwen2.5:3b`
   * Ensure Ollama is running locally on `http://localhost:11434`.

### Start the Backend Server (Terminal 1)
```bash
cd backend
npm install
npm run dev
```

### Start the Frontend App (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

## 🧪 Running Tests

### Backend Tests (Jest)
The backend tests cover CRUD operations, User Authentication, Note Filtering, and the AI completion endpoints. They run the server automatically.
```bash
cd backend
npm run test
```

### Frontend End-to-End Tests (Playwright)
To run the Playwright tests (which include the full AI Assistant flow and user authentication steps), make sure **both the backend and frontend servers are running**, as well as **Ollama**. Then, open a 3rd terminal:
```bash
cd frontend
npm run test
```
