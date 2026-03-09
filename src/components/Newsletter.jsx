import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email) return;

    try {
      const res = await axios.post(
        "https://easy-mart-backend-puce.vercel.app/subscribe",
        {
          email,
        },
      );

      if (res.data.success) {
        Swal.fire("Subscribed!", "Check your email", "success");
        setEmail("");
      }
    } catch (error) {
      Swal.fire("Error", "Subscription failed", "error");
    }
  };

  return (
    <div className="relative mb-8">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="w-full bg-transparent border border-gray-500 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-green-400"
      />

      <button
        onClick={handleSubscribe}
        className="absolute right-1 top-1 bottom-1 bg-green-500 hover:bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
      >
        📧
      </button>
    </div>
  );
};

export default Newsletter;
