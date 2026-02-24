import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeTabs from '../../screens/HomeTabs';
import MovieDetails from '../../screens/MovieDetails';
import TicketBooking from '../../screens/TicketBooking';
import Header from '../Header';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      
    >
      <Stack.Screen 
        name="HomeTabs" 
        component={HomeTabs} 
        options={{ title: 'Home' }}
      />
      <Stack.Screen 
        name="MovieDetails" 
        component={MovieDetails} 
        options={{ title: 'Movie Details' }}
      />
      <Stack.Screen 
        name="TicketBooking" 
        component={TicketBooking} 
        options={{ title: 'Booking' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;