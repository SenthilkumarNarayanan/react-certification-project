// src/redux/slices/bookingSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BASE_URL } from '../../constants/config';

// Create booking
export const createBooking = createAsyncThunk(
  'bookings/create',
  async (bookingData, { rejectWithValue }) => {
    try {
      console.log('Sending booking data:', bookingData); // Debug log
      
      const response = await fetch(`${BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      
      const data = await response.json();
      console.log('Booking response:', data); // Debug log
      
      if (!response.ok) throw new Error(data.error || 'Booking failed');
      return data;
    } catch (error) {
      console.error('Booking error:', error);
      return rejectWithValue(error.message);
    }
  }
);

// Get bookings by email
export const fetchBookingsByEmail = createAsyncThunk(
  'bookings/fetchByEmail',
  async (email, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/bookings/user/${email}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch bookings');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Get booking by ID
export const fetchBookingById = createAsyncThunk(
  'bookings/fetchById',
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/bookings/${bookingId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch booking');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Cancel booking
export const cancelBooking = createAsyncThunk(
  'bookings/cancel',
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/api/bookings/${bookingId}/cancel`, {
        method: 'PUT'
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Cancellation failed');
      return { bookingId, ...data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  bookings: [],
  currentBooking: null,
  isLoading: false,
  error: null,
  lastBooking: null,
  selectedShow: null,
  seats: 1,
};

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setSelectedShow: (state, action) => {
      state.selectedShow = action.payload;
    },
    setSeats: (state, action) => {
      state.seats = action.payload;
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = null;
    },
    clearLastBooking: (state) => {
      state.lastBooking = null;
    },
    resetBookingState: (state) => {
      state.selectedShow = null;
      state.seats = 1;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.lastBooking = action.payload;
        // Add to bookings array if it doesn't exist
        const exists = state.bookings.some(b => b.bookingId === action.payload.bookingId);
        if (!exists) {
          state.bookings.unshift(action.payload);
        }
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Bookings by Email
      .addCase(fetchBookingsByEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBookingsByEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookingsByEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Booking by ID
      .addCase(fetchBookingById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBookingById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBooking = action.payload;
      })
      .addCase(fetchBookingById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Cancel Booking
      .addCase(cancelBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.bookings.findIndex(b => b._id === action.payload.bookingId);
        if (index !== -1) {
          state.bookings[index].status = 'cancelled';
        }
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  setSelectedShow, 
  setSeats, 
  clearCurrentBooking, 
  clearLastBooking,
  resetBookingState 
} = bookingSlice.actions;

export default bookingSlice.reducer;