// src/constants/config.js

// Base URL for your backend API
// Choose the appropriate one based on your development environment

// For Android Emulator (10.0.2.2 is special alias for localhost)
export const BASE_URL = 'http://192.168.1.36:5000';// replace your base url

// For iOS Simulator (localhost works)
// export const BASE_URL = 'http://localhost:5000';

// For Physical Device (use your computer's actual IP address)
// Find your IP with:
// Windows: ipconfig -> IPv4 Address
// Mac: ifconfig | grep inet
// export const BASE_URL = 'http://192.168.1.100:5000';

// For Production (when deployed)
// export const BASE_URL = 'https://your-production-api.com';

// API Endpoints
export const API_ENDPOINTS = {
  // Movies
  FEATURED_MOVIES: `${BASE_URL}/api/movies/featured`,
  MOVIES_BY_CATEGORY: (category) => `${BASE_URL}/api/movies/${category}`,
  MOVIE_DETAILS: (id) => `${BASE_URL}/api/movies/details/${id}`,
  SEARCH_MOVIES: (query) => `${BASE_URL}/api/movies/search?q=${query}`,
  
  // Bookings
  CREATE_BOOKING: `${BASE_URL}/api/bookings`,
  GET_BOOKING: (id) => `${BASE_URL}/api/bookings/${id}`,
  USER_BOOKINGS: (email) => `${BASE_URL}/api/bookings/user/${email}`,
  CANCEL_BOOKING: (id) => `${BASE_URL}/api/bookings/${id}/cancel`,
  
  // Health Check
  HEALTH: `${BASE_URL}/health`,
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'MovieTicket Booking',
  APP_VERSION: '1.0.0',
  
  // Pagination
  MOVIES_PER_PAGE: 10,
  
  // Date Format
  DATE_FORMAT: 'DD MMM YYYY',
  TIME_FORMAT: 'hh:mm A',
  
  // Currency
  CURRENCY: '$',
  
  // Default values
  DEFAULT_SEATS: 1,
  MAX_SEATS: 10,
  MIN_SEATS: 1,
};

// API Timeout (in milliseconds)
export const API_TIMEOUT = 30000; // 30 seconds

// Feature Flags
export const FEATURES = {
  ENABLE_BOOKING: true,
  ENABLE_SEARCH: true,
  ENABLE_CAROUSEL: true,
  ENABLE_NOTIFICATIONS: false,
};

// Colors (if needed for constants)
export const COLORS = {
  PRIMARY: '#3b82f6',
  SECONDARY: '#10b981',
  DANGER: '#ef4444',
  WARNING: '#f59e0b',
  INFO: '#3b82f6',
  SUCCESS: '#10b981',
  DARK: '#1f2937',
  LIGHT: '#f3f4f6',
  WHITE: '#ffffff',
  BLACK: '#000000',
  GRAY: '#6b7280',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  NOT_FOUND: 'Movie not found.',
  BOOKING_FAILED: 'Booking failed. Please try again.',
  INVALID_SEATS: 'Please select valid number of seats.',
  NO_SHOWS: 'No shows available for this movie.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  BOOKING_CONFIRMED: 'Booking confirmed! Check your email for details.',
  BOOKING_CANCELLED: 'Booking cancelled successfully.',
};

// Validation Rules
export const VALIDATION = {
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 50,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 50,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[0-9]{10}$/,
};