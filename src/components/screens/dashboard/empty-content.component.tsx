import { View } from "react-native";
import React, { memo } from "react";
import useProductStore from "@store/app-store/product.store";
import { LinearGradient } from "expo-linear-gradient";
import TextComponent from "src/components/shared/formatting/text/text.component";
import ButtonComponent from "src/components/shared/form/buttons/button.component";
import { Plus } from "lucide-react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { TAuthenticatedNavigator } from "@navigation/authenticated-navigator";
import LottieView from "lottie-react-native";
import {
  ClickAnimation,
  ImageAnimation,
  UploadAnimation
} from "@assets/lotties";

const EmptyContentComponent = () => {
  const { navigate } = useNavigation<NavigationProp<TAuthenticatedNavigator>>();
  const products = useProductStore((state) => state.products);
  if (products.length > 0) {
    return null;
  }
  return (
    <View className="overflow-hidden rounded-3xl">
      <LinearGradient
        colors={["#2289CEFF", "#1A679BFF"]}
        locations={[0.3, 0.8]}
        className="absolute inset-0 flex-1"
      />
      <View className="relative gap-10 p-10">
        <TextComponent className="text-5xl font-medium text-white">
          Add products instantly
        </TextComponent>

        <View className="border-b border-white/20" />

        <View className="justify-end gap-6">
          <View className="flex flex-row items-center justify-between gap-6">
            <TextComponent className="font-medium text-white">
              Upload a product
            </TextComponent>
            <ButtonComponent
              onPress={() => navigate("add-product")}
              variant="white"
              className="px-2 py-2"
            >
              <Plus size={16} />
            </ButtonComponent>
          </View>
          <View className="flex-row gap-6">
            <View className="flex-[0.33] aspect-square bg-white rounded-md">
              <LottieView
                autoPlay
                source={ClickAnimation}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <View className="flex-[0.33] aspect-square bg-white rounded-md">
              <LottieView
                autoPlay
                source={ImageAnimation}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <View className="flex-[0.33] aspect-square bg-white rounded-md">
              <LottieView
                autoPlay
                source={UploadAnimation}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          </View>
          <View className="p-5 rounded-md bg-white/5">
            <TextComponent className="text-white opacity-60">
              Add product for users to see how available the product is locally
              and online with your price, name and image
            </TextComponent>
          </View>
        </View>
      </View>
    </View>
  );
};

export default memo(EmptyContentComponent);
