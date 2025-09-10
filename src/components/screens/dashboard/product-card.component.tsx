import { TouchableOpacity, View } from "react-native";
import React, { memo, useCallback } from "react";
import CustomImageComponent from "src/components/shared/images/custom-image/custom-image.component";
import useProductStore, { TProductType } from "@store/app-store/product.store";
import TextComponent from "src/components/shared/formatting/text/text.component";
import { formatRelative } from "date-fns";
import { makeFirstLetterUppercase } from "@utils/functions";
import { Trash2 } from "lucide-react-native";
import { showMessage } from "react-native-flash-message";
import SkeletonLoader from "src/components/shared/status/skeleton-loader/skeleton-loader";

export const ProductCardLoader = memo(() => {
  return (
    <View className="flex-row items-center gap-6 mb-6">
      <SkeletonLoader className="w-40 max-w-[35%] aspect-square" />

      <View className="flex-1 gap-4">
        <SkeletonLoader />
        <SkeletonLoader className="w-[50%]" />
        <SkeletonLoader className="w-[30%]" />
        <SkeletonLoader />
      </View>
    </View>
  );
});

const formatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2 // always show kobo
});

const ProductCardComponent: React.FC<
  TProductType & { onProductDelete: () => void }
> = ({ image, name, onProductDelete, createdAt = new Date(), price }) => {
  return (
    <View className="flex-row items-start gap-4 mb-5">
      <CustomImageComponent
        className="rounded-2xl w-40 max-w-[35%] aspect-square h-auto"
        source={image}
      />
      <View className="flex flex-row items-start flex-1 gap-4">
        <View className="flex-1 gap-2">
          <TextComponent className="text-xl font-bold">{name}</TextComponent>
          <TextComponent className="opacity-60">
            {formatter.format(price)}
          </TextComponent>
          <TextComponent className="opacity-60">
            {makeFirstLetterUppercase(formatRelative(createdAt, new Date()))}
          </TextComponent>
        </View>
        <TouchableOpacity onPress={onProductDelete}>
          <Trash2 color={"#ff0000"} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(ProductCardComponent);
