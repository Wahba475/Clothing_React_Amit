import React, { useState, useEffect } from "react";
import { useProducts } from "../context/products";
import search from "../assets/search.png";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";




function Shop() {
  const { products } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const location = useLocation();
  
  // Update selectedCategory when URL changes
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const categoryFromUrl = queryParams.get("category");
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [location.search]);

  const navigate = useNavigate();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-[300px_1fr] gap-8 p-6">
      {/* Left column */}
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-full outline-none focus:ring-2 focus:ring-sky-300 transition duration-300"
          />
          <img
            src={search}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 opacity-70"
          />
        </div>

        {/* Categories Filter */}
        <div>
          <h2 className="font-semibold mb-2">Categories</h2>
          <ul className="space-y-1 text-gray-700">
            {["All", "men's clothing", "women's clothing", "Jewelery"].map(
              (cat) => (
                <li
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer hover:text-black ${
                    selectedCategory === cat ? "font-bold text-black" : ""
                  }`}
                >
                  {cat}
                </li>
              )
            )}
          </ul>
        </div>
      </div>

      {/* Right column: Products */}
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group cursor-pointer overflow-hidden"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-gray-100 mb-3 p-2 rounded-xl">
                <img
                  src={product.image || product.images?.[0]}
                  alt={product.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/600x600.png?text=No+Image";
                  }}
                  className="w-full h-48 md:h-56 object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-transparent group-hover:bg-black/5 transition-all duration-300 flex items-end justify-center pb-4 pointer-events-none">
                  <button className="px-4 py-2 bg-white text-black text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-1">
                <div className="font-outfit text-sm text-gray-700 line-clamp-2 group-hover:text-black transition-colors">
                  {product.title}
                </div>
                <div className="text-black font-medium text-sm">
                  ${product.price}
                </div>
              </div>
            </div>
          ))}

          {/* No products message */}
          {filteredProducts.length === 0 && (
            <div className="col-span-full text-center text-gray-500">
              No products found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;
