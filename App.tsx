import "./src/utils/cssInterop-setup";
import "./src/styles/global.css";
import "react-native-get-random-values";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import NavigationWrapper from "./src/navigation/navigation-wrapper";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect } from "react";
import useApp from "./src/hooks/use-app.hook";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";
import { themes } from "./src/utils/themes";
import { useColorScheme } from "nativewind";
import FlashMessage from "react-native-flash-message";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const { colorScheme } = useColorScheme();
  const { loadApp } = useApp();
  const completeAppLoad = useCallback(async () => {
    console.log("ran");
    loadApp();
    await SplashScreen.hideAsync();
    console.log("completed");
  }, []);
  useEffect(() => {
    completeAppLoad();
  }, []);
  return (
    <>
      <StatusBar style="auto" />
      <GestureHandlerRootView className="flex-1">
        <View className="flex-1" style={themes[colorScheme || "light"]}>
          <SafeAreaProvider>
            <View className="flex-1 bg-background">
              <NavigationWrapper />
            </View>
            <FlashMessage position="top" autoHide />
          </SafeAreaProvider>
        </View>
      </GestureHandlerRootView>
    </>
  );
}
