import { useNavigate } from "react-router";

const Forbidden = () => {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center p-6">
      <h1 className="text-7xl font-bold text-red-500">403</h1>

      <h2 className="text-2xl font-semibold mt-4">🚫 Access Forbidden</h2>

      <p className="text-gray-600 mt-2 max-w-md">
        You don't have permission to access this page. Please contact
        administrator if you think this is a mistake.
      </p>

      <div className="mt-6 flex gap-4">
        <button
          onClick={handleBack}
          className="px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
        >
          Go Back
        </button>

        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Home
        </button>
      </div>
    </div>
  );
};

export default Forbidden;
