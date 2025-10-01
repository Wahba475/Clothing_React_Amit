import React from "react";
import { useCart } from "../context/Cart";
import { useNavigate } from "react-router-dom";
import trash from "../assets/trash.png";

function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 15;
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-[outfit]">
      <div className="grid grid-cols-[2fr_1fr] gap-8">
        
        <div className="space-y-6">
          <h1 className="text-5xl font-bold text-black mb-8">YOUR CART</h1>
          
          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border">
              <p className="text-gray-500 text-lg">Your cart is empty.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-sm border space-y-4">
              {cart.map((item, index) => (
                <div key={item.id}>
                  <div className="flex items-center gap-6 py-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.image || item.images?.[0]}
                        alt={item.title}
                        className="w-16 h-16 object-contain"
                        onError={(e) => {
                          e.currentTarget.src = "https://via.placeholder.com/80x80.png?text=No+Image";
                        }}
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-black mb-1">
                        {item.title}
                      </h3>
                      <div className="space-y-1">
                        <p className="text-gray-600 text-sm">Size: Large</p>
                        <p className="text-gray-600 text-sm">Color: White</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold text-lg text-black">
                        ${item.price}
                      </p>
                    </div>

                    <div className="flex items-center bg-gray-100 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 hover:bg-gray-200 rounded-l-lg transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 hover:bg-gray-200 rounded-r-lg transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <img src={trash} alt="Delete" className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {index < cart.length - 1 && (
                    <div className="border-b border-gray-200"></div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <h2 className="text-2xl font-bold text-black mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-medium">${deliveryFee.toFixed(2)}</span>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-xl font-bold text-black">Total</span>
                  <span className="text-xl font-bold text-black">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-lg flex items-center justify-center gap-2"
          >
            Go to Checkout
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;