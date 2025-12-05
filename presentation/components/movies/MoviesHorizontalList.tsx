/**
 * MoviesHorizontalList:
 * Componente que renderiza los slides de los movies, luego de MainSlideShow en el home de la app.
 */
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from "react-native";
import MoviePoster from "./MoviePoster";

interface Props {
    title?: string;
    movies: Movie[];
    className?: string;
    loadNextPage?: () => void;
}

const MoviesHorizontalList = ({
    title,
    movies,
    className,
    loadNextPage,
}: Props) => {

    // Sólo llamar a onScroll sí hay algún proceso
    const isLoading = useRef(false);

    // useEffect que se dispara cuando las movies cambian e isLoading pasa a false
    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 200)
    }, [movies]);

    // Evento de onScroll
    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {

        if (isLoading.current) return;

        // Eventos de nativeEvent
        const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;

        // Determinar sí se está en el final del scroll
        const isEndReached = (contentOffset.x + layoutMeasurement.width + 600) >= contentSize.width;

        // Sí aún no se ha llegado al final del scroll, no hacer nada
        if (!isEndReached) return;

        // De lo contrario, cargar más movies en el scroll (en realidad son las mismas)
        isLoading.current = true;

        // Sí en las "Props" está loadNextPage, se ejecuta el método loadNextPage
        loadNextPage && loadNextPage();

    }

    return (
        <View className="mb-5">
            {title && <Text className={`text-3xl font-bold px-4 ${className}`}>{title}</Text>}
            <FlatList
                horizontal
                data={movies}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `${item.id}-${index}`} // Evitar id´s duplicados (No recomendado)
                renderItem={({ item }) => (
                    <MoviePoster id={item.id} poster={item.poster} smallPoster />
                )}
                onScroll={onScroll}
            />
        </View>
    );
};
export default MoviesHorizontalList;