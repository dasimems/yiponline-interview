import { useCallback } from "react";
import useAppStore from "../stores/app-store/app.store";
import { colorScheme } from "nativewind";
import { Appearance, ColorSchemeName } from "react-native";

const useApp = () => {
  const setThemeMode = useAppStore((state) => state.setThemeMode);
  const systemAppearance = Appearance.getColorScheme();
  const { set } = colorScheme;
  const setTheme = useCallback((themeMode: ColorSchemeName) => {
    if (!themeMode) {
      themeMode = "light";
    }
    setThemeMode(themeMode);
    set(themeMode);
  }, []);

  const loadApp = useCallback(() => {
    setTheme(systemAppearance);
  }, [systemAppearance]);
  return { setTheme, loadApp };
};

export default useApp;
