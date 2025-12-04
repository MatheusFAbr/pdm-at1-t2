import { useState } from "react";
import {
  Animated,
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Variant = "primary" | "secondary" | "info";

type Props = PressableProps & {
  title: string;
  variant?: Variant;
};

export default function Button({ title, variant = "primary", ...rest }: Props) {
  const [pressAnim] = useState(new Animated.Value(0));

  const handlePressIn = () => {
    Animated.timing(pressAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(pressAnim, {
      toValue: 0,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const translateY = pressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 3],
  });

  const shadowOpacity = pressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.1],
  });

  // Cores neutras
  const buttonShadowVariantStyle =
    variant === "secondary"
      ? styles.secondaryButtonShadow
      : variant === "info"
      ? styles.infoButtonShadow
      : styles.primaryButtonShadow;

  const buttonVariantStyle =
    variant === "secondary"
      ? styles.secondaryButton
      : variant === "info"
      ? styles.infoButton
      : styles.primaryButton;

  const buttonTextVariantStyle =
    variant === "secondary"
      ? styles.secondaryButtonText
      : variant === "info"
      ? styles.infoButtonText
      : styles.primaryButtonText;

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} {...rest}>
      <View style={styles.buttonWrapper}>
        <Animated.View
          style={[
            styles.buttonShadow,
            buttonShadowVariantStyle,
            { opacity: shadowOpacity },
          ]}
        />
        <Animated.View
          style={[
            styles.button,
            buttonVariantStyle,
            { transform: [{ translateY }] },
          ]}
        >
          <Text style={[styles.buttonText, buttonTextVariantStyle]}>{title}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonWrapper: {
    position: "relative",
    width: "100%",
    height: 54,
  },

  buttonShadow: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#000",
  },

  primaryButtonShadow: {
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  secondaryButtonShadow: {
    backgroundColor: "rgba(0,0,0,0.10)",
  },
  infoButtonShadow: {
    backgroundColor: "rgba(65,120,225,0.30)",
  },

  button: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  primaryButton: {
    backgroundColor: "#1A1A1A",
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D2D2D2",
  },
  infoButton: {
    backgroundColor: "#4A90E2",
  },

  buttonText: {
    fontSize: 17,
    fontWeight: "700",
  },

  primaryButtonText: {
    color: "#FFFFFF",
  },
  secondaryButtonText: {
    color: "#4A4A4A",
  },
  infoButtonText: {
    color: "#FFFFFF",
  },
});
