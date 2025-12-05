/**
 * PopularMovies:
 * Acciones para llamar al endPoint del api /popular.
 * Muestra las películas más populares.
 */
import { MoviesDBResponse } from "@/infrastructure/interfaces/movies-db-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

export const popularMoviesAction = async () => {
    try {
        const { data } = await movieApi.get<MoviesDBResponse>('/popular');
        const movies = data.results.map(MovieMapper.fromTheMovieDbToMove);

        return movies;
    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar popular movies.';
    }
};