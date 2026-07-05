import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:3001/authors';

export const fetchAuthors = createAsyncThunk('authors/fetchAll', async () => {
  const res = await fetch(API);
  return res.json();
});

export const addAuthor = createAsyncThunk('authors/add', async (author) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(author),
  });
  return res.json();
});

export const updateAuthor = createAsyncThunk('authors/update', async ({ id, data }) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
});

export const deleteAuthor = createAsyncThunk('authors/delete', async (id) => {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  return id;
});

const authorsSlice = createSlice({
  name: 'authors',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchAuthors.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchAuthors.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addAuthor.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateAuthor.fulfilled, (s, a) => {
        const idx = s.items.findIndex(x => x.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(deleteAuthor.fulfilled, (s, a) => {
        s.items = s.items.filter(x => x.id !== a.payload);
      });
  },
});

export default authorsSlice.reducer;
