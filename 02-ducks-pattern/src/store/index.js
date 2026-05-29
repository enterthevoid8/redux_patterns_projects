import { configureStore } from '@reduxjs/toolkit';
import auth from './auth.duck';
import counter from './counter.duck';
export const store = configureStore({ reducer: { auth, counter } });
