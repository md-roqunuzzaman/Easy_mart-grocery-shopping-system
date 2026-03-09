import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import axios from "axios";
import { useState } from "react";

const Register = () => {
  const { createUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [proFilePic, setProFilePic] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const { email, password, name } = data;

      const profileInfo = {
        displayName: name,
        photoURL: proFilePic || res?.data?.data?.url,
      };
      console.log(profileInfo);
      // User create
      const res = await createUser(email, password);
      console.log("User created:", res.user);

      // Profile update
      await updateUserProfile(profileInfo);

      console.log("Profile updated successfully");
      await axios.post("https://easy-mart-backend-puce.vercel.app/users", {
        name: profileInfo.displayName,
        email: email,
        photoURL: profileInfo.photoURL,
        role: "user",
      });

      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: `Welcome, ${name || "User"}!`,
        confirmButtonColor: "#22c55e",
      }).then(() => {
        navigate("/login");
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  //   const handleImage = async (e) => {
  //     const image = e.target.files[0];
  //     console.log(image);

  //     const formData = new FormData();
  //     formData.append("image", image);

  //     const imagUploadUrl =
  //       "https://api.imgbb.com/1/upload?key=abcb63d33f7cab11cb2b8fdb0ebbdf11";
  //     const res = await axios.post(imagUploadUrl, formData);
  //     console.log(res, "res");

  //     setProFilePic(res.data.data.url);
  //   };
  const handleImage = async (e) => {
    const image = e.target.files[0];
    console.log(image);

    const formData = new FormData();
    formData.append("image", image);

    const imagUploadUrl = `https://api.imgbb.com/1/upload?key=7ceba77254ab56b14673652e4b29b976`;
    console.log(imagUploadUrl);
    const res = await axios.post(imagUploadUrl, formData);
    console.log(res.data);

    setProFilePic(() => res.data.data.url);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-11/12 md:w-6/12 lg:w-4/12 bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-green-600">
          Create EasyMart Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="text-left">
            <label className="font-medium ">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border p-2 rounded"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Photo Upload (Optional) */}
          <div className="text-left">
            <label className="font-medium">Upload Photo (Optional)</label>
            <input
              type="file"
              onChange={handleImage}
              className="input"
              placeholder="Your Profile picture"
            />

            {/* <input
              onChange={handleImage}
              type="file"
              className="w-full border p-2 rounded"
              {...register("photo")}
            /> */}
          </div>

          {/* Email */}
          <div className="text-left">
            <label className="font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-2 rounded"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="text-left">
            <label className="font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border p-2 rounded"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700">
            Register
          </button>
          <p>
            Already have account ?{" "}
            <Link
              className="text-green-600 cursor-pointer hover:underline"
              to="/login"
            >
              login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
