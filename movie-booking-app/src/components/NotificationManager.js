// src/components/NotificationManager.js
import { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { removeNotification } from '../redux/slices/uiSlice';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationManager() {
  const dispatch = useAppDispatch();
  const { notifications } = useAppSelector((state) => state.ui);

  useEffect(() => {
    // Set up auto-remove timers for new notifications
    const timers = notifications.map(notification => {
      if (!notification.read) {
        return setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, 5000);
      }
      return null;
    });

    // Cleanup timers on unmount
    return () => {
      timers.forEach(timer => {
        if (timer) clearTimeout(timer);
      });
    };
  }, [notifications, dispatch]);

  if (notifications.length === 0) return null;

  return (
    <View style={styles.container}>
      {notifications.map(notification => (
        <View 
          key={notification.id} 
          style={[
            styles.notification,
            notification.type === 'success' ? styles.success : styles.error
          ]}
        >
          <View style={styles.content}>
            <Text style={styles.title}>{notification.title}</Text>
            <Text style={styles.message}>{notification.message}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => dispatch(removeNotification(notification.id))}
            style={styles.closeButton}
          >
            <Ionicons name="close" size={20} color="white" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 1000,
  },
  notification: {
    flexDirection: 'row',
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  success: {
    backgroundColor: '#10b981',
  },
  error: {
    backgroundColor: '#ef4444',
  },
  content: {
    flex: 1,
  },
  title: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  message: {
    color: 'white',
    fontSize: 14,
  },
  closeButton: {
    padding: 4,
    justifyContent: 'center',
  },
});