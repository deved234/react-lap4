import React, { createContext, useEffect, useState } from "react";

export const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const res = await response.json();
        setData(res);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error.message);
        setLoading(false);
        setError(error.message);
      }
    };
    fetchData();
  }, []);

  const categories = (() => {
    const list = data?.map((product) => product.category) || [];
    const unique = Array.from(new Set(list));
    return ["all", ...unique];
  })();

  const filteredProducts = (() => {
    if (!data) return [];
    if (selectedCategory === "all") return data;
    return data.filter((product) => product.category === selectedCategory);
  })();

  return (
    <ProductsContext.Provider
      value={{
        data,
        loading,
        error,
        categories,
        selectedCategory,
        setSelectedCategory,
        filteredProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
