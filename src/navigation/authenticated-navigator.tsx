import React, { memo, useMemo } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DashboardScreen from "../screens/dashboard/dashboard.screen";
import AddProductScreen from "@screens/add-product/add-product.screen";
import useAppStore from "@store/app-store/app.store";

export type TAuthenticatedNavigator = {
  dashboard: undefined;
  "add-product": undefined;
};

const Stack = createNativeStackNavigator<TAuthenticatedNavigator>();

const AuthenticatedNavigator = () => {
  const themeMode = useAppStore((state) => state.themeMode);
  const isDarkMode = useMemo(() => themeMode === "dark", [themeMode]);
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        animationTypeForReplace: "pop",
        animationMatchesGesture: true,
        freezeOnBlur: true,
        contentStyle: {
          backgroundColor: isDarkMode ? "#0F0C15" : "#ffffff"
        }
      }}
    >
      <Stack.Screen name="dashboard" component={DashboardScreen} />
      <Stack.Screen name="add-product" component={AddProductScreen} />
    </Stack.Navigator>
  );
};

export default memo(AuthenticatedNavigator);
