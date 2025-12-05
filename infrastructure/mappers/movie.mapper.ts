/**
 * movie.mapper:
 * Clase encargada de convertir la respuesta Result a Movie.
 */
import { Cast } from "../interfaces/movie-db-credit-response";
import { MovieDbResponse } from "../interfaces/movie-db-response";
import { Movie, MovieCast, MovieDetail } from "../interfaces/movie.interface";
import { Result } from "../interfaces/movies-db-response";

export class MovieMapper {

    // Convierte un response del api a la interfaz Movie
    static fromTheMovieDbToMove = (movie: Result): Movie => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            rating: movie.vote_average,
            poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        }
    }

    // Convierte un response de un movie by id a MovieDetail
    static fromTheMovieDbToMovieDetail = (movie: MovieDbResponse): MovieDetail => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            rating: movie.vote_average,
            poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
            genres: movie.genres.map(g => g.name),
            duration: movie.vote_count,
            budget: movie.budget,
            originalTitle: movie.original_title,
            productionCompanies: movie.production_companies.map(c => c.name),
        }
    }

    // Convierte un response de credits.cast a MovieActor
    static fromTheMovieDbCreditToMovieCast = (actor: Cast): MovieCast => {
        return {
            id: actor.id,
            avatar: actor.profile_path ? `https://image.tmdb.org/t/p/w500${actor.profile_path}` : 'https://i.stack.imgur.com/l60Hf.png',
            character: actor.character ?? 'Unknown',
            name: actor.name,
        }
    }
}

