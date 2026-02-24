const express = require('express');
const router = express.Router();
const {
  getMoviesByCategory,
  getFeaturedMovies,
  getMovieDetails,
  searchMovies,
} = require('../controllers/movieController');

// Public routes
router.get('/featured', getFeaturedMovies);
router.get('/search', searchMovies);
router.get('/:category', getMoviesByCategory);
router.get('/details/:id', getMovieDetails);

module.exports = router;