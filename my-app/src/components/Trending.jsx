import React from "react";
import { useProducts } from "../context/products";
import { useNavigate } from "react-router-dom";

function Trending() {
  const { products } = useProducts();
  const navigate = useNavigate();

  return (
    <div className="flex-col p-5" data-aos="fade-up">
      {/* Heading */}
      <div className="px-5 py-10 flex justify-center">
        <div className="flex flex-col space-y-4 text-center max-w-2xl">
          <div className="font-outfit font-bold text-3xl md:text-4xl">
            New Arrivals
          </div>
          <div className="text-gray-600 text-base md:text-lg leading-relaxed">
            Step into the latest trends with our newest collection, designed to
            make every outfit unforgettable and effortlessly stylish.
          </div>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center">
        {products.slice(0, 9).map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="group cursor-pointer overflow-hidden"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            {/* Image */}
            <div className="relative overflow-hidden bg-gray-100 mb-3 p-2">
              <img
                src={product.image || product.images?.[0]}
                alt={product.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x600.png?text=No+Image";
                }}
                className="w-full h-48 md:h-56 object-contain transition-transform duration-300 ease-out"
              />
              <div className="absolute inset-0 bg-transparent group-hover:bg-black/5 transition-all duration-300 flex items-end justify-center pb-4 pointer-events-none">
                <button className="px-4 py-2 bg-white text-black text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Quick View
                </button>
              </div>
            </div>

            {/* Info */}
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
      </div>

      {/* View More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-8 py-3 border-2 border-black text-black font-outfit font-medium hover:bg-black hover:text-white transition-all duration-300">
          View All Products
        </button>
      </div>
    </div>
  );
}

export default Trending;
