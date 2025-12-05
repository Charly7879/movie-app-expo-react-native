/**
 * upcommingMoviesAction
 * Acciones para llamar al endPoint del api /upcoming.
 */
import { MoviesDBResponse } from "@/infrastructure/interfaces/movies-db-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

export const upcomingMoviesAction = async () => {
    try {
        const { data } = await movieApi.get<MoviesDBResponse>('/upcoming');
        const movies = data.results.map(MovieMapper.fromTheMovieDbToMove);

        return movies;
    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar upcoming movies.';
    }
};