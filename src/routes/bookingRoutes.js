const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookingById,
  getUserBookings,
  cancelBooking,
} = require('../controllers/bookingController.js');

// Public routes
router.post('/', createBooking);
router.get('/:id', getBookingById);
router.get('/user/:email', getUserBookings);
router.put('/:id/cancel', cancelBooking);

module.exports = router;