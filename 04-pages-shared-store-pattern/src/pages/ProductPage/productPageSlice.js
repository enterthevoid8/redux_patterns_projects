import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'productPage', initialState: { selectedProduct: 'Keyboard' }, reducers: { selectProduct: (s, a) => { s.selectedProduct = a.payload; } } });
export const { selectProduct } = slice.actions;
export default slice.reducer;
