import { configureStore } from '@reduxjs/toolkit';
import { api } from '../services/api';
import ui from '../features/ui/uiSlice';
export const store = configureStore({
  reducer: { ui, [api.reducerPath]: api.reducer },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(api.middleware),
});
