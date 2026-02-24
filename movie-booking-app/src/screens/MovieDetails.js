import { View, Text, Image, ScrollView, TouchableOpacity, Alert, ActivityIndicator, StyleSheet } from 'react-native'; // Make sure all are imported
import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchMovieDetails, clearCurrentMovie } from '../redux/slices/movieSlice';
import { setSelectedShow, setSeats } from '../redux/slices/bookingSlice';

export default function MovieDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { id } = params;
  
  const dispatch = useAppDispatch();
  const { currentMovie, currentMovieShows, isLoading } = useAppSelector((state) => state.movies);
  const { selectedShow, seats } = useAppSelector((state) => state.bookings);

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id));
    }
    return () => {
      dispatch(clearCurrentMovie());
    };
  }, [id, dispatch]);

  const handleBookNow = () => {
    if (!selectedShow) {
      Alert.alert('Please select a show');
      return;
    }
    router.push({
      pathname: '/booking',
      params: {
        movieId: currentMovie._id,
        showId: selectedShow._id,
        seats: seats.toString(),
        totalAmount: (selectedShow.price * seats).toString()
      }
    });
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  if (!currentMovie) {
    return (
      <View style={styles.centerContainer}>
        <Text>Movie not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.movieHeader}>
        <Image source={{ uri: currentMovie.poster }} style={styles.poster} />
        <View style={styles.movieInfo}>
          <Text style={styles.title}>{currentMovie.title}</Text>
          <Text style={styles.infoText}>Duration: {currentMovie.duration} min</Text>
          <Text style={styles.infoText}>Release: {new Date(currentMovie.releaseDate).toLocaleDateString()}</Text>
          <Text style={styles.infoText}>Rating: ⭐ {currentMovie.rating}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Available Shows</Text>
      
      {currentMovieShows.length === 0 ? (
        <View style={styles.noShowsContainer}>
          <Text style={styles.noShowsText}>No shows available for this movie</Text>
        </View>
      ) : (
        currentMovieShows.map(show => (
          <TouchableOpacity
            key={show._id}
            style={[
              styles.showCard,
              selectedShow?._id === show._id && styles.selectedShow
            ]}
            onPress={() => dispatch(setSelectedShow(show))}
          >
            <Text style={styles.showTime}>
              {new Date(show.date).toLocaleDateString()} at {show.time}
            </Text>
            <Text style={styles.showDetails}>
              Seats available: {show.seatsAvailable}
            </Text>
            <Text style={styles.showPrice}>
              Price: ${show.price}
            </Text>
          </TouchableOpacity>
        ))
      )}

      {currentMovieShows.length > 0 && (
        <>
          <View style={styles.seatsContainer}>
            <Text style={styles.seatsLabel}>Number of Seats:</Text>
            <View style={styles.seatsRow}>
              {[1,2,3,4,5].map(num => (
                <TouchableOpacity
                  key={num}
                  style={[
                    styles.seatButton,
                    seats === num && styles.selectedSeat
                  ]}
                  onPress={() => dispatch(setSeats(num))}
                >
                  <Text style={[styles.seatText, seats === num && styles.selectedSeatText]}>
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.bookButton,
              !selectedShow && styles.bookButtonDisabled
            ]}
            onPress={handleBookNow}
            disabled={!selectedShow}
          >
            <Text style={styles.bookButtonText}>
              {selectedShow ? 'Book Now' : 'Select a Show'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  movieHeader: {
    flexDirection: 'row',
    padding: 16,
  },
  poster: {
    width: 128,
    height: 192,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  movieInfo: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  noShowsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noShowsText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  showCard: {
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  selectedShow: {
    backgroundColor: '#eff6ff',
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  showTime: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1f2937',
  },
  showDetails: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 2,
  },
  showPrice: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '600',
    marginTop: 2,
  },
  seatsContainer: {
    padding: 16,
    marginTop: 8,
  },
  seatsLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1f2937',
  },
  seatsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  seatButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 8,
    backgroundColor: '#f3f4f6',
  },
  selectedSeat: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  seatText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
  },
  selectedSeatText: {
    color: 'white',
  },
  bookButton: {
    backgroundColor: '#10b981',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bookButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  bookButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});