import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import ClothingSection from "./components/clothing_section";
import AOS from "aos";
import "aos/dist/aos.css";
import Trending from "./components/Trending";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Toaster } from "react-hot-toast";

function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-out-quart" });
  }, []);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ClothingSection />
              <Trending />
              <div className="py-16">
                <Testimonials />
              </div>
            </>
          }
        />
        <Route path="/shop" element={<Shop/>} />
        <Route path="about" element={<About/>} />
        <Route path="/product/:id" element={<ProductDetail/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
      </Routes>

      <Footer />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </>
  );
}

export default App;
