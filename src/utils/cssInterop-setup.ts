import { cssInterop } from "nativewind";
import { Image as ExpoImage } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";

cssInterop(ExpoImage, {
  className: {
    target: "style"
  }
});
cssInterop(LinearGradient, {
  className: {
    target: "style"
  }
});
cssInterop(LottieView, {
  className: {
    target: "style"
  }
});
