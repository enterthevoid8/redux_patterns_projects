import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'checkout', initialState: { step: 1 }, reducers: { nextStep: s => { s.step += 1; }, reset: s => { s.step = 1; } } });
export const { nextStep, reset } = slice.actions;
export default slice.reducer;
