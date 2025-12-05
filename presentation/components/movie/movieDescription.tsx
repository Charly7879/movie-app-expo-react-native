/**
 * MovieDescription:
 * Componente de la descripción de una película (movie)
 */
import { MovieDetail } from "@/infrastructure/interfaces/movie.interface";
import { Text, View } from "react-native";
import { Formatter } from './../../../helpers/Formatter';

interface Props {
    movie: MovieDetail;
}

const MovieDescription = ({ movie }: Props) => {
    return (
        <View className="mx-5 mb-3">
            <View className="flex flex-row">
                <Text>{movie.rating}</Text>
                <Text> - {movie.genres.join(', ')}</Text>
            </View>
            <Text className="font-bold mt-5 uppercase">Historia</Text>
            <Text className="font-normal mt-2">{movie.description}</Text>
            <View className="mt-5">
                <Text className="font-bold uppercase">Presupuesto</Text>
                <Text className="mt-2 text-2xl">{Formatter.currency(movie.budget)}</Text>
            </View>
        </View>
    );
};
export default MovieDescription;