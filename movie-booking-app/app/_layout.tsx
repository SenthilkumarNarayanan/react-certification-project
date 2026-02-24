import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context'; // Correct import
import { store } from '../src/redux/store';
import Header from '../src/components/Header';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        <Stack
          screenOptions={{
            header: () => <Header />,
          }}
        />
      </SafeAreaView>
    </Provider>
  );
}