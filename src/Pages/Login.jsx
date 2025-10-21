import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { Link } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="max-w-sm mx-auto mt-4">
      <form className="card w-full border border-gray-300 p-8">
        {/* Title */}
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        {/* Username or Email */}
        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="login-input-field"
          />
        </div>

        {/* Password */}
        <div className="relative mb-2">
          <input
            type={`${showPassword ? "text" : "password"}`}
            name="password"
            placeholder="Password"
            className="login-input-field"
          />
          <span
            type="button"
            className="absolute right-2 top-2 text-gray-600 hover:text-orange-500 z-20"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={22} />
            ) : (
              <AiOutlineEye size={22} />
            )}
          </span>
        </div>

        {/* Remember Me + Forgot Password */}
        <div className="flex justify-between items-center mb-6 mt-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="checkbox checkbox-xs border-gray-400"
            />
            <span className="text-sm">Remember Me</span>
          </label>
          <Link className="text-sm text-primary hover:underline">
            Forgot Password
          </Link>
        </div>

        {/* Login Button */}
        <button className="btn w-full btn-primary hover:bg-primary/80 border-none text-black rounded-none">
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center text-[16px] mt-4">
          Don’t have an account?{" "}
          <Link to="/auth/register" className="text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </form>

      {/* Divider */}
      <div className="divider text-sm text-gray-400">Or</div>

      {/* Social Login Buttons */}
      <div className="space-y-3">
        <button className="btn w-full bg-white border border-gray-300 rounded-full hover:bg-gray-100 flex items-center justify-center gap-3">
          <FaFacebookF className="text-blue-600 text-lg" />
          Continue with Facebook
        </button>

        <button className="btn w-full bg-white border border-gray-300 rounded-full hover:bg-gray-100 flex items-center justify-center gap-3">
          <FaGoogle className="text-red-500 text-lg" />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
