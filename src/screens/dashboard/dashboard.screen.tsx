import React, { memo } from "react";
import HeaderComponent from "../../components/screens/dashboard/header.component";
import Container from "src/components/shared/layout/container/container";
import ContentComponent from "src/components/screens/dashboard/content.component";

const DashboardScreen = () => {
  return (
    <Container className="py-10">
      <HeaderComponent />
      <ContentComponent />
    </Container>
  );
};

export default memo(DashboardScreen);
