import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'auth', initialState: { name: 'Guest' }, reducers: { setName: (s, a) => { s.name = a.payload; } } });
export const { setName } = slice.actions;
export default slice.reducer;
