// App.js (root)
import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { store, persistor } from './src/redux/store';
import AppNavigator from './src/components/Navigation/AppNavigator';
import { loadUser } from './src/redux/slices/authSlice';
import { View, ActivityIndicator } from 'react-native';

export default function App() {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <Provider store={store}>
      <PersistGate 
        loading={
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#3b82f6" />
          </View>
        } 
        persistor={persistor}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaView>
      </PersistGate>
    </Provider>
  );
}