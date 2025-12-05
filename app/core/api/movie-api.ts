/**
 * movie-api
 * Peticiones http hacia https://www.themoviedb.org/ con axios para la app.
 */
import axios from 'axios';

export const movieApi = axios.create({
    baseURL: process.env.EXPO_PUBLIC_MOVIE_DB_URL,
    params: {
        language: 'es-MX',
        api_key: process.env.EXPO_PUBLIC_MOVIE_DB_KEY,
    },
});