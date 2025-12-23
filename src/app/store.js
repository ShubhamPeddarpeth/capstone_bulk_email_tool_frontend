import { configureStore } from '@reduxjs/toolkit';
import emailReducer from '../features/email/emailSlice.js';

export const store = configureStore({
  reducer: {
    email: emailReducer,
  },
});


