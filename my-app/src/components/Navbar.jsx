import React from 'react';
import logo from "../assets/wahba.png";
import cartIcon from "../assets/cart.png";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/Cart.jsx";

function Navbar() {
  const navigate = useNavigate();
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="flex bg-white px-8 py-4 items-center justify-between font-outfit shadow-md">
      {/* Left: Logo */}
      <div className="flex">
        <img
          onClick={() => navigate("/")}
          src={logo}
          alt="Logo"
          className="h-14 w-auto transition-transform duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer"
        />
      </div>

      {/* Center: Nav links */}
      <div className="flex flex-1 justify-center">
        <ul className="flex gap-10 text-gray-700 font-medium">
          <li>
            <a
              href="/"
              className="relative inline-block transition-transform duration-300 hover:text-sky-500 hover:scale-110 hover:-translate-y-1"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/shop"
              className="relative inline-block transition-transform duration-300 hover:text-sky-500 hover:scale-110 hover:-translate-y-1"
            >
              Shop
            </a>
          </li>
        </ul>
      </div>

      {/* Right: Login + Cart */}
      <div className="flex items-center gap-5">
        {/* Login Button */}
        <button 
          onClick={() => navigate("/login")}
          className="px-5 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-sky-50 hover:text-sky-600 transition-all duration-300 hover:-translate-y-1"
        >
          Login
        </button>

        {/* Cart Icon */}
        <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
          <img
            src={cartIcon}
            alt="Cart"
            className="h-8 w-auto transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
          />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
