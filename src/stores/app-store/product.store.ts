import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { MMKV } from "react-native-mmkv";
import * as FileSystem from "expo-file-system";
import { v4 as uuidv4 } from "uuid";

const storage = new MMKV();

const zustandStorage = createJSONStorage(() => ({
  setItem: (name, value) => {
    return storage.set(name, value);
  },
  getItem: (name) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name) => {
    return storage.delete(name);
  }
}));

export type TProductType = {
  id: string;
  name: string;
  image: string;
  price: number;
  createdAt: Date;
};

type TProductStoreState = {
  products: TProductType[];
};

type TProductStoreAction = {
  setProducts: (
    products: Omit<TProductType, "id" | "createdAt">
  ) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
};

const initialValues: TProductStoreState = {
  products: []
};

type TProductStoreType = TProductStoreState & TProductStoreAction;

const useProductStore = create<TProductStoreType>()(
  persist(
    (set, get) => ({
      ...initialValues,
      setProducts: async (product) => {
        set((state) => {
          const id = uuidv4();
          const newProducts: TProductType[] = [
            ...state.products,
            { ...product, id, createdAt: new Date() }
          ];
          if (newProducts.length > 5) {
            throw new Error("You can't upload more than 5 products");
          }
          return { products: newProducts };
        });
      },
      removeProduct: async (id: string) => {
        const state = get();
        const productDetails = state?.products?.find(
          (product) => product?.id === id
        );
        if (!productDetails) {
          throw new Error("Product not found");
        }
        const imageUrl = productDetails?.image;
        const doesFileExist = await FileSystem.getInfoAsync(imageUrl);
        if (doesFileExist.exists) {
          await FileSystem.deleteAsync(imageUrl, { idempotent: true });
        }
        const newProduct = state.products.filter(
          (product) => product.id !== id
        );
        set({ products: newProduct });
      }
    }),
    {
      name: "product-storage",
      storage: zustandStorage,
      partialize: (state) => ({ products: state.products })
    }
  )
);

export default useProductStore;
