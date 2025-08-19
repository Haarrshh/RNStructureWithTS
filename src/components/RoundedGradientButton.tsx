import React from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

type RoundedGradientButtonProps = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  borderColors?: string[];      // gradient colors for border
  backgroundColors?: string[];  // gradient colors for button background
  style?: StyleProp<ViewStyle>; // extra wrapper styles
  textStyle?: StyleProp<TextStyle>; // extra text styles
  textColor?: string;           // override text color
  borderRadius?: number;
  borderWidth?: number;
};

const RoundedGradientButton: React.FC<RoundedGradientButtonProps> = ({
  title,
  onPress,
  borderColors = ["#FFD700", "#FFA500"], // gold → orange
  backgroundColors = ["#6A11CB", "#2575FC"], // violet → blue
  style,
  textStyle,
  textColor,
  borderRadius = 30,
  borderWidth = 3,
}) => {
  return (
    <View style={[styles.wrapper, { borderRadius }, style]}>
      {/* Background button */}
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ borderRadius }}>
        <LinearGradient
          colors={backgroundColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, { borderRadius }]}
        >
          <Text style={[styles.text, textStyle, textColor ? { color: textColor } : {}]}>
            {title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Top-left border */}
      <LinearGradient
        colors={borderColors}
        style={[
          styles.borderLine,
          {
            top: 0,
            left: 0,
            height: borderWidth,
            width: "50%",
            borderTopLeftRadius: borderRadius,
          },
        ]}
      />

      {/* Bottom-right border */}
      <LinearGradient
        colors={borderColors}
        style={[
          styles.borderLine,
          {
            bottom: 0,
            right: 0,
            height: borderWidth,
            width: "50%",
            borderBottomRightRadius: borderRadius,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    overflow: "hidden",
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  borderLine: {
    position: "absolute",
  },
});

export default RoundedGradientButton;


// use 
        // <RoundedGradientButton
        //       title="Create Account"
        //       onPress={handleRegisterEvent}
        //       borderColors={['#F1EEF6', '#F1EEF6']} // gold-orange border
        //       backgroundColors={['#AFAFAF', '#D8D8D8', '#707070']} // violet-blue background
        //       style={{ borderRadius: 40, borderWidth: 4 }} // override border style
        //       textStyle={{ fontSize: 18, fontWeight: '600' }} // override text style
        //       textColor="#000000"
        //     />