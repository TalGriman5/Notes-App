# Notes App 📝 - HW2

This is a full-stack application built for the Web Development course assignment. It allows users to view and manage notes, utilizing a React frontend and an Express backend connected to a MongoDB database.

## Technologies Used
* **Frontend:** React, TypeScript, Vite
* **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose)
* **Testing:** Playwright (Frontend E2E), Jest & Supertest (Backend)

## Project Structure
The repository is divided into two main folders:
* `/frontend` - Contains the React application and Playwright tests.
* `/backend` - Contains the Express server, MongoDB configuration, and Jest tests.

## How to Run the Project

### Prerequisites
Create a `.env` file inside the `backend` folder with your MongoDB connection string (e.g., `MONGODB_CONNECTION_URL=mongodb+srv://...`).

## Start the Backend Server (Terminal 1)
```bash
cd backend
npm install
npm run dev
```

## Start the Frontend App (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

## 🧪 Running Tests
Backend Tests (Jest)
The backend tests run the server automatically. You do not need to start the backend server manually for this.

```bash
cd backend
npm test
```

Frontend End-to-End Tests (Playwright)
To run the Playwright tests, make sure both the backend and frontend servers are running first (see instructions above). Then, open a 3rd terminal:

```bash
cd frontend
npx playwright test
```

(Optional) To watch the tests visually, run: npx playwright test --ui




