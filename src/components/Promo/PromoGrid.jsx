import React from "react";
import meat from "../../assets/meat.png";
import juice from "../../assets/juice.png";
import vegetables from "../../assets/vegetables .png";
import fruits from "../../assets/fruits.png";
const PromoGrid = () => {
  return (
    <div className="w-11/12 mx-auto my-10 space-y-4">
      {/* Top Row: Small (5) | Large (7) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Card 1: Pink */}
        <div className="md:col-span-5 bg-[#FDE2E4] rounded-xl p-8 flex justify-between items-center group overflow-hidden h-[240px]">
          <div className="z-10 flex flex-col items-start text-left shrink-0">
            <h2 className="text-2xl font-bold text-[#1A4D2E]">Super Healthy</h2>
            <p className="text-gray-600 italic mb-6 text-sm">
              Flats 25% Discount
            </p>
            <button className="bg-[#58C048] hover:bg-[#46a338] text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95">
              Shop Now
            </button>
          </div>
          <div className="w-1/2 h-full flex justify-end items-center">
            <img
              src={meat}
              className="max-h-[90%] object-contain transition-transform duration-500 group-hover:scale-110"
              alt="Meat"
            />
          </div>
        </div>

        {/* Card 2: Yellow */}
        <div className="md:col-span-7 bg-[#FEF3C7] rounded-xl p-8 flex justify-between items-center group overflow-hidden h-[240px]">
          <div className="z-10 flex flex-col items-start text-left shrink-0">
            <h2 className="text-2xl font-bold text-[#1A4D2E]">Fresh Fruits</h2>
            <p className="text-gray-600 italic mb-6 text-sm">
              Flats 25% Discount
            </p>
            <button className="bg-[#58C048] hover:bg-[#46a338] text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95">
              Shop Now
            </button>
          </div>
          <div className="w-1/2 h-full flex justify-end items-center">
            <img
              src={fruits}
              className="max-h-[100%] object-contain transition-transform duration-500 group-hover:scale-110"
              alt="Fruits"
            />
          </div>
        </div>
      </div>

      {/* Bottom Row: Large (7) | Small (5) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Card 3: Green */}
        <div className="md:col-span-7 bg-[#ECFDF5] rounded-xl p-8 flex justify-between items-center group overflow-hidden h-[240px]">
          <div className="z-10 flex flex-col items-start text-left shrink-0">
            <h2 className="text-2xl font-bold text-[#1A4D2E]">
              Fresh Vegetables
            </h2>
            <p className="text-gray-600 italic mb-6 text-sm">
              Get 30% Off on Your Order
            </p>
            <button className="bg-[#58C048] hover:bg-[#46a338] text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95">
              Shop Now
            </button>
          </div>
          <div className="w-1/2 h-full flex justify-end items-center">
            <img
              src={vegetables}
              className="max-h-[100%] object-contain transition-transform duration-500 group-hover:scale-110"
              alt="Veg"
            />
          </div>
        </div>

        {/* Card 4: Blue */}
        <div className="md:col-span-5 bg-[#E0F7FA] rounded-xl p-8 flex justify-between items-center group overflow-hidden h-[240px]">
          <div className="z-10 flex flex-col items-start text-left shrink-0">
            <h2 className="text-2xl font-bold text-[#1A4D2E]">100% Organic</h2>
            <p className="text-gray-600 italic mb-6 text-sm">
              Get 30% Off on Your Order
            </p>
            <button className="bg-[#58C048] hover:bg-[#46a338] text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95">
              Shop Now
            </button>
          </div>
          <div className="w-1/2 h-full flex justify-end items-center">
            <img
              src={juice}
              className="max-h-[90%] object-contain transition-transform duration-500 group-hover:scale-110"
              alt="Organic"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoGrid;
