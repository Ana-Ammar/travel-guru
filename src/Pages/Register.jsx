import { useContext, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router";
import AuthContext from "../Provider/AuthContext";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser, createUser } = useContext(AuthContext);

    const handleCreateUser = (e) => {
        e.preventDefault()
        createUser(email, password)
        .then(res => {
            setUser(res.user)
            console.log(res.user)
        })
        .catch(err => {
            console.log(err.code, err.message)
        })
    }

  return (
    <div className="max-w-sm mx-auto mt-8">
      <form 
      onSubmit={handleCreateUser}
      className="card w-full border border-gray-300 p-8">
        {/* Title */}
        <h1 className="text-2xl font-bold mb-6">Create an account</h1>

        {/* Name */}
        <div className="mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="login-input-field"
          />
        </div>

        {/* Photo URL */}
        <div className="mb-4">
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            placeholder="Enter your photo url"
            className="login-input-field"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="login-input-field"
          />
        </div>

        {/* Password */}
        <div className="relative mb-6">
          <input
            type={`${showPassword ? "text" : "password"}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="login-input-field"
          />
          <span
            type="button"
            className="absolute right-2 top-2 text-gray-600 hover:text-primary z-20"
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
        <button className="auth-form-btn">Create an account</button>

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
