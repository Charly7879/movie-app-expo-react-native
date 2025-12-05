/**
 * getMovieCasByIdAction:
 * Acciones para llamar al endPoint del api /credits de una movie.
 * Retorna una colección de actores de la palícula.
 */
import { MovieDbCreditResponse } from "@/infrastructure/interfaces/movie-db-credit-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

export const getMovieCasByIdAction = async (id: number) => {
    try {
        const { data } = await movieApi.get<MovieDbCreditResponse>(`/${id}/credits`);

        return data.cast.map(MovieMapper.fromTheMovieDbCreditToMovieCast);
    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar movie cast.';
    }
};