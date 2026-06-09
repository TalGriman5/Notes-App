import axios from 'axios';
import type { Note } from '../contexts/NoteContext';

const BASE_URL = 'http://localhost:3001/notes';
const AUTH_URL = 'http://localhost:3001';

// helper to attach the token to protected requests
const getAuthHeaders = (token: string) => ({
  headers: { Authorization: `Bearer ${token}` }
});

export const fetchNotes = async (page: number) => {
  // fetching notes is public, no token needed
  const response = await axios.get(BASE_URL, { params: { _page: page, _per_page: 10 } });
  return {
    notes: response.data,
    totalCount: response.headers['x-total-count']
  };
};

export const createNote = async (content: string, token: string, name: string, email: string) => {
  const newNote = {
    title: "New Note",
    content: content,
    author: { name: name, email: email } // exact details from state
  };
  const response = await axios.post(BASE_URL, newNote, getAuthHeaders(token));
  return response.data;
};

export const updateNote = async (id: string, updatedNote: Partial<Note>, token: string) => {
  const response = await axios.put(`${BASE_URL}/${id}`, updatedNote, getAuthHeaders(token));
  return response.data;
};

export const deleteNote = async (id: string, token: string) => {
  await axios.delete(`${BASE_URL}/${id}`, getAuthHeaders(token));
};

// auth api 

export const loginUser = async (credentials: any) => {
  const response = await axios.post(`${AUTH_URL}/login`, credentials);
  // returns { token, username, name }
  return response.data; 
};

export const registerUser = async (userData: any) => {
  const response = await axios.post(`${AUTH_URL}/users`, userData);
  return response.data;
};

//  API call for the Notes-based AI assistant
export const completeAi = async (prompt: string, token: string) => {
  const response = await axios.post(`${AUTH_URL}/ai/complete`, { prompt }, getAuthHeaders(token));
  return response.data; // expects { text: string }
};