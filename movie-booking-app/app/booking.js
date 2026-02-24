import { View, Text, TouchableOpacity, Alert, StyleSheet, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useState, useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../src/redux/hooks';
import { createBooking, clearLastBooking, resetBookingState } from '../src/redux/slices/bookingSlice';
import { addNotification } from '../src/redux/slices/uiSlice';

export default function BookingScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { movieId, showId, seats: seatCount, totalAmount } = params;
  
  const dispatch = useAppDispatch();
  const { lastBooking, isLoading, error } = useAppSelector((state) => state.bookings);
  
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  // Debug logs
  console.log('BookingScreen params:', { movieId, showId, seatCount, totalAmount });
  console.log('lastBooking:', lastBooking);
  console.log('isLoading:', isLoading);

  useEffect(() => {
    if (lastBooking && lastBooking.success) {
      console.log('Booking successful!', lastBooking);
      setBookingConfirmed(true);
      setBookingDetails({
        bookingId: lastBooking.bookingId,
        qrData: lastBooking.qrData,
        message: lastBooking.message
      });
      
      dispatch(addNotification({
        title: 'Booking Confirmed!',
        message: lastBooking.message || 'Your booking has been confirmed.',
        type: 'success'
      }));
      
      Alert.alert('Success', 'Booking confirmed! Check your email for details.');
    }
  }, [lastBooking, dispatch]);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
    }
  }, [error]);

  useEffect(() => {
    return () => {
      dispatch(clearLastBooking());
      dispatch(resetBookingState());
    };
  }, [dispatch]);

  const generateSeatNumbers = (count) => {
    const seats = [];
    const rows = ['A', 'B', 'C', 'D', 'E'];
    for (let i = 0; i < count; i++) {
      const row = rows[Math.floor(i / 10)];
      const number = (i % 10) + 1;
      seats.push(`${row}${number}`);
    }
    return seats;
  };

  const validateForm = () => {
    if (!userName.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return false;
    }
    if (!userEmail.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }
    return true;
  };

  const placeOrder = () => {
    if (!validateForm()) return;

    const seatNumbers = generateSeatNumbers(parseInt(seatCount));
    
    const bookingData = {
      movieId,
      showId,
      userEmail: userEmail.trim(),
      userName: userName.trim(),
      seats: parseInt(seatCount),
      seatNumbers,
      totalAmount: parseFloat(totalAmount)
    };
    
    console.log('Dispatching createBooking with data:', bookingData);
    dispatch(createBooking(bookingData));
  };

  const handleBackToHome = () => {
    setBookingConfirmed(false);
    setBookingDetails(null);
    router.push('/');
  };

  if (bookingConfirmed && bookingDetails) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.qrContainer}>
          <QRCode value={bookingDetails.qrData} size={250} />
          <Text style={styles.qrText}>Show this QR code at the counter</Text>
          
          <View style={styles.bookingDetailsCard}>
            <Text style={styles.detailsTitle}>Booking Confirmed!</Text>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Booking ID:</Text>
              <Text style={styles.detailValue}>{bookingDetails.bookingId}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Name:</Text>
              <Text style={styles.detailValue}>{userName}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Email:</Text>
              <Text style={styles.detailValue}>{userEmail}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Seats:</Text>
              <Text style={styles.detailValue}>{seatCount}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Amount:</Text>
              <Text style={styles.detailValue}>${totalAmount}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={handleBackToHome}
          >
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Booking Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Number of Seats:</Text>
          <Text style={styles.summaryValue}>{seatCount}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Amount:</Text>
          <Text style={[styles.summaryValue, styles.totalAmount]}>${totalAmount}</Text>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Your Details</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={userName}
            onChangeText={setUserName}
            editable={!isLoading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={userEmail}
            onChangeText={setUserEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
          />
          <Text style={styles.hintText}>
            Booking confirmation will be sent to this email
          </Text>
        </View>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.placeOrderButton, isLoading && styles.disabledButton]}
        onPress={placeOrder}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.placeOrderText}>Place Order</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  summaryCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#4b5563',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  totalAmount: {
    color: '#059669',
    fontSize: 18,
  },
  formCard: {
    backgroundColor: 'white',
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9fafb',
  },
  hintText: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  errorContainer: {
    backgroundColor: '#fee2e2',
    margin: 16,
    marginTop: 0,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#dc2626',
    textAlign: 'center',
  },
  placeOrderButton: {
    backgroundColor: '#3b82f6',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: '#9ca3af',
  },
  placeOrderText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  qrContainer: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
  },
  qrText: {
    fontSize: 16,
    color: '#4b5563',
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  bookingDetailsCard: {
    backgroundColor: '#f3f4f6',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    marginBottom: 30,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    flex: 2,
    textAlign: 'right',
  },
  homeButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  homeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});