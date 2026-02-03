// Redux Store - combines user and theme slices
// Main store configuration using Redux Toolkit

import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});