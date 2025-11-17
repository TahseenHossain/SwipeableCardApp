import React, { useEffect, useState, useRef } from "react";
import { Text, View, StyleSheet, Animated, Button } from "react-native";
import { SwipeableCard } from "../components/SwipeableCard";

export const HomeScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const dismissAnim = useRef(new Animated.Value(1)).current;

  const [isCardVisible, setIsCardVisible] = useState(true);
  const [key, setKey] = useState(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(dismissAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.decay(fadeAnim, {
        velocity: 0.5,
        deceleration: 0.997,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsCardVisible(false);
    });
  };

  const handleReset = () => {
    fadeAnim.setValue(1);
    scaleAnim.setValue(1);
    dismissAnim.setValue(1);
    setKey((prevKey) => prevKey + 1);
    setIsCardVisible(true);
  };

  const entryAnimatedStyle = {
    opacity: fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
    transform: [
      {
        scale: scaleAnim.interpolate({
          inputRange: [0.5, 1],
          outputRange: [0.5, 1],
        }),
      },
      {
        scale: dismissAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Swipeable Card Demo</Text>

      <View style={styles.cardContainer}>
        {isCardVisible && (
          <Animated.View style={entryAnimatedStyle}>
            <SwipeableCard
              key={key}
              onDismiss={handleDismiss}
              onReset={handleReset}
            />
          </Animated.View>
        )}

        {!isCardVisible && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Card Dismissed!</Text>
          </View>
        )}
      </View>

      <View style={styles.controls}>
        <Button title='Reset Card' onPress={handleReset} color='#007AFF' />
      </View>

      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Animation Systems Used:</Text>
        <Text style={styles.legendItem}>
          • Reanimated v2: Gestures, spring physics, shared values
        </Text>
        <Text style={styles.legendItem}>
          • Classic Animated: Entry animations, fade/scale effects
        </Text>
        <Text style={styles.legendItem}>
          • Interpolations: Rotation, opacity, scale
        </Text>
        <Text style={styles.legendItem}>
          • Custom gestures: Tap bounce, long press
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#333",
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    width: 300,
    height: 400,
    backgroundColor: "#e0e0e0",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 18,
    color: "#666",
  },
  controls: {
    padding: 20,
  },
  legend: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  legendItem: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
});
