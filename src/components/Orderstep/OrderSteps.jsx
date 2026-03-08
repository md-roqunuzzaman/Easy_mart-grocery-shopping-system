import React from "react";
import step1 from "../../assets/step1.png";
import step2 from "../../assets/step2.png";
import step3 from "../../assets/step3.png";

const steps = [
  {
    title: "Choose Fresh Products",
    desc: "Browse our wide collection of fresh fruits, vegetables and daily groceries.",
    icon: step1,
  },
  {
    title: "Add Delivery Address",
    desc: "Enter your delivery location so we can bring your groceries to your doorstep.",
    icon: step2,
  },
  {
    title: "Secure Payment & Delivery",
    desc: "Complete your payment safely and enjoy fast delivery from our store.",
    icon: step3,
  },
];

const OrderSteps = () => {
  return (
    <section className="w-11/12 mx-auto mt-16 rounded-2xl py-20 px-4 bg-green-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#1A4D2E]">How It Works</h2>
        <p className="text-gray-500 mt-3">
          Order fresh groceries in just a few simple steps
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-10 flex flex-col items-center text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
          >
            {/* Icon */}
            <div className="w-24 h-24 mb-6 rounded-full border-2 border-dashed border-green-600 flex items-center justify-center p-2 group-hover:rotate-12 transition-transform">
              <div className="bg-green-100 rounded-full w-full h-full flex items-center justify-center">
                <img
                  src={step.icon}
                  alt={step.title}
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>

            {/* Text */}
            <h3 className="text-xl font-bold text-[#1A4D2E] mb-4">
              {step.title}
            </h3>

            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OrderSteps;
