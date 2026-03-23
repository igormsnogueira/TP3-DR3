import { useCallback, useEffect, useState } from "react";

const TMDB_API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;
const TMDB_POPULAR_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=pt-BR&page=1`;
const TMDB_SEARCH_URL = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&language=pt-BR&include_adult=false&page=1`;
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w185";

export type Movie = {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
};

type TMDBResponse = {
  results: Movie[];
};

const getTmdbUrl = (query: string, page: number = 1) => {
  const cleaned = query.trim();
  const baseUrl = cleaned ? TMDB_SEARCH_URL : TMDB_POPULAR_URL;
  return `${baseUrl}&page=${page}${cleaned ? `&query=${encodeURIComponent(cleaned)}` : ""}`;
};

export const useMovie = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMorePages, setHasMorePages] = useState(true);

  const loadMovies = useCallback(
    async (query = "", page = 1, append = false) => {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      try {
        const url = getTmdbUrl(query, page);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(
            `Erro HTTP ${response.status} - ${response.statusText}`,
          );
        }

        const data: TMDBResponse = await response.json();
        const newMovies = data.results ?? [];

        if (append) {
          setMovies((prev) => [...prev, ...newMovies]);
        } else {
          setMovies(newMovies);
        }

        setHasMorePages(page < 10 && newMovies.length > 0);
        setCurrentPage(page);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido");
        if (!append) setMovies([]);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [],
  );

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
    setHasMorePages(true);
    loadMovies(debouncedQuery, 1, false);
  }, [loadMovies, debouncedQuery]);

  const loadMoreMovies = useCallback(() => {
    if (!loadingMore && hasMorePages) {
      const nextPage = currentPage + 1;
      loadMovies(debouncedQuery, nextPage, true);
    }
  }, [loadingMore, hasMorePages, currentPage, debouncedQuery, loadMovies]);

  const refreshMovies = useCallback(() => {
    setCurrentPage(1);
    setHasMorePages(true);
    loadMovies(debouncedQuery, 1, false);
  }, [loadMovies, debouncedQuery]);

  const retryLoadMovies = useCallback(() => {
    loadMovies(debouncedQuery, currentPage, false);
  }, [loadMovies, debouncedQuery, currentPage]);

  return {
    movies,
    loading,
    loadingMore,
    error,
    searchQuery,
    setSearchQuery,
    currentPage,
    hasMorePages,
    loadMoreMovies,
    refreshMovies,
    retryLoadMovies,
  };
};
