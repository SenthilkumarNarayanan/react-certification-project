// app/movie/[id].js
import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import MovieDetails from '../../src/screens/MovieDetails';

export default function MovieDetailsPage() {
  const { id } = useLocalSearchParams();
  return <MovieDetails movieId={id} />;
}