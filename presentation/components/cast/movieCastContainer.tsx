import { MovieCast } from "@/infrastructure/interfaces/movie.interface";
import { Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import ActorCard from "./actorCard";

interface Props {
    cast: MovieCast[];
}

const MovieCastContainer = ({ cast }: Props) => {
    return (
        <View className="mt-5 mb-30">
            <Text className="font-bold text-2xl px-5 mb-5 uppercase">Actores</Text>
            <FlatList
                data={cast}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => <ActorCard actor={item} />}
            />
        </View>
    );
};
export default MovieCastContainer;