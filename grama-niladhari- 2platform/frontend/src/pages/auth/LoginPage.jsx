import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../security/AuthContext.jsx";
import axiosClient from "../../api/axiosClient.js";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex items-center justify-center p-4 relative overflow-hidden">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl w-full relative z-10">
        {/* Left Section - Illustration */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="text-center">
            {/* Logo */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl w-80 h-80 flex flex-col items-center justify-center mb-6 relative">
              <div className="text-8xl mb-4">🌳</div>
              <p className="bg-gradient-to-r from-emerald-600 to-teal-600 text-transparent bg-clip-text font-bold text-lg tracking-wide">Welcome nearest officer platform</p>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="flex flex-col justify-center">
          <div className="bg-gradient-to-br from-emerald-800/40 to-teal-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10">
            {/* Logo for mobile */}
            <div className="lg:hidden mb-8 text-center">
              <div className="text-6xl mb-4">🌳</div>
              <p className="text-emerald-300 font-bold text-xl mb-3 tracking-wide">Welcome nearest officer platform</p>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-200 to-teal-200 text-transparent bg-clip-text">GRAMA NILADHARI</h1>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Login</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username/Email Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Username</label>
                <input
                  type="email"
                  className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your username"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Password</label>
                <input
                  type="password"
                  className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link
                  to="/reset-password"
                  className="text-teal-300 hover:text-teal-200 text-sm font-medium transition"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-400/50 rounded-lg p-3 text-red-200 text-sm">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-900 font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 shadow-lg"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-8">
              <div className="flex-1 h-px bg-white/20"></div>
              <span className="text-white/60 text-sm">OR</span>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>

            {/* Register Link */}
            <div className="text-center mb-6">
              <p className="text-white/80 text-sm">
                Don't have an account?{" "}
                <Link to="/register" className="text-teal-300 hover:text-teal-200 font-semibold transition">
                  Register Now
                </Link>
              </p>
            </div>

            {/* Terms and Contact */}
            <div className="border-t border-white/10 pt-6 space-y-3">
              <div className="text-center">
                <a href="#" className="text-white/60 hover:text-white/80 text-xs font-medium transition">Terms and Services</a>
              </div>
              <div className="text-center">
                <p className="text-white/60 text-xs">Have a problem? Contact us at</p>
                <a href="mailto:admin@gn.local" className="text-teal-300 hover:text-teal-200 text-xs font-medium transition">admin@gn.local</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
