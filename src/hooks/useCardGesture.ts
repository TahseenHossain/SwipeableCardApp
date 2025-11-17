import {
  useSharedValue,
  withSpring,
  withTiming,
  withDecay,
} from "react-native-reanimated";
import { Gesture } from "react-native-gesture-handler";

interface UseCardGestureProps {
  onDismiss: () => void;
  onReset: () => void;
}

export const useCardGesture = ({ onDismiss, onReset }: UseCardGestureProps) => {
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);
  const tapScale = useSharedValue(1);
  const isLongPressed = useSharedValue(false);

  const SWIPE_THRESHOLD = 150;

  const panGesture = Gesture.Pan()
    .onStart(() => {
      tapScale.value = withSpring(1);
    })
    .onUpdate((event) => {
      translateX.value = event.translationX;
      rotate.value = (event.translationX / SWIPE_THRESHOLD) * 15;
      scale.value = 1 - Math.abs(event.translationX) / 1000;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 1 : -1;
        translateX.value = withDecay({
          velocity: event.velocityX,
          clamp: [direction * 500, direction * 500],
        });

        rotate.value = withTiming(direction * 30);
        scale.value = withTiming(0.8);

        setTimeout(() => {
          onDismiss();
        }, 100);
      } else {
        translateX.value = withSpring(0, {
          damping: 15,
          stiffness: 150,
        });
        rotate.value = withSpring(0);
        scale.value = withSpring(1);
      }
    });

  const tapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .onStart(() => {
      tapScale.value = withSpring(0.95, {
        damping: 15,
        stiffness: 400,
      });
    })
    .onEnd(() => {
      tapScale.value = withSpring(1, {
        damping: 15,
        stiffness: 400,
      });
    });

  const longPressGesture = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      isLongPressed.value = true;
      scale.value = withSpring(0.9);
    })
    .onEnd(() => {
      isLongPressed.value = false;
      scale.value = withSpring(1);
    });

  const reset = () => {
    translateX.value = withSpring(0);
    rotate.value = withSpring(0);
    scale.value = withSpring(1);
    tapScale.value = withSpring(1);
    isLongPressed.value = false;
    onReset();
  };

  const composedGesture = Gesture.Race(
    panGesture,
    Gesture.Simultaneous(tapGesture, longPressGesture)
  );

  return {
    translateX,
    rotate,
    scale,
    tapScale,
    isLongPressed,
    gesture: composedGesture,
    reset,
  };
};
