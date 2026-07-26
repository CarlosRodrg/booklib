import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import booksReducer from './slices/booksSlice';
import authorsReducer from './slices/authorsSlice';
import membersReducer from './slices/membersSlice';
import loansReducer from './slices/loansSlice';
import usersReducer from './slices/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    books: booksReducer,
    authors: authorsReducer,
    members: membersReducer,
    loans: loansReducer,
    users: usersReducer,
  },
});

export default store;