import { configureStore } from '@reduxjs/toolkit';
import auth from '../shared/store/authSlice';
import productPage from '../pages/ProductPage/productPageSlice';
import checkout from '../pages/CheckoutPage/checkoutSlice';
export const store = configureStore({ reducer: { auth, productPage, checkout } });
