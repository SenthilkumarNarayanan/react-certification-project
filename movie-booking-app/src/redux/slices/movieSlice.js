import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BASE_URL } from '../../constants/config';

// Fetch movies by category
export const fetchMoviesByCategory = createAsyncThunk(
  'movies/fetchByCategory',
  async (category, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/movies/${category}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch movies');
      return { category, movies: data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch featured movies
export const fetchFeaturedMovies = createAsyncThunk(
  'movies/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/movies/featured`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch featured movies');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch movie details
export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchDetails',
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/movies/details/${movieId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch movie details');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Search movies
export const searchMovies = createAsyncThunk(
  'movies/search',
  async (query, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/movies/search?q=${query}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Search failed');
      return { query, results: data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    byCategory: {
      latest: [],
      upcoming: [],
      events: [],
    },
    featured: [],
    currentMovie: null,
    currentMovieShows: [],
    searchResults: [],
    searchQuery: '',
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentMovie: (state) => {
      state.currentMovie = null;
      state.currentMovieShows = [];
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchQuery = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Movies by Category
      .addCase(fetchMoviesByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMoviesByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        const { category, movies } = action.payload;
        state.byCategory[category] = movies;
      })
      .addCase(fetchMoviesByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Featured Movies
      .addCase(fetchFeaturedMovies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featured = action.payload;
      })
      .addCase(fetchFeaturedMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Movie Details
      .addCase(fetchMovieDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentMovie = action.payload.movie;
        state.currentMovieShows = action.payload.shows;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Search Movies
      .addCase(searchMovies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchResults = action.payload.results;
        state.searchQuery = action.payload.query;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentMovie, clearSearch } = movieSlice.actions;
export default movieSlice.reducer;