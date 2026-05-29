import { configureStore } from '@reduxjs/toolkit';
import todos from '../modules/todos';
import preferences from '../modules/preferences';
export const store = configureStore({ reducer: { todos, preferences } });
