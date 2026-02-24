import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { StyleSheet, View, TextInput, TouchableOpacity, Image, Modal, FlatList } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import MovieList from './MovieList';
import MovieCarousel from '../components/MovieCarousel';
import SearchResults from './SearchResults';
import { useAppDispatch } from '../redux/hooks';
import { searchMovies } from '../redux/slices/movieSlice';

const Tab = createMaterialTopTabNavigator();

export default function HomeTabs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim().length > 2) {
      setIsSearching(true);
      try {
        const resultAction = await dispatch(searchMovies(query));
        if (searchMovies.fulfilled.match(resultAction)) {
          setSearchResults(resultAction.payload.results);
          setShowSearchModal(true);
        }
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setIsSearching(false);
      }
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowSearchModal(false);
    setIsSearching(false);
  };

  return (
    <View style={styles.container}>
      {/* Header with Logo and Search */}
      <View style={styles.header}>
        <Image 
          source={require('../../assets/images/movielogo.avif')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity 
          style={styles.searchContainer}
          onPress={() => setShowSearchModal(true)}
        >
          <Ionicons name="search" size={20} color="#9ca3af" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={handleSearch}
            onFocus={() => setShowSearchModal(true)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </View>

      {/* Sticky Carousel */}
      <View style={styles.carouselContainer}>
        <MovieCarousel />
      </View>
      
      {/* Tabs and scrollable content */}
      <View style={styles.tabContainer}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, focused }) => {
              let iconName;
              if (route.name === 'Latest') iconName = focused ? 'film' : 'film-outline';
              else if (route.name === 'Upcoming') iconName = focused ? 'time' : 'time-outline';
              else if (route.name === 'Events') iconName = focused ? 'calendar' : 'calendar-outline';
              return <Ionicons name={iconName} size={20} color={color} />;
            },
            tabBarShowIcon: true,
            tabBarLabelStyle: styles.tabLabel,
            tabBarStyle: styles.tabBar,
            tabBarIndicatorStyle: styles.tabIndicator,
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: '#6b7280',
          })}
        >
          <Tab.Screen 
            name="Latest" 
            component={MovieList} 
            initialParams={{ category: 'latest' }}
          />
          <Tab.Screen 
            name="Upcoming" 
            component={MovieList} 
            initialParams={{ category: 'upcoming' }}
          />
          <Tab.Screen 
            name="Events" 
            component={MovieList} 
            initialParams={{ category: 'events' }}
          />
        </Tab.Navigator>
      </View>

      {/* Search Results Modal */}
      <Modal
        visible={showSearchModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={clearSearch}
      >
        <SearchResults 
          results={searchResults} 
          query={searchQuery}
          onClose={clearSearch}
          isSearching={isSearching}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    zIndex: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  logo: {
    width: 80,
    height: 40,
    marginRight: 18,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1f2937',
    padding: 0,
  },
  clearButton: {
    padding: 4,
  },
  carouselContainer: {
    height: 220,
    backgroundColor: 'white',
    zIndex: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  tabBar: {
    backgroundColor: 'white',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: '#3b82f6',
    height: 3,
  },
});