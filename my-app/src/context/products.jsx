import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Fetch ALL products from Fake Store API
        const response = await axios.get("https://fakestoreapi.com/products");
        const allProducts = response.data || [];

        // Filter for clothing (men + women) and jewelry
        const filteredProducts = allProducts.filter(
          (p) =>
            p.category === "men's clothing" ||
            p.category === "women's clothing" ||
            p.category === "jewelery"
        );

        console.log("Filtered Products (Clothing + Jewelry):", filteredProducts);

        setProducts(filteredProducts);
        setError(null);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductById = async (id) => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching single product:", error);
      // Fallback to finding from existing products
      return products.find(p => p.id.toString() === id);
    }
  };

  return (
    <ProductsContext.Provider value={{ products, loading, error, getProductById }}>
      {children}
    </ProductsContext.Provider>
  );
};

// Custom hook
export const useProducts = () => useContext(ProductsContext);
