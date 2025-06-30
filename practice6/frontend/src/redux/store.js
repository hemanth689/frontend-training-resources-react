import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../pages/auth/slices/authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
