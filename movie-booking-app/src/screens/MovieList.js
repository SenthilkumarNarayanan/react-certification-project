import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native'; // Make sure ActivityIndicator is imported
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchMoviesByCategory } from '../redux/slices/movieSlice';
import { setLoading } from '../redux/slices/uiSlice';

export default function MovieList({ route }) {
  const category = route?.params?.category || 'latest';
  const dispatch = useAppDispatch();
  const router = useRouter();
  
  const { byCategory, isLoading } = useAppSelector((state) => state.movies);
  const movies = byCategory[category] || [];

  useEffect(() => {
    dispatch(fetchMoviesByCategory(category));
  }, [category, dispatch]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  const renderMovie = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.poster }} style={styles.poster} resizeMode="cover" />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <View style={styles.detailsRow}>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.duration}>{item.duration} min</Text>
      </View>
      <TouchableOpacity
        style={styles.detailsButton}
        onPress={() => router.push(`/movie/${item._id}`)}
      >
        <Text style={styles.detailsButtonText}>Details</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={movies}
      renderItem={renderMovie}
      keyExtractor={item => item._id}
      numColumns={2}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 8,
  },
  card: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 8,
    margin: 8,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  poster: {
    width: '100%',
    height: 180,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  rating: {
    fontSize: 12,
    color: '#4b5563',
  },
  duration: {
    fontSize: 12,
    color: '#4b5563',
  },
  detailsButton: {
    backgroundColor: '#3b82f6',
    padding: 8,
    borderRadius: 4,
    marginTop: 8,
  },
  detailsButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
});