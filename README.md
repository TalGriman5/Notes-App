# Notes App 📝

This is a React application built for the Web Development course assignment.
It allows users to view and manage notes.

## Technologies Used
* React
* TypeScript
* Vite
* JSON Server (for backend mockup)

## How to Run the Project

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install

3. Start the JSON server (backend):
   ```bash
   npx json-server --port 3001 --watch ./data/notes.json

4. Start the React development server:
   ```bash
   npm run dev

## 🧪 Running End-to-End Tests (Playwright)
To run the automated tests, make sure your local development environment is fully up and running first. You will need 3 separate terminals.

1. Terminal 1 - Start the Backend Server:
   ```bash
   npx json-server --port 3001 --watch ./data/notes.json

3. Terminal 2 - Start the Frontend App:
   ```bash
   npm run dev

5. Terminal 3 - Run the Playwright Tests:
Once the app is running (usually on http://localhost:5173), run the tests specific to this project:
   ```bash
   npx playwright test tests/

 (Optional) If you want to watch the tests execute visually in the browser, run:
   ```bash
   npx playwright test tests/ --ui




