import { StyleSheet } from "react-native";
import { Image, type ImageSource } from "react-native";

type Props = {
    imgSource: ImageSource;
}

export default function ImageViewer({ imgSource }: Props) {
    return (
        <Image source={imgSource} style={styles.image} />
    )
}

const styles = StyleSheet.create({
    image: {
        width: 375,
        height: 350, 
        borderRadius: 18,
    }
})