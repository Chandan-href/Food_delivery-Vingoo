import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../App";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        backendUrl + "/api/auth/send-otp",
        { email },
        { withCredentials: true }
      );

      console.log(response.data);
      setErr("");
      setLoading(false);
      setStep(2);
    } catch (error) {
      setLoading(false);
      setErr(error.response.data.message);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        backendUrl + "/api/auth/verify-otp",
        { email, otp },
        { withCredentials: true }
      );

      console.log(response.data);
      setErr("");
      setLoading(false);
      setStep(3);
    } catch (error) {
      setLoading(false);
      setErr(error.response.data.message);
    }
  };

  const handleResetPassword = async () => {
    setLoading(true);
    if (newPassword != confirmPassword) {
      return null;
    }
    try {
      const response = await axios.post(
        backendUrl + "/api/auth/reset-password",
        { email, newPassword },
        { withCredentials: true }
      );

      console.log(response.data);
      setLoading(false);
      setErr("");
      navigate("/signin");
    } catch (error) {
      setLoading(false);
      setErr(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fff9f6] flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-[#ddd]">
        <div className="flex items-center gap-4 mb-4">
          <IoIosArrowRoundBack
            onClick={() => navigate("/signin")}
            size={40}
            className="text-[#ff4d2d] cursor-pointer"
          />
          <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>
        {step === 1 && (
          <div>
            <div className="mb-6">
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
            <button
              onClick={handleSendOtp}
              className="w-full mt-4 font-semibold flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Sign Up"}
              Send Otp
            </button>
            {err ? (
              <p className="text-red-500 text-center my-[10px]"> *{err} </p>
            ) : (
              <p></p>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="mb-6">
              <label
                className="block text-gray-700 font-medium mb-1"
                htmlFor="otp"
              >
                OTP
              </label>
              <input
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
                className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
                type="text"
                placeholder="Enter your OTP"
                required
              />
            </div>
            <button
              onClick={handleVerifyOtp}
              className="w-full mt-4 font-semibold flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Sign Up"}
              Verify
            </button>
            {err ? (
              <p className="text-red-500 text-center my-[10px]"> *{err} </p>
            ) : (
              <p></p>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="mb-6">
              <label
                className="block text-gray-700 font-medium mb-1"
                htmlFor="newPassword"
              >
                New Password
              </label>
              <input
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
                className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
                type="password"
                placeholder="Enter New Password"
                required
              />
            </div>
            <div className="mb-6">
              <label
                className="block text-gray-700 font-medium mb-1"
                htmlFor="confirmPassword"
              >
                confirm Password
              </label>
              <input
                onChange={(e) => setconfirmPassword(e.target.value)}
                value={confirmPassword}
                className="w-full border rounded-lg px-3 py-2 border-[#ddd] focus:outline-none focus:border-orange-500"
                type="password"
                placeholder="confirm your Password"
                required
              />
            </div>
            <button
              onClick={handleResetPassword}
              className="w-full mt-4 font-semibold flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Sign Up"}
              Reset Password
            </button>
            {err && (
              <p className="text-red-500 text-center my-[10px]"> *{err} </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
