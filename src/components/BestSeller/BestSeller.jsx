import React from "react";
import heroImg from "../../assets/hero.png";
import banana from "../../assets/banana.png";
import carrot from "../../assets/carrot.png";
import apple from "../../assets/apple.png";
import beef from "../../assets/beef.png";
import orange from "../../assets/orange.png";

const products = [
  { name: "Banana", price: "$169.00", img: banana },
  { name: "Orange", price: "$120.00", img: orange },
  { name: "Carrot", price: "$188.00", img: carrot, border: true },
  { name: "Red Apple", price: "$155.00", oldPrice: "$167.00", img: apple },
  { name: "Fresh Meat", price: "$158.00", img: beef },
  { name: "Delicious Meat", price: "$150.00", img: beef },
];

const BestSeller = () => {
  return (
    <section
      className="w-11/12 mx-auto rounded-2xl mt-5 py-12 px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
      style={{ backgroundColor: "#f0f9f0" }}
    >
      <div className="relative flex justify-center items-center">
        {/* Background blob */}
        <div className="absolute w-72 h-72 bg-green-200/30 rounded-full blur-3xl -z-10"></div>

        {/* Hero Image */}
        <div className="relative z-10 group transition-transform duration-500 hover:scale-105">
          <img
            src={heroImg}
            alt="Hero Product"
            className="h-[500px] object-contain drop-shadow-2xl"
          />
          {/* Floating Fruits */}
          <img
            src={banana}
            className="absolute top-16 -left-10 w-16 rotate-12 opacity-80"
            alt="float"
          />
          <img
            src={orange}
            className="absolute bottom-20 -right-5 w-20 -rotate-12 opacity-80"
            alt="float"
          />
        </div>
      </div>

      {/* Right Side: Header + Product Grid */}
      <div>
        <div className="text-center lg:text-left mb-8">
          <p className="text-green-600 italic font-medium">Our Products</p>
          <h2 className="text-4xl font-extrabold text-[#1A4D2E]">
            Best Seller
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all group cursor-pointer ${
                item.border
                  ? "border-2 border-green-500"
                  : "border border-transparent"
              }`}
            >
              <div className="w-20 h-20 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg group-hover:text-green-600 transition-colors">
                  {item.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">{item.price}</span>
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      {item.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
