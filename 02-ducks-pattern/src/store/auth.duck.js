import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({
  name: 'auth', initialState: { user: null },
  reducers: { login: s => { s.user = 'Ravi'; }, logout: s => { s.user = null; } }
});
export const { login, logout } = slice.actions;
export const selectUser = state => state.auth.user;
export default slice.reducer;
