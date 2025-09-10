import { TouchableOpacity } from "react-native";
import React, { memo } from "react";
import { ArrowLeft } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TextComponent from "src/components/shared/formatting/text/text.component";
import { useNavigation } from "@react-navigation/native";
import useAppStore from "@store/app-store/app.store";
import { iconColor } from "@utils/colors";

const HeaderComponent = () => {
  const { goBack } = useNavigation();
  const themeMode = useAppStore((state) => state.themeMode);
  return (
    <SafeAreaView className="flex flex-row items-center gap-4 px-horizontal">
      <TouchableOpacity onPress={goBack} className="">
        <ArrowLeft color={iconColor[themeMode || "light"]} />
      </TouchableOpacity>
      <TextComponent className="text-lg font-bold">Add Product</TextComponent>
    </SafeAreaView>
  );
};

export default memo(HeaderComponent);
