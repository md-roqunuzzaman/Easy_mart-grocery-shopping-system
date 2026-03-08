import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import useAxios from "../../hooks/useAxios";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axios = useAxios();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  // Address State
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    postal: "",
    country: "",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      const res = await axios.post("/create-payment-intent", {
        userEmail: user.email,
        address,
      });

      const { clientSecret, orderId } = res.data;

      const card = elements.getElement(CardElement);

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: address.name,
            email: user.email,
          },
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
        return;
      }

      if (result.paymentIntent.status === "succeeded") {
        await axios.patch("/payment-success", {
          orderId,
          transactionId: result.paymentIntent.id,
          userEmail: user.email,
          address,
        });

        Swal.fire({
          icon: "success",
          title: "Payment Successful",
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => navigate("/myOrder"), 2000);
      }
    } catch (err) {
      setError("Payment failed");
    }

    setProcessing(false);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-center mb-8">Checkout</h2>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
        {/* ===== ADDRESS FORM ===== */}

        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Shipping Address</h3>

          <input
            name="name"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            name="street"
            placeholder="Street Address"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            name="postal"
            placeholder="Postal Code"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            name="country"
            placeholder="Country"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />
        </div>

        {/* ===== PAYMENT ===== */}

        <div className="space-y-5">
          <h3 className="font-semibold text-lg">Payment Details</h3>

          <div className="border p-4 rounded-lg">
            <CardElement />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={processing}
            className="w-full bg-green-600 text-white py-3 rounded-lg flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {processing ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
