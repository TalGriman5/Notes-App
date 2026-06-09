import React, { createContext, useReducer } from 'react';

export interface Note {
  _id: string;
  title: string;
  author: {
    name: string;
    email: string;
  } | null;
  content: string;
}

// added 'cache' to store pages we already fetched
interface AppState {
  notes: Note[];
  currentPage: number;
  totalPages: number;
  cache: Record<number, Note[]>; 
}

type Action =
  | { type: 'SET_NOTES'; payload: { page: number; notes: Note[] } }
  | { type: 'SET_TOTAL_PAGES'; payload: number }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }; 

const initialState: AppState = {
  notes: [],
  currentPage: 1,
  totalPages: 1,
  cache: {},
};

const noteReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_NOTES':
      return { 
        ...state, 
        notes: action.payload.notes,
        //  save the fetched page into our cache dictionary
        cache: { ...state.cache, [action.payload.page]: action.payload.notes }
      };
    case 'SET_TOTAL_PAGES':
      return { ...state, totalPages: action.payload };
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    case 'ADD_NOTE':
      // invalidate cache on new data so we don't see stale pages
      return { ...state, cache: {}, notes: [action.payload, ...state.notes] };
    case 'UPDATE_NOTE':
      return {
        ...state,
        cache: {}, 
        notes: state.notes.map((note) =>
          note._id === action.payload._id ? action.payload : note
        ),
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        cache: {}, 
        notes: state.notes.filter((note) => note._id !== action.payload),
      };
    default:
      return state;
  }
};

export const NoteContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => null });

export const NoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(noteReducer, initialState);

  return (
    <NoteContext.Provider value={{ state, dispatch }}>
      {children}
    </NoteContext.Provider>
  );
};