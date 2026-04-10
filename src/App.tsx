import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';


interface Note {
  id: number;
  title: string;
  author: string;
  content: string;
  author_email?: string;
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3001/notes')
      .then(response => {
        setNotes(response.data); 
      })
      .catch(error => {
        console.error("Encountered an error:", error);
      });
  }, []); 

  return (
    <>
      <h1>My Notes App</h1>
      {notes.map((note) => (
        <div className="note" id={note.id.toString()} key={note.id}>
          <h2>{note.title}</h2>
          <small>By {note.author}</small>
          <br />
          {note.content}
        </div>
      ))}
    </>
  );
}

export default App;