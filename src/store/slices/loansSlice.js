import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
const API = 'http://localhost:3001/loans';

export const fetchLoans = createAsyncThunk('loans/fetchAll', async () => (await fetch(API)).json());
export const addLoan = createAsyncThunk('loans/add', async (data) => (await fetch(API, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const updateLoan = createAsyncThunk('loans/update', async ({ id, data }) => (await fetch(`${API}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })).json());
export const deleteLoan = createAsyncThunk('loans/delete', async (id) => { await fetch(`${API}/${id}`, { method:'DELETE' }); return id; });

const loansSlice = createSlice({
  name: 'loans',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoans.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchLoans.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchLoans.rejected, (s) => { s.status = 'failed'; })
      .addCase(addLoan.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateLoan.fulfilled, (s, a) => { const i = s.items.findIndex(x => x.id === a.payload.id); if (i !== -1) s.items[i] = a.payload; })
      .addCase(deleteLoan.fulfilled, (s, a) => { s.items = s.items.filter(x => x.id !== a.payload); });
  },
});
export default loansSlice.reducer;