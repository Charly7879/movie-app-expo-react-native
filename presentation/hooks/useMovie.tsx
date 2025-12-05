/**
 * useMovie
 * Hook que realiza o contiene la llamada a la api de https://www.themoviedb.org/settings/api por id
 */
import { getMovieByIdAction } from "@/app/core/actions/movie/get-movie-by-id.action";
import { getMovieCasByIdAction } from "@/app/core/actions/movie/get-movie-cast-by-id.action";
import { useQuery } from "@tanstack/react-query";

export const useMovie = (id: number) => {

    // Objeto de Tanstack para realizar la consulta a una movies por id
    const movieQuery = useQuery({
        queryKey: ['movie', id], // Qué se espera que responda queryFn
        queryFn: () => getMovieByIdAction(id),
        staleTime: 1000 * 60 * 60 * 24 // Mantiene la data en caché por un tiempo determinado (24 hs)
    });

    // Objeto de Tanstack para realizar la consulta de los credits de una movie
    const castQuery = useQuery({
        queryKey: ['movie-credits', id], // Qué se espera que responda queryFn
        queryFn: () => getMovieCasByIdAction(id), // Método que consulta al api por medio de Axios
        staleTime: 1000 * 60 * 60 * 24 // Mantiene la data en caché por un tiempo determinado (24 hs)
    });

    return {
        movieQuery,
        castQuery
    };
};