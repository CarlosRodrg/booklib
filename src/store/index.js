import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './slices/booksSlice';
import authorsReducer from './slices/authorsSlice';
import membersReducer from './slices/membersSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    books: booksReducer,
    authors: authorsReducer,
    members: membersReducer,
    ui: uiReducer,
  },
});

export default store;
