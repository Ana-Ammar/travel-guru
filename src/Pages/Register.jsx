import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="max-w-sm mx-auto mt-8">
      <form className="card w-full border border-gray-300 p-8">
        {/* Title */}
        <h1 className="text-2xl font-bold mb-6">Create an account</h1>

        {/* Name */}
        <div className="mb-4">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="login-input-field"
          />
        </div>

        {/* Photo URL */}
        <div className="mb-4">
          <input
            type="text"
            name="photo"
            placeholder="Enter your photo url"
            className="login-input-field"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="login-input-field"
          />
        </div>

        {/* Password */}
        <div className="relative mb-6">
          <input
            type={`${showPassword ? "text" : "password"}`}
            name="password"
            placeholder="Enter your password"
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

        {/* Sign Up Button */}
        <button className="btn w-full btn-primary hover:bg-primary/80 border-none text-black rounded-none">
          Create an account
        </button>

        {/* Signup Link */}
        <p className="text-center text-[16px] mt-4">
          Already have an account?{" "}
          <Link to="/auth" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
