import React, { memo } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { Movie } from "../hooks/useMovie";
import { MovieItem } from "./MovieItem";

interface MovieListProps {
  movies: Movie[];
  onToggleFavorite: (movie: Movie) => void;
  isFavorite: (movie: Movie) => boolean;
  onEndReached: () => void;
  onRefresh: () => void;
  loadingMore: boolean;
}

const MovieList = memo<MovieListProps>(
  ({
    movies,
    onToggleFavorite,
    isFavorite,
    onEndReached,
    onRefresh,
    loadingMore,
  }) => {
    const renderMovie = React.useCallback(
      ({ item }: { item: Movie }) => (
        <MovieItem
          movie={item}
          onToggleFavorite={onToggleFavorite}
          isFavorite={isFavorite(item.id)}
        />
      ),
      [onToggleFavorite, isFavorite],
    );

    return (
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMovie}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footerLoading}>
              <ActivityIndicator size="small" color="#2563eb" />
            </View>
          ) : null
        }
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum filme encontrado</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    );
  },
);

const styles = StyleSheet.create({
  footerLoading: {
    paddingVertical: 16,
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: 16,
  },
});

MovieList.displayName = "MovieList";

export default MovieList;
