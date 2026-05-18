import { useContext, useState } from 'react';
import { deleteNote, updateNote } from '../api/notesApi';
import type { Note } from '../contexts/NoteContext';
import { NoteContext } from '../contexts/NoteContext';

interface NoteItemProps {
  note: Note;
  setNotification: (msg: string) => void;
}

export default function NoteItem({ note, setNotification }: NoteItemProps) {
  const { dispatch } = useContext(NoteContext);
  
  // Local state to manage Edit Mode
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(note.content);

  const handleDelete = async () => {
    try {
      await deleteNote(note._id);
      // Update central store
      dispatch({ type: 'DELETE_NOTE', payload: note._id });
      setNotification('Note deleted');
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handleSave = async () => {
    try {
      const updated = await updateNote(note._id, { content: editContent });
      // Update central store with the new note data
      dispatch({ type: 'UPDATE_NOTE', payload: updated });
      setIsEditing(false);
      setNotification('Note updated');
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const handleCancel = () => {
    setEditContent(note.content); // revert to original text
    setIsEditing(false);
  };

  return (
    <div className="note" data-testid={note._id}>
      <h2>{note.title}</h2>
      {/* Fallback to 'Anonymous' if author is null */}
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
          {note.content}
          <br />
          <button data-testid={`delete-${note._id}`} onClick={handleDelete}>Delete</button>
          <button data-testid={`edit-${note._id}`} onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}