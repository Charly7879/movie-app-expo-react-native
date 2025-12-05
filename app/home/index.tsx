/**
 * index:
 * Páginas principal de Movies App.
 */
import MainSlideShow from "@/presentation/components/movies/MainSlideShow";
import MoviesHorizontalList from "@/presentation/components/movies/MoviesHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Index = () => {

    // SafeArea de useSafeAreaInsests de react-native, para calcular los espacios de pantalla seguros.
    const safeArea = useSafeAreaInsets();

    // UseMovies contiene todas las consutlas al api de https://www.themoviedb.org/settings/api
    const {
        nowPlayingQuery,
        popularMoviesQuery,
        topRatedMoviesQuery,
        upcomingMoviesQuery,
    } = useMovies();

    // Preload
    if (nowPlayingQuery.isLoading) {
        return (
            <View className="justify-center items-center flex-1">
                <ActivityIndicator size={30} />
            </View>
        );
    }

    return (
        <ScrollView>
            <View className="mt-2 pb-10" style={{ paddingTop: safeArea.top }}>
                <Text className="text-3xl font-bold px-4 mb-2">Movies App</Text>

                {/* Carousel de movies en cartelera */}
                <MainSlideShow movies={nowPlayingQuery.data ?? []} />

                {/* Carousel de movies populares */}
                <MoviesHorizontalList
                    className="mb-2"
                    title="Populares"
                    movies={popularMoviesQuery.data ?? []}
                />

                {/* Carousel de movies mejores calificadas */}
                <MoviesHorizontalList
                    className="mb-2"
                    title="Mejores calificadas"
                    movies={topRatedMoviesQuery.data?.pages.flat() ?? []}
                    loadNextPage={topRatedMoviesQuery.fetchNextPage} // Cargar siguiente página para topRatedMoviesQuery que utiliza useInfinityQuery de Tanstack
                />

                {/* Carousel de movies proximamente */}
                <MoviesHorizontalList
                    title="Próximamente"
                    movies={upcomingMoviesQuery.data ?? []}
                />
            </View>
        </ScrollView>
    );
};
export default Index;