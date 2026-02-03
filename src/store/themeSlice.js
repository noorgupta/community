// Theme Slice - manages light/dark theme
// Simple Redux Toolkit slice for theme state

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mode: 'light', // 'light' or 'dark'
  colors: {
    primary: '#1da1f2',
    background: '#ffffff',
    text: '#14171a',
    border: '#e1e8ed',
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    // Toggle between light and dark theme
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      
      // Update colors based on theme
      if (state.mode === 'dark') {
        state.colors = {
          primary: '#1da1f2',
          background: '#15202b',
          text: '#ffffff',
          border: '#38444d',
        };
      } else {
        state.colors = {
          primary: '#1da1f2',
          background: '#ffffff',
          text: '#14171a',
          border: '#e1e8ed',
        };
      }
    },
    
    // Set specific theme
    setTheme: (state, action) => {
      state.mode = action.payload;
      
      // Update colors
      if (state.mode === 'dark') {
        state.colors = {
          primary: '#1da1f2',
          background: '#15202b',
          text: '#ffffff',
          border: '#38444d',
        };
      } else {
        state.colors = {
          primary: '#1da1f2',
          background: '#ffffff',
          text: '#14171a',
          border: '#e1e8ed',
        };
      }
    },
  },
});

// Export actions
export const { toggleTheme, setTheme } = themeSlice.actions;

// Export reducer
export default themeSlice.reducer;