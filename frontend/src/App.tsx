import { useContext, useEffect, useState } from 'react';
import { createNote, fetchNotes } from './api/notesApi';
import './App.css';
import NoteItem from './components/NoteItem';
import Pagination from './components/Pagination';
import { NoteContext } from './contexts/NoteContext';

const POSTS_PER_PAGE = 10;

function App() {
  const { state, dispatch } = useContext(NoteContext);
  const { notes, currentPage, totalPages } = state;

  // 1. Notification State (Starts exactly as required)
  const [notification, setNotification] = useState('Notification area');

  // 2. Add Note States
  const [isAdding, setIsAdding] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');

  // Fetch notes when page changes
  useEffect(() => {
    fetchNotes(currentPage)
      .then(({ notes, totalCount }) => {
        dispatch({ type: 'SET_NOTES', payload: notes });
        if (totalCount) {
          const calculatedTotalPages = Math.ceil(Number(totalCount) / POSTS_PER_PAGE);
          dispatch({ type: 'SET_TOTAL_PAGES', payload: calculatedTotalPages });
        }
      })
      .catch(error => {
        console.error("Encountered an error:", error);
      });
  }, [currentPage, dispatch]);

  const handlePageChange = (newPage: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: newPage });
  };

  // Add Note Handlers
  const handleSaveNewNote = async () => {
    if (!newNoteContent.trim()) return; // don't save empty notes
    
    try {
      // save the new note to the db
      await createNote(newNoteContent);
      
      // fetch fresh data from the server so pagination doesn't break
      const { notes: updatedNotes, totalCount } = await fetchNotes(currentPage);
      dispatch({ type: 'SET_NOTES', payload: updatedNotes });
      
      // update total pages if needed
      if (totalCount) {
        const calculatedTotalPages = Math.ceil(Number(totalCount) / POSTS_PER_PAGE);
        dispatch({ type: 'SET_TOTAL_PAGES', payload: calculatedTotalPages });
      }

      // show success message and reset UI
      setNotification('Added a new note');
      setIsAdding(false);
      setNewNoteContent('');
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const handleCancelNewNote = () => {
    setIsAdding(false);
    setNewNoteContent('');
  };

  return (
    <>
      {/* The Notification Area */}
      <div className="notification">{notification}</div>
      
      <h1>My Notes App</h1>

      {/* The Add New Note Section */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        {!isAdding ? (
          <button name="add_new_note" onClick={() => setIsAdding(true)}>Add new note</button>
        ) : (
          <div>
            <input
              type="text"
              value={newNoteContent}
              name="text_input_new_note"
              onChange={(e) => setNewNoteContent(e.target.value)}
            />
            <button name="text_input_save_new_note" onClick={handleSaveNewNote}>Save</button>
            <button name="text_input_cancel_new_note" onClick={handleCancelNewNote}>Cancel</button>
          </div>
        )}
      </div>

      {/* Displaying the Notes using our new component */}
      {notes.map((note) => (
        <NoteItem key={note._id} note={note} setNotification={setNotification} />
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default App;