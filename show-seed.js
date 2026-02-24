const mongoose = require("mongoose");
const Show = require("./src/models/Show");

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/movie_booking")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ Connection error:", err));

// Get ObjectId from mongoose
const ObjectId = mongoose.Types.ObjectId;

// Sample shows for different movies
const shows = [
  // Shows for Dune: Part Two (movieId: "699bfb70c373c4d60db6d24a")
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24a"),
    date: new Date("2024-03-25"),
    time: "10:30 AM",
    seatsAvailable: 45,
    totalSeats: 50,
    price: 15.99,
    screenNumber: "Screen 1",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24a"),
    date: new Date("2024-03-25"),
    time: "2:00 PM",
    seatsAvailable: 32,
    totalSeats: 50,
    price: 18.99,
    screenNumber: "Screen 1",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24a"),
    date: new Date("2024-03-25"),
    time: "6:15 PM",
    seatsAvailable: 12,
    totalSeats: 50,
    price: 21.99,
    screenNumber: "Screen 1",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24a"),
    date: new Date("2024-03-25"),
    time: "9:30 PM",
    seatsAvailable: 28,
    totalSeats: 50,
    price: 24.99,
    screenNumber: "Screen 1",
    createdAt: new Date()
  },

  // Shows for Kung Fu Panda 4 (movieId: "699bfb70c373c4d60db6d24b")
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24b"),
    date: new Date("2024-03-26"),
    time: "11:00 AM",
    seatsAvailable: 38,
    totalSeats: 40,
    price: 14.99,
    screenNumber: "Screen 2",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24b"),
    date: new Date("2024-03-26"),
    time: "1:30 PM",
    seatsAvailable: 25,
    totalSeats: 40,
    price: 16.99,
    screenNumber: "Screen 2",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24b"),
    date: new Date("2024-03-26"),
    time: "4:00 PM",
    seatsAvailable: 8,
    totalSeats: 40,
    price: 18.99,
    screenNumber: "Screen 2",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24b"),
    date: new Date("2024-03-26"),
    time: "7:30 PM",
    seatsAvailable: 42,
    totalSeats: 50,
    price: 20.99,
    screenNumber: "Screen 3",
    createdAt: new Date()
  },

  // Shows for Godzilla x Kong (movieId: "699bfb70c373c4d60db6d24c")
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24c"),
    date: new Date("2024-03-27"),
    time: "10:00 AM",
    seatsAvailable: 55,
    totalSeats: 60,
    price: 16.99,
    screenNumber: "Screen 4",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24c"),
    date: new Date("2024-03-27"),
    time: "1:00 PM",
    seatsAvailable: 48,
    totalSeats: 60,
    price: 19.99,
    screenNumber: "Screen 4",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24c"),
    date: new Date("2024-03-27"),
    time: "4:30 PM",
    seatsAvailable: 22,
    totalSeats: 60,
    price: 22.99,
    screenNumber: "Screen 4",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24c"),
    date: new Date("2024-03-27"),
    time: "8:00 PM",
    seatsAvailable: 35,
    totalSeats: 60,
    price: 25.99,
    screenNumber: "Screen 5",
    createdAt: new Date()
  },

  // Shows for The Fall Guy (movieId: "699bfb70c373c4d60db6d24d")
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24d"),
    date: new Date("2024-03-28"),
    time: "11:30 AM",
    seatsAvailable: 28,
    totalSeats: 45,
    price: 15.99,
    screenNumber: "Screen 3",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24d"),
    date: new Date("2024-03-28"),
    time: "2:30 PM",
    seatsAvailable: 18,
    totalSeats: 45,
    price: 17.99,
    screenNumber: "Screen 3",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24d"),
    date: new Date("2024-03-28"),
    time: "6:00 PM",
    seatsAvailable: 5,
    totalSeats: 45,
    price: 20.99,
    screenNumber: "Screen 3",
    createdAt: new Date()
  },

  // Shows for Jazz Night Live (movieId: "699bfb70c373c4d60db6d24e") - Event
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24e"),
    date: new Date("2024-03-29"),
    time: "7:30 PM",
    seatsAvailable: 120,
    totalSeats: 150,
    price: 35.99,
    screenNumber: "Main Hall",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24e"),
    date: new Date("2024-03-30"),
    time: "7:30 PM",
    seatsAvailable: 85,
    totalSeats: 150,
    price: 35.99,
    screenNumber: "Main Hall",
    createdAt: new Date()
  },

  // Shows for Comedy Fest 2024 (movieId: "699bfb70c373c4d60db6d24f") - Event
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24f"),
    date: new Date("2024-04-01"),
    time: "8:00 PM",
    seatsAvailable: 200,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d24f"),
    date: new Date("2024-04-02"),
    time: "8:00 PM",
    seatsAvailable: 150,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  },
  // Additional shows for other movies
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d250"),
    date: new Date("2024-04-02"),
    time: "8:00 PM",
    seatsAvailable: 150,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d251"),
    date: new Date("2024-04-02"),
    time: "8:00 PM",
    seatsAvailable: 150,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d252"),
    date: new Date("2024-04-02"),
    time: "8:00 PM",
    seatsAvailable: 150,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  },
  {
    movieId: new ObjectId("699bfb70c373c4d60db6d253"),
    date: new Date("2024-04-02"),
    time: "8:00 PM",
    seatsAvailable: 150,
    totalSeats: 250,
    price: 45.99,
    screenNumber: "Auditorium A",
    createdAt: new Date()
  }
];

// Insert the shows
Show.insertMany(shows)
  .then((result) => {
    console.log(`✅ ${result.length} shows inserted successfully`);
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("❌ Error inserting shows:", err);
    mongoose.connection.close();
  });