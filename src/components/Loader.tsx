import React from "react";
import { View, ActivityIndicator, Modal, StyleSheet } from "react-native";

type Props = {
  visible: boolean;
  size?: "small" | "large";
  color?: string;
};

const Loader: React.FC<Props> = ({ visible, size = "large", color = "#007AFF" }) => {
  return (
    <Modal transparent={true} animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size={size} color={color} />
        </View>
      </View>
    </Modal>
  );
};

export default Loader;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)", // semi-transparent background
    justifyContent: "center",
    alignItems: "center",
  },
  loaderContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
});
