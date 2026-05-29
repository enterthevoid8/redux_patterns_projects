import { createSlice } from '@reduxjs/toolkit';
const todosSlice = createSlice({
  name: 'todos',
  initialState: { list: ['Create Redux store'] },
  reducers: { addTodo: (s, a) => { s.list.push(a.payload); } }
});
export const { addTodo } = todosSlice.actions;
export default todosSlice.reducer;
