const Movie = require('../models/Movie');
const Show = require('../models/Show');

// @desc    Get movies by category
// @route   GET /api/movies/:category
// @access  Public
exports.getMoviesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    // Validate category
    if (!['latest', 'upcoming', 'events'].includes(category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const movies = await Movie.find({ category }).sort({ releaseDate: -1 });
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get featured movies for carousel
// @route   GET /api/movies/featured
// @access  Public
exports.getFeaturedMovies = async (req, res) => {
  try {
    // Get 5 most recent movies across all categories, or those marked as featured
    const movies = await Movie.find({ isFeatured: true })
      .sort({ releaseDate: -1 })
      .limit(5);
    
    // If no featured movies, get latest 5
    if (movies.length === 0) {
      const latestMovies = await Movie.find()
        .sort({ releaseDate: -1 })
        .limit(5);
      return res.json(latestMovies);
    }
    
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get movie details with shows
// @route   GET /api/movies/details/:id
// @access  Public
exports.getMovieDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // Get movie details
    const movie = await Movie.findById(id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Get shows for this movie
    const shows = await Show.find({ 
      movieId: id,
      date: { $gte: new Date() } // Only future shows
    }).sort({ date: 1, time: 1 });

    res.json({ movie, shows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Search movies
// @route   GET /api/movies/search?q=query
// @access  Public
exports.searchMovies = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    const movies = await Movie.find({
      title: { $regex: q, $options: 'i' }
    }).limit(10);

    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};