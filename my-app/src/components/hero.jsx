import React from "react";

// Import Swiper components and CSS
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Import your hero images
import hero1 from "../assets/hero1.jpeg";
import hero2 from "../assets/hero2.jpeg";
import hero3 from "../assets/hero3.jpeg";
import hero4 from "../assets/hero4.jpeg";

// Optional: reusable slide component
  function HeroSlide({ image, heading }) {
  return (
      <section className="relative h-[85vh] md:h-[78vh] lg:h-[72vh] w-full overflow-hidden" data-aos="fade-up">
      {/* Background Image */}
      <img
        src={image}
        alt={heading}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10"></div>

      {/* Content */}
       <div className="relative z-10 max-w-6xl mx-auto h-full px-6 flex items-center" data-aos="fade-right" data-aos-delay="150">
         <div className="w-full md:w-1/2 text-left space-y-6">
          {/* Heading */}
          <h1 className="font-['Oswald'] text-white text-5xl md:text-7xl lg:text-8xl tracking-wide">
            {heading}
          </h1>

          {/* Button */}
          <a
            href="/shop"
            className="inline-block px-8 py-3 border border-white/60 text-white rounded-full font-outfit hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            Explore
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    // Swiper wrapper
    <Swiper
      // Modules we need
      modules={[Pagination, Autoplay]}
      // Pagination dots at the bottom
      pagination={{ clickable: true }}
      // Auto slide every 4 seconds
      autoplay={{ delay: 4000 }}
      // Loop slides infinitely
      loop
      className="w-full"
    >
      {/* Each SwiperSlide contains a HeroSlide with different image and heading */}
      <SwiperSlide>
        <HeroSlide image={hero1} heading="New Arrivals" />
      </SwiperSlide>

      <SwiperSlide>
        <HeroSlide image={hero2} heading="Minimal Luxury" />
      </SwiperSlide>

      <SwiperSlide>
        <HeroSlide image={hero3} heading="Urban Modern" />
      </SwiperSlide>

      <SwiperSlide>
        <HeroSlide image={hero4} heading="Season Trends" />
      </SwiperSlide>
    </Swiper>
  );
}
