import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:3001/users';

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  const res = await fetch(`${API}?email=${email}&password=${password}`);
  const users = await res.json();
  if (users.length === 0) return rejectWithValue('Credenciales incorrectas.');
  if (!users[0].active) return rejectWithValue('Usuario desactivado.');
  return users[0];
});

export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  const check = await fetch(`${API}?email=${data.email}`);
  const existing = await check.json();
  if (existing.length > 0) return rejectWithValue('El correo ya está registrado.');
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, role: 'user', active: true }),
  });
  return res.json();
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('booklib_user') || 'null'),
    status: 'idle',
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem('booklib_user');
    },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.user = a.payload;
        localStorage.setItem('booklib_user', JSON.stringify(a.payload));
      })
      .addCase(loginUser.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload; })
      .addCase(registerUser.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.user = a.payload;
        localStorage.setItem('booklib_user', JSON.stringify(a.payload));
      })
      .addCase(registerUser.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload; });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;