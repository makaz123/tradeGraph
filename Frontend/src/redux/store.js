import { configureStore } from '@reduxjs/toolkit';
import betReducer from './slices/betSlice';
import authReducer from './slices/authSlice';

const store = configureStore({
  reducer: {
    bet: betReducer,
    auth: authReducer,
  },

});

export default store;
