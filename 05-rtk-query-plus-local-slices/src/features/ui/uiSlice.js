import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'ui', initialState: { showPosts: true }, reducers: { togglePosts: s => { s.showPosts = !s.showPosts; } } });
export const { togglePosts } = slice.actions;
export default slice.reducer;
