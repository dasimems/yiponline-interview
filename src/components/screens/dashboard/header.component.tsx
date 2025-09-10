import { ColorSchemeName, TouchableOpacity, View } from "react-native";
import React, { memo, useCallback } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomImageComponent from "../../shared/images/custom-image/custom-image.component";
import { LogoImage } from "@assets/images";
import { Moon, PlusIcon, SunIcon } from "lucide-react-native";
import useAppStore from "@store/app-store/app.store";
import useApp from "@hook/use-app.hook";
import { iconColor } from "@utils/colors";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { TAuthenticatedNavigator } from "@navigation/authenticated-navigator";
import useProductStore from "@store/app-store/product.store";

const ICON_SIZE = 20;

const HeaderComponent = () => {
  const { navigate } = useNavigation<NavigationProp<TAuthenticatedNavigator>>();
  const themeMode = useAppStore((state) => state.themeMode);
  const { setTheme } = useApp();
  const handleThemeModeClick = useCallback(() => {
    let newThemeMode: ColorSchemeName = "light";

    if (themeMode === "light") {
      newThemeMode = "dark";
    }
    setTheme(newThemeMode);
  }, [themeMode]);
  return (
    <SafeAreaView className="flex flex-row items-center justify-between gap-6 px-horizontal">
      <CustomImageComponent
        className="size-6"
        source={LogoImage}
        contentFit="contain"
      />
      <View className="flex flex-row items-center gap-6">
        <TouchableOpacity onPress={handleThemeModeClick}>
          {themeMode === "dark" && (
            <SunIcon size={ICON_SIZE} color={iconColor[themeMode || "light"]} />
          )}
          {themeMode !== "dark" && (
            <Moon size={ICON_SIZE} color={iconColor[themeMode || "light"]} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigate("add-product")}
          className="items-center justify-center rounded-full bg-primary size-7"
        >
          <PlusIcon size={ICON_SIZE - 6} color={"#ffffff"} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default memo(HeaderComponent);
