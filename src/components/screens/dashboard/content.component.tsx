import { View } from "react-native";
import React, { memo } from "react";
import Container from "src/components/shared/layout/container/container";
import ButtonComponent from "src/components/shared/form/buttons/button.component";
import EmptyContentComponent from "./empty-content.component";
import NonEmptyContentComponent from "./non-empty-content.component";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { TAuthenticatedNavigator } from "@navigation/authenticated-navigator";
import useProductStore from "@store/app-store/product.store";

const ContentComponent = () => {
  const { navigate } = useNavigation<NavigationProp<TAuthenticatedNavigator>>();
  return (
    <Container className="gap-6">
      <Container className="px-horizontal">
        <EmptyContentComponent />
        <NonEmptyContentComponent />
      </Container>
      <View className="px-horizontal">
        <ButtonComponent
          onPress={() => navigate("add-product")}
          className="rounded-full"
        >
          Add Product
        </ButtonComponent>
      </View>
    </Container>
  );
};

export default memo(ContentComponent);
