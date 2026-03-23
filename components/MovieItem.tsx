import type { Movie } from "@/hooks/useMovie";
import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w185";

const formatYear = (release_date: string): string =>
  release_date ? release_date.slice(0, 4) : "N/A";

interface MovieItemProps {
  movie: Movie;
  isFavorite?: boolean;
  onToggleFavorite?: (movie: Movie) => void;
}

export const MovieItem = memo(function MovieItem({
  movie,
  isFavorite = false,
  onToggleFavorite,
}: MovieItemProps) {
  const handleToggleFavorite = () => {
    onToggleFavorite?.(movie);
  };

  const backgroundColor = "#ffffff";
  const textColor = "#0f172a";
  const secondaryTextColor = "#6b7280";
  const placeholderBackgroundColor = "#f8fafc";

  return (
    <View style={[styles.movieItem, { backgroundColor }]}>
      {movie.poster_path ? (
        <Image
          source={{ uri: `${TMDB_IMAGE_BASE}${movie.poster_path}` }}
          style={styles.poster}
          contentFit="cover"
          accessibilityLabel={`Poster de ${movie.title}`}
        />
      ) : (
        <View
          style={[
            styles.poster,
            styles.posterPlaceholder,
            { backgroundColor: placeholderBackgroundColor },
          ]}
        >
          <Text
            style={[
              styles.posterPlaceholderText,
              { color: secondaryTextColor },
            ]}
          >
            Sem imagem
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={handleToggleFavorite}
        accessibilityLabel={
          isFavorite ? "Remover favorito" : "Marcar como favorito"
        }
      >
        <MaterialIcons
          name={isFavorite ? "favorite" : "favorite-border"}
          size={24}
          color={isFavorite ? "#ef4444" : "#94a3b8"}
        />
      </TouchableOpacity>

      <View style={styles.movieInfo}>
        <Text
          style={[styles.movieTitle, { color: textColor }]}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {movie.title}
        </Text>
        <Text style={[styles.movieYear, { color: secondaryTextColor }]}>
          {formatYear(movie.release_date)}
        </Text>
      </View>
    </View>
  );
});

MovieItem.displayName = "MovieItem";

const styles = StyleSheet.create({
  movieItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
  },
  posterPlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  posterPlaceholderText: {
    color: "#666",
    textAlign: "center",
    fontSize: 12,
    fontWeight: "500",
  },
  movieInfo: {
    flex: 1,
    marginLeft: 16,
  },
  favoriteButton: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 1,
    padding: 4,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    lineHeight: 22,
  },
  movieYear: {
    fontSize: 14,
    fontWeight: "500",
  },
});
