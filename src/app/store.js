import { configureStore } from 'reduxjs/tookit';
import emailReducer from '../features/email/emailSlice.js';

export const store = configureStore({
  reducer: {
    email: emailReducer,
  },
});


