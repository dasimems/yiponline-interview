import { ImagePickerAsset } from "expo-image-picker";
import { Keyboard, LayoutChangeEvent } from "react-native";

export const dismissKeyboard = () => {
  const isKeyboardVisible = Keyboard.isVisible();
  if (!isKeyboardVisible) {
    return;
  }
  Keyboard.dismiss();
};

export const getComponentLayoutProperties: (data: LayoutChangeEvent) => {
  x: number;
  y: number;
  width: number;
  height: number;
} = (data) => {
  const { x, y, width, height } = data?.nativeEvent?.layout || {};

  return { x, y, width, height };
};

export const truncateText = (
  text: string,
  allowedLength: number,
  textToJoin?: string
) =>
  text?.length > allowedLength
    ? `${text.slice(0, allowedLength)}${textToJoin || "..."}`
    : text;

export const makeFirstLetterUppercase = (text: string = "") => {
  return `${text?.[0].toUpperCase()}${text.slice(1)}`;
};

export const generateImageBlob = (
  selectedImage: ImagePickerAsset
  // expectedMiMeType:
  //   | "text"
  //   | "application"
  //   | "image"
  //   | "audio"
  //   | "video" = "image"
) => {
  const { uri, type = "image", fileName } = selectedImage;
  const name = fileName || uri.split("/").pop();
  const size = selectedImage?.fileSize ?? 0;
  return {
    uri,
    name,
    type,
    size
  } as unknown as Blob;
};
