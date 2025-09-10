import { View, ViewProps } from "react-native";
import React, { forwardRef, memo } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { cn } from "../../../../utils/class-names";

type TContainerProps = {
  isSafeAreaView?: boolean;
} & ViewProps;

const Container = forwardRef<React.ComponentRef<typeof View>, TContainerProps>(
  ({ isSafeAreaView, className, children, ...props }, ref) => {
    return (
      <>
        {!isSafeAreaView && (
          <View ref={ref} className={cn("flex-1", className)} {...props}>
            {children}
          </View>
        )}
        {isSafeAreaView && (
          <SafeAreaView
            edges={["top", "left", "right"]}
            ref={ref}
            className={cn("flex-1", className)}
            {...props}
          >
            {children}
          </SafeAreaView>
        )}
      </>
    );
  }
);

Container.displayName = "Container";

export default memo(Container);
