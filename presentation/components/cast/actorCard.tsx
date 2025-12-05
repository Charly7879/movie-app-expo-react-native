import { MovieCast } from '@/infrastructure/interfaces/movie.interface';
import { Image, Text, View } from "react-native";

interface Props {
    actor: MovieCast;
}

const ActorCard = ({ actor }: Props) => {
    return (
        <View className="mx-8 w-[60px]">
            <Image
                source={{ uri: actor.avatar }}
                className="w-[100px] h-[150] rounded-2xl shadow"
                resizeMode="cover"
            />
            <View>
                <Text
                    numberOfLines={2}
                    adjustsFontSizeToFit
                    className="font-bold text-lg"
                >
                    {actor.name}
                </Text>
                <Text className="text-gray-600 text-xs">{actor.character}</Text>
            </View>
        </View>
    )
};
export default ActorCard;