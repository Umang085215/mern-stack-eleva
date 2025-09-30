import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { FaGoogle, FaFacebookF, FaTwitter } from "react-icons/fa";
import { useAuth } from "../auth/AuthContext";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setToken, setRole, setModules, setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setErrorMsg("");
    setSuccessMsg("");
    try {
      await schema.validate({ email, password }, { abortEarly: false });
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      setToken(data.token);
      setRole(data.role);
      setModules(data.modules || []);
      setUser(data.user || null);

      if (data.role === "superadmin") navigate("/admin/super-dashboard");
      else if (data.modules.includes("dashboard")) navigate("/dashboard");
      else navigate("/unauthorized");
    } catch (validationErrors) {
      const newErrors = {};
      validationErrors.inner?.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[url('/images/login1.svg')] bg-cover bg-center before:content-[''] before:absolute before:inset-0 before:bg-black/20">
      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 sm:p-10 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2 sm:mb-0">
            Login
          </h2>
          <Link to="/" className="text-primary hover:underline text-sm">
            Don’t have an account?
          </Link>
        </div>

        {/* API Error */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 border border-red-300 text-sm text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="text"
              name="email"
              placeholder="Email"
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary focus:outline-none transition ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300 dark:border-gray-600"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary focus:outline-none transition ${
                errors.password
                  ? "border-red-500"
                  : "border-gray-300 dark:border-gray-600"
              }`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-primary" />
              Keep me signed in
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-light_primary text-white font-semibold py-3 rounded-lg transition"
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="flex items-center justify-center my-5 text-gray-400 text-sm">
            <span className="border-b w-1/3"></span>
            <span className="px-2">or login with</span>
            <span className="border-b w-1/3"></span>
          </div>

          {/* Social Login */}
          <div className="flex justify-center gap-4">
            <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 hover:bg-gray-100 transition">
              <FaGoogle className="text-red-500 text-lg" />
            </button>
            <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 hover:bg-gray-100 transition">
              <FaFacebookF className="text-blue-600 text-lg" />
            </button>
            <button className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 hover:bg-gray-100 transition">
              <FaTwitter className="text-sky-500 text-lg" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
