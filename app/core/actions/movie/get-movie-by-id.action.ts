import { MovieDbResponse } from "@/infrastructure/interfaces/movie-db-response";
import { MovieDetail } from "@/infrastructure/interfaces/movie.interface";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { movieApi } from "../../api/movie-api";

/**
 * getMovieByIdAction
 * Método encargado de conectar con el api para obtener los datos de una película (movie)
 * @param id
 */
export const getMovieByIdAction = async (id: number | string): Promise<MovieDetail> => {
    try {

        // Consulta al api de https://developer.themoviedb.org/reference/movie-credits
        const { data } = await movieApi.get<MovieDbResponse>(`/${id}`);

        // objeto movie
        return MovieMapper.fromTheMovieDbToMovieDetail(data);
    } catch (error) {
        console.log(error);
        throw 'No se pudo cargar movie by id.';
    }
};