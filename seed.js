const mongoose = require("mongoose");
const Movie = require("./models/Movie");

mongoose.connect("mongodb://localhost:27017/movie_booking");

const movies =  [
  {
    title: "Avengers: Endgame",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    rating: 8.4,
    releaseDate: new Date("2019-04-26"),
    duration: 181,
    description: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
    category: "latest",
    isFeatured: true
  },
  {
    title: "Spider-Man: No Way Home",
    poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    rating: 8.2,
    releaseDate: new Date("2021-12-17"),
    duration: 148,
    description: "Peter Parker's identity is revealed, bringing chaos and multiverse threats.",
    category: "latest",
    isFeatured: true
  },
  {
    title: "Dune: Part Two",
    poster: "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
    rating: 8.6,
    releaseDate: new Date("2024-03-01"),
    duration: 166,
    description: "Paul Atreides unites with the Fremen to seek revenge against those who destroyed his family.",
    category: "latest",
    isFeatured: true
  },
  {
    title: "Deadpool 3",
    poster: "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
    rating: 8.1,
    releaseDate: new Date("2024-07-26"),
    duration: 127,
    description: "Deadpool enters the MCU and causes multiverse madness.",
    category: "upcoming",
    isFeatured: false
  },
  {
    title: "Avatar 3",
    poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    rating: 8.5,
    releaseDate: new Date("2025-12-19"),
    duration: 190,
    description: "The next chapter of the Na'vi story on Pandora.",
    category: "upcoming",
    isFeatured: true
  },
  {
    title: "Joker: Folie à Deux",
    poster: "https://image.tmdb.org/t/p/w500/aciP8Km0waTLXEYf5ybFK5CSUxl.jpg",
    rating: 8.0,
    releaseDate: new Date("2024-10-04"),
    duration: 138,
    description: "Arthur Fleck returns with a musical psychological twist.",
    category: "upcoming",
    isFeatured: false
  },
  {
    title: "Taylor Swift: The Eras Tour",
    poster: "https://image.tmdb.org/t/p/w500/a5EreVlyB9fXzZ2z9KXx1Cdm42H.jpg",
    rating: 9.1,
    releaseDate: new Date("2023-10-13"),
    duration: 170,
    description: "Concert film capturing Taylor Swift's iconic Eras Tour.",
    category: "events",
    isFeatured: true
  },
  {
    title: "Coldplay Live 2024",
    poster: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
    rating: 8.9,
    releaseDate: new Date("2024-08-10"),
    duration: 140,
    description: "Live concert experience of Coldplay world tour.",
    category: "events",
    isFeatured: false
  },
  {
    title: "Interstellar Re-Release",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.7,
    releaseDate: new Date("2024-11-07"),
    duration: 169,
    description: "Special IMAX re-release of Christopher Nolan's sci-fi masterpiece.",
    category: "events",
    isFeatured: true
  },
  {
    title: "Mission Impossible 8",
    poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
    rating: 8.3,
    releaseDate: new Date("2025-06-28"),
    duration: 155,
    description: "Ethan Hunt returns for the most dangerous mission yet.",
    category: "latest",
    isFeatured: false
  }
] ;

Movie.insertMany(movies)
  .then(() => {
    console.log("✅ Movies inserted");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));