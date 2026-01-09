import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../App";
import { auth } from "../../firebase.js";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { ClipLoader } from "react-spinners";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const navigate = useNavigate();
  const primaryColor = "#ff4d2d";
  // const hoverColor = "#e64323";
  // const bgColor = "#fff9f6";
  // const borderColor = "#ddd";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        backendUrl + "/api/auth/signup",
        {
          fullName,
          email,
          mobile,
          password,
          role,
        },
        { withCredentials: true }
      );

      console.log(response.data);
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (!mobile) {
      return setErr("mobile number is required");
    }
    const provider = new GoogleAuthProvider();
    const response = await signInWithPopup(auth, provider);

    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/google-auth",
        {
          fullName: response.user.displayName,
          email: response.user.email,
          role,
          mobile,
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
        <h1 className="text-3xl font-bold mb-3 text-[#ff4d2d]">FreshFood</h1>
        <p className="text-gray-600 mb-8">
          Create your account to get started with delicious food deliveries
        </p>

        {/* fullName */}
        <div className="mb-4">
          <label
            className="block text-gray-700 font-medium mb-1"
            htmlFor="fullName"
          >
            Full Name
          </label>
          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
            type="text"
            placeholder="Enter your Full Name"
            required
          />
        </div>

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

        {/* mobile */}
        <div className="mb-4">
          <label
            className="block text-gray-700 font-medium mb-1"
            htmlFor="mobile"
          >
            Mobile
          </label>
          <input
            onChange={(e) => setMobile(e.target.value)}
            value={mobile}
            className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
            type="number"
            placeholder="Enter your Mobile Number"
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

        {/* role */}
        <div className="mb-4">
          <label
            className="block text-gray-700 font-medium mb-1"
            htmlFor="role"
          >
            Role
          </label>

          <div className="flex gap-2">
            {["user", "owner", "delivery Boy"].map((r) => (
              <button
                onClick={() => setRole(r)}
                className="flex-1 border rounded-lg px-3 py-2 text-centerfont-medium transition-colors"
                style={
                  role == r
                    ? { backgroundColor: primaryColor, color: "white" }
                    : {
                        border: `1px solid ${primaryColor}`,
                        color: primaryColor,
                      }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={handleSignUp}
          className="w-full mt-4 font-semibold flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer "
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} color="white" /> : "Sign Up"}
        </button>
        {err && <p className="text-red-500 text-center my-[10px]"> *{err} </p>}
        <button
          onClick={handleGoogleAuth}
          className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 cursor-pointer border-gray-400 hover:bg-gray-100"
        >
          <FcGoogle size={20} />
          <span>Sign up with Google</span>
        </button>
        <p
          onClick={() => navigate("/signin")}
          className="text-center mt-6 cursor-pointer"
        >
          Already have an account ?
          <span className="text-[#ff4d2d]"> Sign In</span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
