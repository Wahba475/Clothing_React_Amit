import React from 'react';
import mens from "../assets/mens.jpeg";
import women from "../assets/women.jpg";
import { useNavigate } from "react-router-dom";

export default function ClothingSection() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col md:flex-row p-5 gap-6" data-aos="fade-up">
      {/* Women's */}
      <div className="relative flex-1 overflow-hidden group cursor-pointer" data-aos="zoom-in" data-aos-delay="150" onClick={() => navigate("/shop?category=women's clothing")}>
        <img
          src={women}
          alt="Womens"
          className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Sharp overlay label */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <h1 className="text-white text-lg md:text-xl font-semibold tracking-wider">
            WOMEN'S
          </h1>
        </div>
      </div>

      {/* Men's */}
      <div className="relative flex-1 overflow-hidden group cursor-pointer" data-aos="zoom-in" data-aos-delay="250" onClick={() => navigate("/shop?category=men's clothing")}>
        <img
          src={mens}
          alt="Mens"
          className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Sharp overlay label */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <h1 className="text-white text-lg md:text-xl font-semibold tracking-wider">
            MEN'S
          </h1>
        </div>
      </div>
    </div>
  );
}
