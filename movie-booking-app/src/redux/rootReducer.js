import { combineReducers } from '@reduxjs/toolkit';
import movieReducer from './slices/movieSlice';
import bookingReducer from './slices/bookingSlice';
import uiReducer from './slices/uiSlice';

const rootReducer = combineReducers({
  movies: movieReducer,
  bookings: bookingReducer,
  ui: uiReducer,
});

export default rootReducer;