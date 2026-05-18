import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { NoteProvider } from './contexts/NoteContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NoteProvider>
      <App />
    </NoteProvider>
  </StrictMode>,
)