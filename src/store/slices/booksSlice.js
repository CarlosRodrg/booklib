import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const API = 'http://localhost:3001/books';

export const fetchBooks = createAsyncThunk('books/fetchAll', async () => (await fetch(API)).json());
export const addBook = createAsyncThunk('books/add', async (data) => (await fetch(API, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const updateBook = createAsyncThunk('books/update', async ({ id, data }) => (await fetch(`${API}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const deleteBook = createAsyncThunk('books/delete', async (id) => { await fetch(`${API}/${id}`, { method:'DELETE' }); return id; });

const booksSlice = createSlice({
  name: 'books',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchBooks.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchBooks.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addBook.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateBook.fulfilled, (s, a) => { const i = s.items.findIndex(x => x.id === a.payload.id); if (i !== -1) s.items[i] = a.payload; })
      .addCase(deleteBook.fulfilled, (s, a) => { s.items = s.items.filter(x => x.id !== a.payload); });
  },
});
export default booksSlice.reducer;