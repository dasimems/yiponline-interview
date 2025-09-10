import React, { memo, useEffect } from "react";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import { cn } from "@utils/class-names";
import clsx from "clsx";

const INITIAL_OPACITY_VALUE = 0,
  FINAL_OPACITY_VALUE = 1,
  DURATION = 1000;

const SkeletonLoader: React.FC<{ className?: string }> = ({ className }) => {
  const opacity = useSharedValue(INITIAL_OPACITY_VALUE);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value
  }));

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(FINAL_OPACITY_VALUE, { duration: DURATION }),
      -1,
      true
    );
    return () => {
      cancelAnimation(opacity);
    };
  }, [opacity]);
  return (
    <Animated.View
      className={cn(
        clsx("h-4 w-full bg-[#dcdddf] dark:bg-[#3f3f3f] rounded-md", className)
      )}
      style={[animatedStyle]}
    />
  );
};

export default memo(SkeletonLoader);
