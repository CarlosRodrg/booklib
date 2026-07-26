import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const API = 'http://localhost:3001/members';

export const fetchMembers = createAsyncThunk('members/fetchAll', async () => (await fetch(API)).json());
export const addMember = createAsyncThunk('members/add', async (data) => (await fetch(API, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const updateMember = createAsyncThunk('members/update', async ({ id, data }) => (await fetch(`${API}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const deleteMember = createAsyncThunk('members/delete', async (id) => { await fetch(`${API}/${id}`, { method:'DELETE' }); return id; });

const membersSlice = createSlice({
  name: 'members',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchMembers.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchMembers.rejected, (s) => { s.status = 'failed'; })
      .addCase(addMember.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateMember.fulfilled, (s, a) => { const i = s.items.findIndex(x => x.id === a.payload.id); if (i !== -1) s.items[i] = a.payload; })
      .addCase(deleteMember.fulfilled, (s, a) => { s.items = s.items.filter(x => x.id !== a.payload); });
  },
});
export default membersSlice.reducer;