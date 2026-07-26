import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const API = 'http://localhost:3001/users';

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => (await fetch(API)).json());
export const updateUser = createAsyncThunk('users/update', async ({ id, data }) => (await fetch(`${API}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const deleteUser = createAsyncThunk('users/delete', async (id) => { await fetch(`${API}/${id}`, { method:'DELETE' }); return id; });

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchUsers.rejected, (s) => { s.status = 'failed'; })
      .addCase(updateUser.fulfilled, (s, a) => { const i = s.items.findIndex(x => x.id === a.payload.id); if (i !== -1) s.items[i] = a.payload; })
      .addCase(deleteUser.fulfilled, (s, a) => { s.items = s.items.filter(x => x.id !== a.payload); });
  },
});
export default usersSlice.reducer;