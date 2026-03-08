import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../CheckoutForm/CheckoutForm";

// 🔥 Stripe Promise
const stripePromise = loadStripe(
  "pk_test_51T3AIA35Sl8k9TrMLqlmFVZykJKSRZ1gGTI8fLL5jGTW3wr9J9ar4KHW9Hkm2heaC4OdUeqxupx2kssj2zGrl7CW0061njucWn",
);

const Checkout = () => {
  return (
    <div className="max-w-2xl mx-auto p-10">
      <h2 className="text-2xl font-bold text-center mb-6">Complete Payment</h2>

      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default Checkout;
