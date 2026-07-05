import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:3001/books';

export const fetchBooks = createAsyncThunk('books/fetchAll', async () => {
  const res = await fetch(API);
  return res.json();
});

export const addBook = createAsyncThunk('books/add', async (book) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  return res.json();
});

export const updateBook = createAsyncThunk('books/update', async ({ id, data }) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
});

export const deleteBook = createAsyncThunk('books/delete', async (id) => {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  return id;
});

const booksSlice = createSlice({
  name: 'books',
  initialState: { items: [], status: 'idle', error: null, search: '' },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchBooks.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchBooks.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addBook.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateBook.fulfilled, (s, a) => {
        const idx = s.items.findIndex(b => b.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(deleteBook.fulfilled, (s, a) => {
        s.items = s.items.filter(b => b.id !== a.payload);
      });
  },
});

export const { setSearch } = booksSlice.actions;
export default booksSlice.reducer;
