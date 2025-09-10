import React, { memo, Suspense, useState } from "react";
import useProductStore, { TProductType } from "@store/app-store/product.store";
import Container from "src/components/shared/layout/container/container";
import { FlashList } from "@shopify/flash-list";
import ProductCardComponent, {
  ProductCardLoader
} from "./product-card.component";
import DeleteProductModal from "./delete-product.modal";

const SuspenseFallback = memo(() => {
  return (
    <Container>
      {new Array(6).fill("").map((_, index) => (
        <ProductCardLoader key={index} />
      ))}
    </Container>
  );
});

const NonEmptyComponent = () => {
  const [productToDelete, setProductToDelete] = useState<TProductType | null>(
    null
  );
  const products = useProductStore((state) => state.products);
  if (products.length < 1) {
    return null;
  }
  return (
    <>
      <Container>
        <Suspense fallback={<SuspenseFallback />}>
          <FlashList
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            estimatedItemSize={200}
            data={products}
            keyExtractor={(item) => item?.id}
            renderItem={({ item }) => (
              <ProductCardComponent
                {...item}
                onProductDelete={() => setProductToDelete(item)}
              />
            )}
          />
        </Suspense>
      </Container>
      <DeleteProductModal
        onClose={() => setProductToDelete(null)}
        productToDelete={productToDelete}
      />
    </>
  );
};

export default memo(NonEmptyComponent);
