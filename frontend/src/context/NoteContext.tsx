import React, { createContext, useReducer } from 'react';

// match the exact structure of our new MongoDB backend
export interface Note {
  _id: string;
  title: string;
  author: {
    name: string;
    email: string;
  } | null;
  content: string;
}

// this is what our central store will hold
interface AppState {
  notes: Note[];
  currentPage: number;
  totalPages: number;
}

// all the possible actions we can send to our reducer
type Action =
  | { type: 'SET_NOTES'; payload: Note[] }
  | { type: 'SET_TOTAL_PAGES'; payload: number }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }; // payload is the _id

const initialState: AppState = {
  notes: [],
  currentPage: 1,
  totalPages: 1,
};

// the reducer function that updates the state based on the action type
const noteReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_NOTES':
      return { ...state, notes: action.payload };
    case 'SET_TOTAL_PAGES':
      return { ...state, totalPages: action.payload };
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] };
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map((note) =>
          note._id === action.payload._id ? action.payload : note
        ),
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((note) => note._id !== action.payload),
      };
    default:
      return state;
  }
};

// create the context so other components can use it
export const NoteContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => null });

// context provider component to wrap our app
export const NoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(noteReducer, initialState);

  return (
    <NoteContext.Provider value={{ state, dispatch }}>
      {children}
    </NoteContext.Provider>
  );
};