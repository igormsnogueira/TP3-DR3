import type { Movie } from "@/hooks/useMovie";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const FAVORITES_STORAGE_KEY = "@tp3-dr3/favorites";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const saved: Movie[] = JSON.parse(raw);
        setFavorites(Array.isArray(saved) ? saved : []);
      } else {
        setFavorites([]);
      }
    } catch {
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveFavorites = useCallback(async (nextFavorites: Movie[]) => {
    try {
      await AsyncStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(nextFavorites),
      );
      setFavorites(nextFavorites);
    } catch {}
  }, []);

  const toggleFavorite = useCallback(
    (movie: Movie) => {
      const isAlready = favorites.some((item) => item.id === movie.id);
      const nextFavorites = isAlready
        ? favorites.filter((item) => item.id !== movie.id)
        : [...favorites, movie];

      saveFavorites(nextFavorites);
    },
    [favorites, saveFavorites],
  );

  const isFavorite = useCallback(
    (movieId: number) => favorites.some((item) => item.id === movieId),
    [favorites],
  );

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite,
    loadFavorites,
  };
};
