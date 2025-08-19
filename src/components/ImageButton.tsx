import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
  Image,
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  ImageStyle,
} from "react-native";

type ImageButtonProps = {
  image: ImageSourcePropType;          // required image
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;        // wrapper style
  imageStyle?: StyleProp<ImageStyle>;  // image style
};

const ImageButton: React.FC<ImageButtonProps> = ({
  image,
  onPress,
  style,
  imageStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, style]}
    >
      <Image source={image} style={[styles.image, imageStyle]} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    resizeMode: "contain",
  },
});

export default ImageButton;
