/**
 * movie.interface:
 * Interfaz que representa los datos de un movie.
 */
export interface Movie {
    id: number;
    title: string;
    description: string;
    releaseDate: Date;
    rating: number;
    poster: string;
    backdrop: string;
}

/**
 * Detalle de una película (Movie)
 */
export interface MovieDetail extends Movie {
    genres: string[];
    duration: number;
    budget: number;
    originalTitle: string;
    productionCompanies: string[];
}

/**
 * Casting
 */
export interface MovieCast {
    id: number;
    avatar: string;
    character: string;
    name: string;
}