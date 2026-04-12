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
Start the JSON server (backend):

Bash
npx json-server --port 3001 --watch ./data/notes.json
Start the React development server:

Bash
npm run dev

### 🧪 Running End-to-End Tests (Playwright)

This project includes automated E2E tests written with Playwright.

To run the tests in the terminal without opening a browser (Headless mode):
```bash
npx playwright test
To run the tests and watch them execute in the browser (UI mode):

Bash
npx playwright test --ui
(Optional) To view the generated HTML test report:

Bash
npx playwright show-report
