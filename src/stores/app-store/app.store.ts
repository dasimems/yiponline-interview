import { ColorSchemeName } from "react-native";
import { create } from "zustand";

type TAppStoreState = {
  themeMode: ColorSchemeName;
};
type TAppStoreAction = {
  setThemeMode: (themeMode: ColorSchemeName) => void;
};

const initialValue: TAppStoreState = {
  themeMode: "light"
};

type TAppStoreType = TAppStoreState & TAppStoreAction;

const useAppStore = create<TAppStoreType>((set) => ({
  ...initialValue,
  setThemeMode: (themeMode) => set({ themeMode })
}));

export default useAppStore;
