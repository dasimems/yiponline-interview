import React, { memo } from "react";
import HeaderComponent from "src/components/screens/add-product/header.component";
import Container from "src/components/shared/layout/container/container";
import AddProductComponent from "../../components/screens/add-product/add-product-form.component";

const AddProductScreen = () => {
  return (
    <Container className="py-5">
      <HeaderComponent />
      <AddProductComponent />
    </Container>
  );
};

export default memo(AddProductScreen);
