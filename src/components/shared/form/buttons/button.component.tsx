import React, { forwardRef, useMemo } from "react";
import { TouchableOpacity, TouchableOpacityProps, View } from "react-native";
import { cva } from "class-variance-authority";
import { cn } from "@utils/class-names";
import TextComponent from "../../formatting/text/text.component";

const buttonVariants = cva(["rounded-md items-center justify-center"], {
  variants: {
    intent: {
      primary: ["bg-primary"],
      white: ["bg-white"],
      black: ["bg-black"],
      transparent: ["bg-transparent"],
      secondary: ["bg-secondary"]
    },
    size: {
      small: ["py-2", "px-4"],
      medium: ["px-7", "py-3"],
      large: ["px-10", "py-5"]
    },
    isDisabled: {
      false: null,
      true: ["bg-primary-100 dark:bg-primary-900"]
    }
  },
  compoundVariants: [
    {
      intent: "transparent",
      isDisabled: true,
      className: "bg-transparent"
    },
    {
      intent: "transparent",
      size: ["small", "medium", "large"],
      className: "py-0 px-0"
    }
  ],
  defaultVariants: {
    intent: "primary",
    size: "medium",
    isDisabled: false
  }
});

const textVariant = cva("text-center font-proximanova-medium", {
  variants: {
    intent: {
      primary: "text-white",
      white: "text-black",
      black: "text-white",
      transparent: "font-proximanova",
      secondary: "text-white"
    },
    size: {
      small: "text-xs",
      medium: "text-base",
      large: "text-lg"
    },
    isDisabled: {
      true: "text-white/60",
      false: null
    }
  },

  defaultVariants: {
    intent: "primary",
    size: "medium"
  }
});

type TButtonProps = {
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  textClassName?: string;
  variant?: "primary" | "white" | "black" | "transparent" | "secondary";
  size?: "small" | "medium" | "large";
} & TouchableOpacityProps;

const Button = forwardRef<
  React.ComponentRef<typeof TouchableOpacity>,
  TButtonProps
>(
  (
    {
      loading,
      disabled,
      className = "",
      children,
      variant,
      size,
      textClassName,
      onPress = () => {},
      ...props
    },
    ref
  ) => {
    const shouldFade = useMemo(
      () => !!loading || !!disabled,
      [loading, disabled]
    );

    return (
      <TouchableOpacity
        activeOpacity={shouldFade ? 1 : 0.2}
        className={cn(
          buttonVariants({ isDisabled: shouldFade, intent: variant, size }),
          className
        )}
        onPress={(e) => {
          if (shouldFade) {
            return;
          }
          onPress(e);
        }}
        {...props}
        ref={ref}
      >
        {typeof children === "string" && (
          <TextComponent
            className={cn(
              textVariant({ intent: variant, size, isDisabled: shouldFade }),
              textClassName
            )}
          >
            {children}
          </TextComponent>
        )}
        {typeof children !== "string" && children}
      </TouchableOpacity>
    );
  }
);

Button.displayName = "Button";

export default React.memo(Button);
