// Redux Store - combines all slices
// Main store configuration using Redux Toolkit

import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import themeReducer from './themeSlice';

// Configure the Redux store
export const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
  },
  
  // Add middleware for development
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['persist/PERSIST'],
      },
    }),
    
  // Enable Redux DevTools in development
  devTools: process.env.NODE_ENV !== 'production',
});

// Export types for TypeScript (optional, for future use)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;