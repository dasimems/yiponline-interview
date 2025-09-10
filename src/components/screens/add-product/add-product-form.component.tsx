import { ScrollView } from "react-native";
import React, { memo, useCallback } from "react";
import KeyboardViewLayout from "src/components/shared/layout/keyboard-view/keyboard-view.layout";
import ImageUploadComponent from "src/components/shared/form/image-upload/image-upload.component";
import { Controller, useForm } from "react-hook-form";
import ButtonComponent from "src/components/shared/form/buttons/button.component";
import InputFieldComponent from "src/components/shared/form/input-field/input-field.component";
import TextComponent from "src/components/shared/formatting/text/text.component";
import Joi from "joi";
import useProductStore from "@store/app-store/product.store";
import { joiResolver } from "@hookform/resolvers/joi";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";

type TProductBodyType = {
  name: string;
  image: string;
  price: number;
};

const schema = Joi.object({
  name: Joi.string().required().min(3).messages({
    "any.required": "Please provide your product name",
    "string.empty": "Please provide your product name",
    "string.min": "Please provide a valid product name"
  }),
  price: Joi.number().required().min(10).messages({
    "any.required": "Please provide your product price",
    "number.base": "Price must be a number",
    "number.min": "Please input price greater than ₦10"
  }),
  image: Joi.string().required().messages({
    "any.required": "Please provide your product image",
    "string.empty": "Please provide your product image"
  })
});
const defaultValues: TProductBodyType = {
  name: "",
  image: "",
  price: 0
};
const AddProductComponent = () => {
  const { goBack } = useNavigation();
  const addProductToStore = useProductStore((state) => state.setProducts);
  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting }
  } = useForm({
    defaultValues,
    mode: "onChange",
    resolver: joiResolver(schema)
  });
  const addProduct = useCallback(async (product: TProductBodyType) => {
    try {
      await addProductToStore(product);
      showMessage({ message: "Product added", type: "success" });
      goBack();
    } catch (error) {
      showMessage({ message: (error as Error)?.message, type: "danger" });
    }
  }, []);
  return (
    <KeyboardViewLayout className="flex-1" contentContainerClassName="flex-1">
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-horizontal gap-10"
      >
        <Controller
          control={control}
          name="image"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <ImageUploadComponent
              imageUrl={value}
              onUploadComplete={onChange}
              error={error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="name"
          render={({
            field: { onChange, ...field },
            fieldState: { error }
          }) => (
            <InputFieldComponent
              placeholder="Product name"
              inputClassName="rounded-2xl"
              onChangeText={onChange}
              error={error?.message}
              {...field}
            />
          )}
        />
        <Controller
          control={control}
          name="price"
          render={({
            field: { onChange, value, ...field },
            fieldState: { error }
          }) => (
            <InputFieldComponent
              placeholder="Product price"
              inputClassName="rounded-2xl rounded-l-none pl-3"
              inputMode="numeric"
              keyboardType="number-pad"
              leftButtonClassName="border-r dark:border-r-white/5 border-r-black/5 rounded-l-2xl"
              leftIcon={<TextComponent>₦</TextComponent>}
              onChangeText={(value) => {
                const numberValue = Number(value);
                if (isNaN(numberValue)) {
                  return;
                }
                onChange(numberValue);
              }}
              error={error?.message}
              value={value?.toString()}
              {...field}
            />
          )}
        />

        <ButtonComponent
          disabled={!isValid}
          loading={isSubmitting}
          onPress={handleSubmit(addProduct)}
          className="rounded-full"
        >
          Add product
        </ButtonComponent>
      </ScrollView>
    </KeyboardViewLayout>
  );
};

export default memo(AddProductComponent);
