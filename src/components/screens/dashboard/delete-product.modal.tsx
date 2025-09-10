import { TouchableOpacity, View } from "react-native";
import React, { useCallback, useEffect } from "react";
import ModalLayout from "src/components/shared/layout/modal-layout/modal.layout";
import useProductStore, { TProductType } from "@store/app-store/product.store";
import Container from "src/components/shared/layout/container/container";
import TextComponent from "src/components/shared/formatting/text/text.component";
import ButtonComponent from "src/components/shared/form/buttons/button.component";
import { showMessage } from "react-native-flash-message";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";

const INITIAL_SCALE_VALUE = 0.8,
  FINAL_SCALE_VALUE = 1;

const DeleteProductModal: React.FC<{
  onClose: () => void;
  productToDelete: TProductType | null;
}> = ({ productToDelete, onClose = () => {} }) => {
  const scale = useSharedValue(INITIAL_SCALE_VALUE);
  const removeProduct = useProductStore((state) => state.removeProduct);
  const handleRemoveProductClicked = useCallback(async () => {
    if (!productToDelete) {
      return;
    }
    try {
      await removeProduct(productToDelete?.id);
      showMessage({
        message: `${productToDelete?.name} deleted successfully!`,
        type: "success"
      });
      onClose();
    } catch (error) {
      showMessage({ message: (error as Error)?.message, type: "danger" });
    }
  }, [productToDelete?.id, onClose]);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));
  useEffect(() => {
    if (productToDelete) {
      scale.value = withTiming(FINAL_SCALE_VALUE);
      return;
    }
    scale.value = withTiming(INITIAL_SCALE_VALUE);
  }, [scale, productToDelete]);
  return (
    <ModalLayout
      onClose={onClose}
      visible={!!productToDelete}
      transparent
      animationType="fade"
    >
      <Container className="items-center justify-center bg-black/70">
        <TouchableOpacity onPress={onClose} className="absolute inset-0" />
        <View className="w-full p-5">
          <Animated.View
            className="w-full gap-10 p-10 bg-background rounded-2xl"
            style={[animatedStyle]}
          >
            <TextComponent className="text-lg font-bold text-center">
              Are you sure you want to delete {productToDelete?.name}
            </TextComponent>
            <View className="flex-row items-center justify-center gap-4">
              <ButtonComponent
                onPress={handleRemoveProductClicked}
                className="bg-red-500"
                textClassName="text-sm"
              >
                Yes, Proceed
              </ButtonComponent>
              <ButtonComponent
                className=""
                textClassName="text-sm"
                onPress={onClose}
              >
                No, Cancel
              </ButtonComponent>
            </View>
          </Animated.View>
        </View>
      </Container>
    </ModalLayout>
  );
};

export default DeleteProductModal;
