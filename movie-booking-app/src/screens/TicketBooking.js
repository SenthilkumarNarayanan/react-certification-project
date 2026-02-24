import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { BASE_URL } from '../constants/config';

export default function TicketBooking() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { movieId, showId, seats, totalAmount } = params;
  
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [qrData, setQrData] = useState('');

  const placeOrder = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieId,
          showId,
          userEmail: 'user@example.com',
          userName: 'Test User',
          seats: parseInt(seats),
          seatNumbers: Array(parseInt(seats)).fill('A1'), // Simplified
          totalAmount: parseFloat(totalAmount),
        }),
      });
      const data = await response.json();
      setQrData(data.qrData);
      setBookingConfirmed(true);
      Alert.alert('Booking Confirmed!', 'Check your email for details.');
    } catch (error) {
      Alert.alert('Error', 'Booking failed');
    }
  };

  return (
    <View style={styles.container}>
      {!bookingConfirmed ? (
        <>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Booking Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Seats:</Text>
              <Text style={styles.summaryValue}>{seats}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Amount:</Text>
              <Text style={styles.summaryValue}>${totalAmount}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.placeOrderButton}
            onPress={placeOrder}
          >
            <Text style={styles.placeOrderText}>Place Order</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.qrContainer}>
          <QRCode value={qrData} size={200} />
          <Text style={styles.qrText}>Show this QR at the counter</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
  },
  summaryCard: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#4b5563',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  placeOrderButton: {
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 8,
  },
  placeOrderText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  qrContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
  },
});