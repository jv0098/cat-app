import { style } from "./style";
import { TouchableOpacity, Text } from "react-native";

type ButtonProps = {
    onPress: () => void;
    title: string;
}

export function Button({onPress, title}:ButtonProps) {
    return(
        <TouchableOpacity style={style.button} onPress={onPress}>
            <Text style={style.title}>Ver Gato</Text>
        </TouchableOpacity>
    )
}