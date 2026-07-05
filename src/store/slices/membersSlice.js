import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:3001/members';

export const fetchMembers = createAsyncThunk('members/fetchAll', async () => {
  const res = await fetch(API);
  return res.json();
});

export const addMember = createAsyncThunk('members/add', async (member) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(member),
  });
  return res.json();
});

export const updateMember = createAsyncThunk('members/update', async ({ id, data }) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
});

export const deleteMember = createAsyncThunk('members/delete', async (id) => {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  return id;
});

const membersSlice = createSlice({
  name: 'members',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchMembers.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchMembers.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addMember.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateMember.fulfilled, (s, a) => {
        const idx = s.items.findIndex(x => x.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(deleteMember.fulfilled, (s, a) => {
        s.items = s.items.filter(x => x.id !== a.payload);
      });
  },
});

export default membersSlice.reducer;
