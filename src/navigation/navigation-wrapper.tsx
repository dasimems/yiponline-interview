import React, { memo } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthenticatedNavigator from "./authenticated-navigator";

const NavigationWrapper = () => {
  return (
    <NavigationContainer>
      <AuthenticatedNavigator />
    </NavigationContainer>
  );
};

export default memo(NavigationWrapper);
