import {
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  View
} from "react-native";
import React, { memo } from "react";
import { IS_IOS } from "@utils/variables";
import clsx from "clsx";
import { dismissKeyboard } from "@utils/functions";
import { cn } from "@utils/class-names";

const KeyboardViewLayout: React.FC<{
  children: React.ReactNode;
  className?: string;
  contentContainerClassName?: string;
}> = ({ children, className, contentContainerClassName }) => {
  return (
    <KeyboardAvoidingView
      behavior={IS_IOS ? "padding" : undefined}
      className={cn(clsx("", className))}
    >
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
        <View className={cn(clsx("", contentContainerClassName))}>
          {children}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default memo(KeyboardViewLayout);
