import React from "react";
import { useParams } from "react-router-dom";
import { useProducts } from "../context/products";
import { useCart } from "../context/Cart";

function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-[outfit]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
      
        <div className="flex justify-center items-center bg-gray-100 p-6 rounded-2xl shadow">
          <img
            src={product.image || product.images?.[0]}
            alt={product.title}
            className="object-contain h-[450px] w-full"
          />
        </div>

        {/* RIGHT SIDE (DETAILS) */}
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold font-outfit">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {product.description || "No description available for this product."}
          </p>

          <div className="text-2xl font-semibold text-black">
            ${product.price}
          </div>

          <button className="px-6 py-3 bg-black text-white rounded-xl shadow border-2 border-black hover:bg-white hover:text-black transition" onClick={() => addToCart(product)}>
  Add to Cart
</button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
