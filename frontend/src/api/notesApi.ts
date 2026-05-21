import axios from 'axios';
import type { Note } from '../contexts/NoteContext';

const BASE_URL = 'http://localhost:3001/notes';

export const fetchNotes = async (page: number) => {
  const response = await axios.get(BASE_URL, { params: { _page: page, _per_page: 10 } });
  return {
    notes: response.data,
    totalCount: response.headers['x-total-count']
  };
};

export const createNote = async (content: string) => {
    const newNote = {
        title: "New Note",
        content: content,
        author: { name: "Anonymous", email: "anon@example.com" }
    }
  const response = await axios.post(BASE_URL, newNote);
  return response.data;
};

export const updateNote = async (id: string, updatedNote: Partial<Note>) => {
  const response = await axios.put(`${BASE_URL}/${id}`, updatedNote);
  return response.data;
};

export const deleteNote = async (id: string) => {
  await axios.delete(`${BASE_URL}/${id}`);
};