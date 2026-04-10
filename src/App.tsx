import axios from 'axios';
import { useEffect, useState } from 'react';
import './App.css';
import Pagination from './components/Pagination';

interface Note {
  id: number;
  title: string;
  author: string;
  content: string;
  author_email?: string;
}

const POSTS_PER_PAGE = 10;

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  useEffect(() => {
    axios.get('http://localhost:3001/notes', {
      params: {
        _page: currentPage,
        _limit: POSTS_PER_PAGE 
      }
    })
      .then(response => {
        setNotes(response.data); 
        const totalItems = response.headers['x-total-count'];
        if (totalItems) {
          setTotalPages(Math.ceil(Number(totalItems) / POSTS_PER_PAGE));
        }
      })
      .catch(error => {
        console.error("Encountered an error:", error);
      });
  }, [currentPage]); 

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
      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={(newPage) => setCurrentPage(newPage)} 
      />
    </>
  );
}

export default App;