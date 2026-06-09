import { useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { createNote, fetchNotes } from '../api/notesApi';
import NoteItem from './NoteItem';
import Pagination from './Pagination';
import { NoteContext } from '../contexts/NoteContext';
import { AuthContext } from '../contexts/AuthContext';

const POSTS_PER_PAGE = 10;

function Home() {
  const { state, dispatch } = useContext(NoteContext);
  const { auth, logout } = useContext(AuthContext);
  const { notes, currentPage, totalPages } = state;
  const history = useHistory();

  const [notification, setNotification] = useState('Notification area');
  const [isAdding, setIsAdding] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');

  useEffect(() => {
    fetchNotes(currentPage)
      .then(({ notes, totalCount }) => {
        dispatch({ type: 'SET_NOTES', payload: notes });
        if (totalCount) {
          const calculatedTotalPages = Math.ceil(Number(totalCount) / POSTS_PER_PAGE);
          dispatch({ type: 'SET_TOTAL_PAGES', payload: calculatedTotalPages });
        }
      })
      .catch(error => console.error("Error fetching notes:", error));
  }, [currentPage, dispatch]);

  const handlePageChange = (newPage: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: newPage });
  };

  const handleSaveNewNote = async () => {
    if (!newNoteContent.trim() || !auth.token) return;
    try {
      // pass the token to the API
      await createNote(newNoteContent, auth.token);
      
      const { notes: updatedNotes, totalCount } = await fetchNotes(currentPage);
      dispatch({ type: 'SET_NOTES', payload: updatedNotes });
      if (totalCount) {
        const calculatedTotalPages = Math.ceil(Number(totalCount) / POSTS_PER_PAGE);
        dispatch({ type: 'SET_TOTAL_PAGES', payload: calculatedTotalPages });
      }
      setNotification('Added a new note');
      setIsAdding(false);
      setNewNoteContent('');
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  return (
    <>
      <div className="notification">{notification}</div>
      <h1>My Notes App</h1>

      {/* navigation buttons for guests, logout for logged-in users */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        {!auth.token ? (
          <>
            <button data-testid="go_to_login_button" onClick={() => history.push('/login')}>Go to Login</button>
            <button data-testid="go_to_create_user_button" onClick={() => history.push('/create-user')}>Create New User</button>
          </>
        ) : (
          <button data-testid="logout" onClick={logout}>Logout</button>
        )}
      </div>

      {/* only logged in users see the add note section */}
      {auth.token && (
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          {!isAdding ? (
            <button name="add_new_note" onClick={() => setIsAdding(true)}>Add new note</button>
          ) : (
            <div>
              <input type="text" value={newNoteContent} name="text_input_new_note" onChange={(e) => setNewNoteContent(e.target.value)} />
              <button name="text_input_save_new_note" onClick={handleSaveNewNote}>Save</button>
              <button name="text_input_cancel_new_note" onClick={() => { setIsAdding(false); setNewNoteContent(''); }}>Cancel</button>
            </div>
          )}
        </div>
      )}

      {notes.map((note) => (
        <NoteItem key={note._id} note={note} setNotification={setNotification} />
      ))}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </>
  );
}
export default Home;