// src/services/api.js
import { BASE_URL, API_ENDPOINTS, API_TIMEOUT } from '../constants/config';

export const fetchMovieDetails = async (movieId) => {
  try {
    // Use the endpoint from config
    const response = await fetch(API_ENDPOINTS.MOVIE_DETAILS(movieId), {
      timeout: API_TIMEOUT
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

export const fetchMoviesByCategory = async (category) => {
  try {
    const response = await fetch(API_ENDPOINTS.MOVIES_BY_CATEGORY(category));
    return await response.json();
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export const fetchFeaturedMovies = async () => {
  try {
    const response = await fetch(API_ENDPOINTS.FEATURED_MOVIES);
    return await response.json();
  } catch (error) {
    console.error('Error fetching featured movies:', error);
    throw error;
  }
};

export const createBooking = async (bookingData) => {
  try {
    const response = await fetch(API_ENDPOINTS.CREATE_BOOKING, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });
    return await response.json();
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};