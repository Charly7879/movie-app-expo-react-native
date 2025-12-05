/**
 * MovieScreen:
 * Componente encargado de mostrar el detalle de una palícula (Movie)
 */
import MovieCastContainer from "@/presentation/components/cast/movieCastContainer";
import MovieDescription from "@/presentation/components/movie/movieDescription";
import MovieHeader from "@/presentation/components/movie/movieHeader";
import { useMovie } from "@/presentation/hooks/useMovie";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

const MovieScreen = () => {

    // id de la película
    const { id } = useLocalSearchParams();

    // Consulta al movie by id por medio de useMovie(id)
    const { movieQuery, castQuery } = useMovie(+id);

    // Preload
    if (movieQuery.isLoading || !movieQuery.data) {
        return (
            <View className="justify-center items-center flex-1">
                <Text className="mb-4">Cargando...</Text>
                <ActivityIndicator size={30} />
            </View>
        );
    }

    // Datos para el componente Header
    const {
        title,
        poster,
        originalTitle,
    } = movieQuery.data;


    return (
        <ScrollView className="flex-1 h-[500]">
            <MovieHeader
                poster={poster}
                originalTitle={originalTitle}
                title={title}
            />
            <MovieDescription movie={movieQuery.data} />
            <MovieCastContainer cast={castQuery.data ?? []} />
        </ScrollView>
    )
};
export default MovieScreen;