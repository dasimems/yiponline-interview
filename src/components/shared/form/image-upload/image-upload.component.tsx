import { TouchableOpacity, View } from "react-native";
import React, { memo, useCallback, useState } from "react";
import { UploadCloud } from "lucide-react-native";
import useAppStore from "@store/app-store/app.store";
import { iconColor } from "@utils/colors";
import TextComponent from "../../formatting/text/text.component";
import LabelComponent from "../label/label.component";
import CustomImageComponent from "../../images/custom-image/custom-image.component";
import { showMessage } from "react-native-flash-message";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";

const ImageUploadComponent: React.FC<{
  label?: string;
  onUploadComplete: (url: string) => void;
  error?: string;
  imageUrl: string;
}> = ({ label, onUploadComplete, error, imageUrl }) => {
  const [isUploading, setIsUploading] = useState(false);
  const themeMode = useAppStore((state) => state.themeMode);
  const uploadImage = useCallback(async () => {
    if (isUploading) {
      return;
    }
    setIsUploading(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 1
      });
      if (result.canceled) {
        return showMessage({
          message: "Operation canceled by user",
          type: "info"
        });
      }
      const file = result.assets[0];
      const folderPath = FileSystem.documentDirectory + "yiponline";
      const destPath = `${folderPath}/${Date.now()}${file.fileName}`;
      console.log(destPath);
      await FileSystem.makeDirectoryAsync(folderPath, { intermediates: true });
      await FileSystem.copyAsync({
        from: file.uri,
        to: destPath
      });
      if (imageUrl) {
        const doesFileExist = await FileSystem.getInfoAsync(imageUrl);
        if (doesFileExist.exists) {
          await FileSystem.deleteAsync(imageUrl, { idempotent: true });
        }
      }
      onUploadComplete(destPath);
    } catch (error) {
      showMessage({ message: "Unable to process file upload", type: "danger" });
    } finally {
      setIsUploading(false);
    }
  }, [isUploading, imageUrl]);
  return (
    <View className="gap-3">
      {label && <LabelComponent></LabelComponent>}
      <TouchableOpacity
        activeOpacity={isUploading ? 1 : 0.2}
        onPress={uploadImage}
        className="w-full h-40 "
      >
        {!imageUrl && (
          <View className="items-center justify-center p-5 border border-black border-dashed size-full rounded-3xl dark:border-white opacity-60">
            <UploadCloud color={iconColor[themeMode || "light"]} />
            <TextComponent>Click to add</TextComponent>
          </View>
        )}
        {imageUrl && (
          <CustomImageComponent
            className="size-full rounded-3xl"
            source={imageUrl}
          />
        )}
      </TouchableOpacity>
      {error && (
        <TextComponent className="text-xs text-red-500">{error}</TextComponent>
      )}
    </View>
  );
};

export default memo(ImageUploadComponent);
