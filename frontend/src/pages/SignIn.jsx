import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../App";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        backendUrl + "/api/auth/signin",
        {
          email,
          password,
        },
        { withCredentials: true }
      );

      console.log(response);
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    const provider = new GoogleAuthProvider();
    const response = await signInWithPopup(auth, provider);

    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/google-auth",
        {
          email: response.user.email,
        },
        { withCredentials: true }
      );

      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fff9f6] flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-[#ddd]">
        <h1 className="text-3xl font-bold mb-3 text-[#ff4d2d]">Foodstack</h1>
        <p className="text-gray-600 mb-8">
          Sign In to your account to get started with delicious food deliveries
        </p>

        {/* email */}
        <div className="mb-4">
          <label
            className="block text-gray-700 font-medium mb-1"
            htmlFor="email"
          >
            Email
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
            type="email"
            placeholder="Enter your Email"
            required
          />
        </div>

        {/* password */}
        <div className="mb-4">
          <label
            className="block text-gray-700 font-medium mb-1"
            htmlFor="password"
          >
            Password
          </label>

          <div className="relative">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
              type={`${showPassword ? "text" : "password"}`}
              placeholder="Enter your Password"
              required
            />
            <button
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-3.5 text-gray-500 cursor-pointer"
            >
              {!showPassword ? <FaRegEye /> : <FaEyeSlash />}
            </button>
          </div>
        </div>

        <div
          onClick={() => navigate("/forgot-password")}
          className="text-right mb-4 text-[#ff4d2d] font-medium cursor-pointer"
        >
          Forgot Password
        </div>

        <button
          onClick={handleSignIn}
          className="w-full mt-4 font-semibold flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
          disabled={loading}
        >
          {loading ? <Clipboard size={20} color="white" /> : "Sign In"}
        </button>
        {err && <p className="text-red-500 text-center my-[10px]"> *{err} </p>}

        <button
          onClick={handleGoogleAuth}
          className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 cursor-pointer border-gray-400 hover:bg-gray-100"
        >
          <FcGoogle size={20} />
          <span>Sign In with Google</span>
        </button>
        <p
          onClick={() => navigate("/signup")}
          className="text-center mt-6 cursor-pointer"
        >
          Want to create an account ?
          <span className="text-[#ff4d2d]"> Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
