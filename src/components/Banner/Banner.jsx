import React, { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import { motion } from "framer-motion";
import "react-responsive-carousel/lib/styles/carousel.min.css";

import banner1 from "../../assets/banner1.png";
import banner2 from "../../assets/banner2.png";
import banner3 from "../../assets/banner3.png";

const slides = [
  {
    image: banner1,
    title: "Fresh Fruits Delivered",
    text: "Get farm fresh fruits delivered to your home",
  },
  {
    image: banner2,
    title: "Organic Vegetables",
    text: "Healthy organic vegetables directly from farmers",
  },
  {
    image: banner3,
    title: "Best Grocery Deals",
    text: "Discover amazing deals on fresh groceries every day",
  },
];

const Banner = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="w-11/12 mx-auto mt-6 mb-10 rounded-xl overflow-hidden">
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showThumbs={false}
        showStatus={false}
        onChange={(index) => setActive(index)}
      >
        {slides.map((slide, i) => (
          <div key={i} className="relative">
            <img src={slide.image} className="h-[500px] w-full object-cover" />

            {/* Overlay */}
            <div className="absolute inset-0 flex items-center bg-gradient-to-r from-black/70 to-transparent">
              <div className="text-white pl-20 flex flex-col gap-5 max-w-xl">
                {/* H1 */}
                <motion.h1
                  key={`title-${active}`}
                  initial={{ x: -120, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.7 }}
                  className="text-5xl font-bold"
                >
                  {slide.title}
                </motion.h1>

                {/* P Letter Animation */}
                <p
                  key={`text-${active}`}
                  className="text-lg leading-relaxed flex flex-wrap"
                >
                  {slide.text.split("").map((letter, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: -30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.4 + index * 0.03,
                      }}
                      style={{ whiteSpace: "pre" }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </p>

                {/* Button */}
                <motion.button
                  key={`btn-${active}`}
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="bg-green-600 px-6 py-3 w-fit rounded-lg hover:bg-green-700 transition"
                >
                  Shop Now
                </motion.button>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Banner;
