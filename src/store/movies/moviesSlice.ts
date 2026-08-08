import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { movieService } from '../../services/movieService';
import type { GetMoviesParams, MovieResponse, PersistMovieRequest } from '../../shared/types/movie';

interface MoviesState {
  items: MovieResponse[];
  page: number;
  size: number;
  totalCount: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  createError: string | null;
}

const initialState: MoviesState = {
  items: [],
  page: 1,
  size: 10,
  totalCount: 0,
  status: 'idle',
  error: null,
  createStatus: 'idle',
  createError: null,
};

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (params: GetMoviesParams = {}) => movieService.getMovies(params),
);

export const createMovie = createAsyncThunk(
  'movies/createMovie',
  async (request: PersistMovieRequest) => movieService.addMovie(request),
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    resetCreateStatus: (state) => {
      state.createStatus = 'idle';
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action: PayloadAction<Awaited<ReturnType<typeof movieService.getMovies>>>) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.page = action.payload.page;
        state.size = action.payload.size;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load movies';
      })
      .addCase(createMovie.pending, state => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(createMovie.fulfilled, state => {
        state.createStatus = 'succeeded';
      })
      .addCase(createMovie.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = action.error.message ?? 'Failed to create movie';
      });
  },
});

export const { resetCreateStatus } = moviesSlice.actions;

export default moviesSlice.reducer;
