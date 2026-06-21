import { useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { completeAi, createNote, fetchNotes } from '../api/notesApi';
import { AuthContext } from '../contexts/AuthContext';
import { NoteContext } from '../contexts/NoteContext';
import NoteItem from './NoteItem';
import Pagination from './Pagination';

const POSTS_PER_PAGE = 10;

function Home() {
  const { state, dispatch } = useContext(NoteContext);
  const { auth, logout } = useContext(AuthContext);
  const { notes, currentPage, totalPages, cache } = state;
  const history = useHistory();

  const [notification, setNotification] = useState('Notification area');
  
  const [isAdding, setIsAdding] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');
  
  const [showAiPrompt, setShowAiPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  const [isSanitizerOn, setIsSanitizerOn] = useState(true);

  // Caching logic
  useEffect(() => {
    const loadData = async () => {
      // Save the total pages in a local variable to avoid waiting for React's next render cycle
      let currentTotalPages = totalPages; 

      if (cache[currentPage]) {
        dispatch({ type: 'SET_NOTES', payload: { page: currentPage, notes: cache[currentPage] } });
      } else {
        const { notes: fetchedNotes, totalCount } = await fetchNotes(currentPage);
        dispatch({ type: 'SET_NOTES', payload: { page: currentPage, notes: fetchedNotes } });
        if (totalCount) {
          // Immediately update our local variable so the prefetch logic below works on the first load
          currentTotalPages = Math.ceil(Number(totalCount) / POSTS_PER_PAGE);
          dispatch({ type: 'SET_TOTAL_PAGES', payload: currentTotalPages });
        }
      }

      // Prefetching logic: safely fetches pages within a window of [-2, +2]
      const pagesToPrefetch = [currentPage - 2, currentPage - 1, currentPage + 1, currentPage + 2];
      for (const p of pagesToPrefetch) {
        if (p > 0 && p <= currentTotalPages && !cache[p]) {
          fetchNotes(p).then(({ notes: preNotes }) => {
            dispatch({ type: 'SET_NOTES', payload: { page: p, notes: preNotes } });
          }).catch(() => {});
        }
      }
    };
    
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handlePageChange = (newPage: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: newPage });
  };

  const handleSaveNewNote = async () => {
    if (!newNoteContent.trim() || !auth.token || !auth.name || !auth.email) return;
    try {
      const createdNote = await createNote(newNoteContent, auth.token, auth.name, auth.email);
      
      dispatch({ type: 'ADD_NOTE', payload: createdNote });
      const { notes: updatedNotes, totalCount } = await fetchNotes(currentPage);
      dispatch({ type: 'SET_NOTES', payload: { page: currentPage, notes: updatedNotes } });
      
      if (totalCount) {
        dispatch({ type: 'SET_TOTAL_PAGES', payload: Math.ceil(Number(totalCount) / POSTS_PER_PAGE) });
      }
      
      setNotification('Added a new note');
      setIsAdding(false);
      setNewNoteContent('');
      setShowAiPrompt(false);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const handleAiSubmit = async () => {
    if (!aiPrompt.trim() || !auth.token) return;
    try {
      setNotification('AI is thinking...');
      const response = await completeAi(aiPrompt, auth.token);
      setNewNoteContent((prev) => prev + (prev ? '\n\n' : '') + response.text);
      setNotification('AI draft complete');
      setAiPrompt('');
      setShowAiPrompt(false);
    } catch (error) {
      console.error("Error with AI:", error);
      setNotification('Failed to generate AI response');
    }
  };
  
  return (
    <>
      <div className="notification">{notification}</div>
      <h1>My Notes App</h1>
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <button 
          data-testid="sanitizer_toggle" 
          onClick={() => setIsSanitizerOn(!isSanitizerOn)}
        >
          Sanitizer: {isSanitizerOn ? 'ON' : 'OFF'}
        </button>
      </div>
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

      {auth.token && (
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          {!isAdding ? (
            <button name="add_new_note" onClick={() => setIsAdding(true)}>Add new note</button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <div style={{ display: 'flex', gap: '5px' }}>
                <textarea 
                  value={newNoteContent} 
                  name="text_input_new_note" 
                  onChange={(e) => setNewNoteContent(e.target.value)} 
                  rows={4}
                  cols={40}
                />
                <button data-testid="help_me_write" onClick={() => setShowAiPrompt(!showAiPrompt)}>★</button>
              </div>

              {showAiPrompt && (
                <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
                  <input 
                    type="text" 
                    placeholder="Ask AI to write something..." 
                    data-testid="help_me_write_prompt" 
                    value={aiPrompt} 
                    onChange={(e) => setAiPrompt(e.target.value)} 
                  />
                  <button data-testid="help_me_write_submit" onClick={handleAiSubmit}>Generate</button>
                </div>
              )}

              <div>
                <button name="text_input_save_new_note" onClick={handleSaveNewNote}>Save</button>
                <button name="text_input_cancel_new_note" onClick={() => { setIsAdding(false); setNewNoteContent(''); setShowAiPrompt(false); }}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      )}

      {notes.map((note) => (
          <NoteItem 
      key={note._id} 
      note={note} 
      setNotification={setNotification} 
      isSanitizerOn={isSanitizerOn} 
    />
      ))}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </>
  );
}
export default Home;