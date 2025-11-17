import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  interpolate,
} from "react-native-reanimated";
import { useCardGesture } from "../hooks/useCardGesture";

interface SwipeableCardProps {
  onDismiss: () => void;
  onReset: () => void;
}

export const SwipeableCard: React.FC<SwipeableCardProps> = ({
  onDismiss,
  onReset,
}) => {
  const { translateX, rotate, scale, tapScale, gesture } = useCardGesture({
    onDismiss,
    onReset,
  });

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      Math.abs(translateX.value),
      [0, 150, 300],
      [1, 0.5, 0]
    );

    const combinedScale = scale.value * tapScale.value;

    return {
      transform: [
        { translateX: translateX.value },
        { rotate: `${rotate.value}deg` },
        { scale: combinedScale },
      ],
      opacity,
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <View style={styles.content}>
          <Text style={styles.title}>Swipe Me!</Text>
          <Text style={styles.subtitle}>
            Drag left or right, tap to bounce, or long press
          </Text>
          <View style={styles.instructions}>
            <Text style={styles.instructionText}>Swipe left to dismiss</Text>
            <Text style={styles.instructionText}>Swipe right to dismiss</Text>
            <Text style={styles.instructionText}>Tap for bounce effect</Text>
            <Text style={styles.instructionText}>Long press to shrink</Text>
          </View>
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 300,
    height: 400,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  instructions: {
    alignItems: "flex-start",
  },
  instructionText: {
    fontSize: 14,
    color: "#888",
    marginBottom: 8,
  },
});
