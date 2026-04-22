import React from "react";
import Home from "../pages/Home";
import { ProductsProvider } from "../Context/ProductsContext";

function MainLayout() {
  return (
    <ProductsProvider>
      <Home />
    </ProductsProvider>
  );
}

export default MainLayout;
