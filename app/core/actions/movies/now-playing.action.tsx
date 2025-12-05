/**
 * now-playing
 * Acciones para llamar al api.
 */
import { MoviesDBResponse } from "@/infrastructure/interfaces/movies-db-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

export const nowPlayingAction = async () => {
    try {
        const { data } = await movieApi.get<MoviesDBResponse>('/now_playing');

        //console.log(data);
        const movies = data.results.map(MovieMapper.fromTheMovieDbToMove);

        //console.log(movies)

        return movies;

    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar playing movies.';
    }
};