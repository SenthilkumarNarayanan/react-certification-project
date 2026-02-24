const mongoose = require('mongoose'); // Add this line at the top
const Booking = require('../models/Booking');
const Show = require('../models/Show');
const Movie = require('../models/Movie');
const { sendBookingEmail } = require('../services/emailServices.js');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Public
exports.createBooking = async (req, res) => {
  try {
if (!req.body || Object.keys(req.body).length === 0) {
  return res.status(400).json({ error: 'Request body missing' });
}

const {
  movieId,
  showId,
  userEmail,
  userName,
  seats,
  seatNumbers,
  totalAmount
} = req.body;
    // Validate required fields
    if (!movieId || !showId || !userEmail || !userName || !seats || !seatNumbers || !totalAmount) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if show exists and has enough seats
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ error: 'Show not found' });
    }

    if (show.seatsAvailable < seats) {
      return res.status(400).json({ error: 'Not enough seats available' });
    }

    // Get movie details for email
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Generate QR code data
    const qrData = JSON.stringify({
      bookingId: new mongoose.Types.ObjectId(),
      movie: movie.title,
      show: `${new Date(show.date).toLocaleDateString()} at ${show.time}`,
      seats: seatNumbers.join(', '),
      totalAmount
    });

    // Create booking
    const booking = new Booking({
      movieId,
      showId,
      userId: userEmail,
      userName,
      seats,
      seatNumbers,
      totalAmount,
      qrCode: qrData,
    });

    await booking.save();

    // Update available seats
    show.seatsAvailable -= seats;
    await show.save();

    // Send confirmation email
    try {
      await sendBookingEmail({
        to: userEmail,
        userName,
        movie: movie.title,
        showDate: show.date,
        showTime: show.time,
        seats: seatNumbers,
        totalAmount,
        bookingId: booking._id,
        qrData,
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Continue even if email fails
    }

    res.status(201).json({
      success: true,
      bookingId: booking._id,
      qrData,
      message: 'Booking confirmed successfully'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Public
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('movieId')
      .populate('showId');

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get user bookings by email
// @route   GET /api/bookings/user/:email
// @access  Public
exports.getUserBookings = async (req, res) => {
  try {
    const { email } = req.params;
    
    const bookings = await Booking.find({ userId: email })
      .populate('movieId')
      .populate('showId')
      .sort({ bookingDate: -1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Public
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ error: 'Booking already cancelled' });
    }

    // Restore seats
    const show = await Show.findById(booking.showId);
    if (show) {
      show.seatsAvailable += booking.seats;
      await show.save();
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};