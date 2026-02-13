import React from "react";
import img from "../assets/loginImg.png";
import { Link } from "react-router-dom";
function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Form Section */}
          <div className="flex-1 p-8 md:p-12">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Login</h1>
            <p className="text-gray-600 mb-8">
              Welcome back! Please login to your account
            </p>

            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
              <input
                type="password"
                placeholder="Enter Password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <a
                  href="#"
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Forgot Password?
                </a>
              </div>

              <button
                type="button"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 mt-6"
              >
                Login
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Sign Up
              </Link>
            </p>
          </div>

          {/* Image Section */}
          <div className="hidden md:flex flex-1 bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center pointer-events-none">
            <img
              src={img}
              className="w-full h-full object-contain scale-[2.1] -translate-x-40"
              alt="SignUp Illustration"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
