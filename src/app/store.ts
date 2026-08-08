import { configureStore } from '@reduxjs/toolkit';
import moviesReducer from '../store/movies/moviesSlice';
import authReducer from '../store/auth/authSlice';

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
