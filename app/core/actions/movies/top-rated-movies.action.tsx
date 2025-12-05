/**
 * topRateMovies
 * Acciones para llamar al endPoint del api /top_rate.
 */
import { MoviesDBResponse } from "@/infrastructure/interfaces/movies-db-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

// Props de paginación para el slide
interface Options {
    page?: number;
    limit?: number;
}

export const topRatedMoviesAction = async ({
    page = 1,
    limit = 10,
}: Options) => {
    try {
        const { data } = await movieApi.get<MoviesDBResponse>('/top_rated', {
            params: {
                page: page,
                limit: limit,
            }
        });
        const movies = data.results.map(MovieMapper.fromTheMovieDbToMove);

        return movies;
    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar top rate movies.';
    }
};