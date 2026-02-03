// User Slice - manages current user state
// Simple Redux Toolkit slice for global user state

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentUser: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '👤'
  },
  isAuthenticated: true,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Set current user (for login)
    setUser: (state, action) => {
      state.currentUser = action.payload;
      state.isAuthenticated = true;
    },
    
    // Clear user (for logout)
    clearUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
    
    // Update user profile
    updateUser: (state, action) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
  },
});

// Export actions
export const { setUser, clearUser, updateUser } = userSlice.actions;

// Export reducer
export default userSlice.reducer;