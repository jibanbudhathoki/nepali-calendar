import { useMemo, type ReactNode } from "react";
import { PanResponder, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useReducedMotion,
} from "react-native-reanimated";
import {
  SwipeContext,
  type SwipeProps,
} from "./components/Calendar/SwipeContext";

function SwipeFrame({
  previous,
  next,
  canNext,
  canPrevious,
  children,
}: SwipeProps) {
  const x = useSharedValue(0);
  const reduce = useReducedMotion();
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 12 && Math.abs(g.dx) > 1.6 * Math.abs(g.dy),
        onPanResponderMove: (_, g) => {
          if (!reduce) x.value = Math.max(-90, Math.min(90, g.dx));
        },
        onPanResponderTerminate: () => {
          x.value = withTiming(0);
        },
        onPanResponderRelease: (_, g) => {
          const forward = g.dx < 0;
          if (Math.abs(g.dx) >= 48 && (forward ? canNext : canPrevious)) {
            if (!reduce) x.value = forward ? 90 : -90;
            (forward ? next : previous)();
          }
          x.value = withTiming(0, { duration: 190 });
        },
      }),
    [x, reduce, previous, next, canNext, canPrevious],
  );
  return (
    <View style={{ overflow: "hidden" }} {...pan.panHandlers}>
      <Animated.View style={style}>{children}</Animated.View>
    </View>
  );
}
/** Wrap one or more calendars to add horizontal month or week navigation. */
export function SwipeProvider({ children }: { children: ReactNode }) {
  return (
    <SwipeContext.Provider value={SwipeFrame}>{children}</SwipeContext.Provider>
  );
}
