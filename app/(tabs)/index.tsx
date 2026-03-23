import MovieList from "@/components/MovieList";
import { SearchBar } from "@/components/SearchBar";
import { useFavorites } from "@/hooks/useFavorites";
import { useMovie } from "@/hooks/useMovie";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function MoviesListScreen() {
  const {
    movies,
    loading,
    loadingMore,
    error,
    searchQuery,
    setSearchQuery,
    loadMoreMovies,
    refreshMovies,
    retryLoadMovies,
  } = useMovie();

  const { toggleFavorite, isFavorite, loadFavorites } = useFavorites();

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites]),
  );

  const handleLoadMore = useCallback(() => {
    loadMoreMovies();
  }, [loadMoreMovies]);

  const handleRefresh = useCallback(() => {
    refreshMovies();
  }, [refreshMovies]);

  const handleRetry = useCallback(() => {
    retryLoadMovies();
  }, [retryLoadMovies]);

  if (loading && movies.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Carregando filmes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retryButton} onPress={handleRetry}>
            Tentar Novamente
          </Text>
        </View>
      ) : (
        <>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          <MovieList
            movies={movies}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
            onEndReached={handleLoadMore}
            onRefresh={handleRefresh}
            loadingMore={loadingMore}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    color: "#64748b",
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 16,
    marginBottom: 16,
    textAlign: "center",
  },
  retryButton: {
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "600",
  },
});
