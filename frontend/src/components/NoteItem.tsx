import { useContext, useState } from 'react';
import { deleteNote, updateNote } from '../api/notesApi';
import { AuthContext } from '../contexts/AuthContext';
import type { Note } from '../contexts/NoteContext';
import { NoteContext } from '../contexts/NoteContext';

// import our new sanitizer function
import { sanitizeHtml } from './sanitizer';

interface NoteItemProps {
  note: Note;
  setNotification: (msg: string) => void;
  // get the toggle status from the Home component
  isSanitizerOn: boolean; 
}

export default function NoteItem({ note, setNotification, isSanitizerOn }: NoteItemProps) {
  const { dispatch } = useContext(NoteContext);
  const { auth } = useContext(AuthContext); 
  
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(note.content);

  // show edit/delete only if logged in AND the note belongs to the user
  const isOwner = auth.token && (auth.email === note.author?.email);

  const handleDelete = async () => {
    if (!auth.token) return;
    try {
      await deleteNote(note._id, auth.token); 
      dispatch({ type: 'DELETE_NOTE', payload: note._id });
      setNotification('Note deleted');
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handleSave = async () => {
    if (!auth.token) return;
    try {
      const updated = await updateNote(note._id, { content: editContent }, auth.token);
      dispatch({ type: 'UPDATE_NOTE', payload: updated });
      setIsEditing(false);
      setNotification('Note updated');
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const handleCancel = () => {
    setEditContent(note.content); 
    setIsEditing(false);
  };

  // the main logic: sanitize if ON, otherwise show the raw dangerous content
  const displayContent = isSanitizerOn ? sanitizeHtml(note.content) : note.content;

  return (
    <div className="note" data-testid={note._id}>
      <h2>{note.title}</h2>
      <small>By {note.author ? note.author.name : 'Anonymous'}</small>
      <br />
      
      {isEditing ? (
        <>
          <textarea
            data-testid={`text_input-${note._id}`}
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
          />
          <button data-testid={`text_input_save-${note._id}`} onClick={handleSave}>Save</button>
          <button data-testid={`text_input_cancel-${note._id}`} onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          {/* inject the final content here instead of the raw note.content */}
          <div data-testid="note_body" dangerouslySetInnerHTML={{ __html: displayContent }} />
          <br />
          {/* render buttons conditionally based on isOwner */}
          {isOwner && (
            <>
              <button data-testid={`delete-${note._id}`} onClick={handleDelete}>Delete</button>
              <button data-testid={`edit-${note._id}`} onClick={() => setIsEditing(true)}>Edit</button>
            </>
          )}
        </>
      )}
    </div>
  );
}