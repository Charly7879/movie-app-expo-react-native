/**
 * useMovies
 * Hook que realiza o contiene todas las llamadas a la api de https://www.themoviedb.org/settings/api
 */
import { nowPlayingAction } from "@/app/core/actions/movies/now-playing.action";
import { popularMoviesAction } from "@/app/core/actions/movies/popular-movies.action";
import { topRatedMoviesAction } from "@/app/core/actions/movies/top-rated-movies.action";
import { upcomingMoviesAction } from "@/app/core/actions/movies/upcoming-movies.action";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const useMovies = () => {

    // Objeto de Tanstack para realizar la consulta a movies en cartelera
    const nowPlayingQuery = useQuery({
        queryKey: ['movies', 'nowPlaying'], // Qué se espera que responda queryFn
        queryFn: nowPlayingAction,
        staleTime: 1000 * 60 * 60 * 24 // Mantiene la data en caché por un tiempo determinado (24 hs)
    });

    // Objeto de Tanstack para realizar la consulta a movies populares
    const popularMoviesQuery = useQuery({
        queryKey: ['movies', 'popular'], // Qué se espera que responda queryFn
        queryFn: popularMoviesAction,
        staleTime: 1000 * 60 * 60 * 24 // Mantiene la data en caché por un tiempo determinado (24 hs)
    });

    // Objeto de Tanstack para realizar un infinity scroll
    const topRatedMoviesQuery = useInfiniteQuery({
        initialPageParam: 1, // Paginación inicial
        queryKey: ['movies', 'topRated'], // Qué se espera que responda queryFn
        queryFn: ({ pageParam }) => {
            console.log(pageParam);
            return topRatedMoviesAction({ page: pageParam });
        }, // Consulta al api desde topRatedMoviesAction por medio de Axios
        staleTime: 1000 * 60 * 60 * 24, // Mantiene la data en caché por un tiempo determinado (24 hs)
        getNextPageParam: (lastPage, pages) => pages.length + 1, // Siguiente paginación
    });

    // Objeto de Tanstack para realizar la consulta a movies upcoming
    const upcomingMoviesQuery = useQuery({
        queryKey: ['movies', 'upcoming'], // Qué se espera que responda queryFn
        queryFn: upcomingMoviesAction,
        staleTime: 1000 * 60 * 60 * 24 // Mantiene la data en caché por un tiempo determinado (24 hs)
    });

    return {
        nowPlayingQuery,
        popularMoviesQuery,
        topRatedMoviesQuery,
        upcomingMoviesQuery,
    };
};