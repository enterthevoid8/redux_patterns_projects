import { createSlice } from '@reduxjs/toolkit';
const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: { compact: false },
  reducers: { toggleCompact: s => { s.compact = !s.compact; } }
});
export const { toggleCompact } = preferencesSlice.actions;
export default preferencesSlice.reducer;
