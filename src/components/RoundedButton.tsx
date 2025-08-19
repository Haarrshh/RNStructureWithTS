// RoundedButton.tsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  GestureResponderEvent,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface RoundedButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  paddingVertical?: number;
  paddingHorizontal?: number;
  borderRadius?: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const RoundedButton: React.FC<RoundedButtonProps> = ({
  title,
  onPress,
  backgroundColor = '#FFD700',
  textColor = '#000', 
  fontSize = 16,
  paddingVertical = 12,
  paddingHorizontal = 24,
  borderRadius = 25,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor,
          paddingVertical,
          paddingHorizontal,
          borderRadius,
        },
        style,
      ]}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.text,
          { color: textColor, fontSize },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
});

export default RoundedButton;
