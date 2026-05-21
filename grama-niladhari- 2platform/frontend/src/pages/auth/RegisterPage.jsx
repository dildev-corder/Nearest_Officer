import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../security/AuthContext.jsx";

const RegisterPage = () => {
  const { registerCitizen } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    phone: "",
    nic: "",
    address: ""
  });
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setLoading(true);
    try {
      await registerCitizen(form);
      navigate("/");
    } catch (err) {
      console.error("Registration error:", err);
      let errorMsg = "Registration failed";
      const newFieldErrors = {};
      
      // Extract field-specific errors
      if (err.response?.data?.errors) {
        const errors = err.response.data.errors;
        Object.entries(errors).forEach(([field, msg]) => {
          newFieldErrors[field] = msg;
        });
        errorMsg = Object.entries(errors)
          .map(([field, msg]) => `${field}: ${msg}`)
          .join(" | ");
      } else if (err.message) {
        errorMsg = err.message;
      } else if (err.response?.data?.message) {
        errorMsg = err.response.data.message;
      }
      
      setFieldErrors(newFieldErrors);
      setError(errorMsg);
      console.error("Field errors:", newFieldErrors);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-700 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-teal-700 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-emerald-600 rounded-full opacity-10 blur-3xl"></div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="bg-gradient-to-br from-emerald-800/40 to-teal-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10">
          {/* Logo for mobile */}
          <div className="mb-8 text-center">
            <div className="text-5xl mb-3">🌳</div>
            <h1 className="text-2xl font-bold text-white">GRAMA NILADHARI</h1>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 text-center">Register</h2>
          <p className="text-white/70 text-center mb-8">Join us as a citizen and access government services</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email and Password Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-white font-semibold mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  className={`w-full bg-emerald-900/50 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition ${
                    fieldErrors.email 
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" 
                      : "border-white/20 focus:border-emerald-400 focus:ring-emerald-400/20"
                  }`}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
                {fieldErrors.email && (
                  <p className="text-red-300 text-xs mt-1">⚠️ {fieldErrors.email}</p>
                )}
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Password</label>
                <input
                  name="password"
                  type="password"
                  className={`w-full bg-emerald-900/50 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition ${
                    fieldErrors.password 
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" 
                      : "border-white/20 focus:border-emerald-400 focus:ring-emerald-400/20"
                  }`}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                />
                {fieldErrors.password && (
                  <p className="text-red-300 text-xs mt-1">⚠️ {fieldErrors.password}</p>
                )}
              </div>
            </div>

            {/* Phone and NIC Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-white font-semibold mb-2">Phone Number</label>
                <input
                  name="phone"
                  type="tel"
                  className={`w-full bg-emerald-900/50 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition ${
                    fieldErrors.phone 
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" 
                      : "border-white/20 focus:border-emerald-400 focus:ring-emerald-400/20"
                  }`}
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                />
                {fieldErrors.phone && (
                  <p className="text-red-300 text-xs mt-1">⚠️ {fieldErrors.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">NIC Number</label>
                <input
                  name="nic"
                  type="text"
                  className={`w-full bg-emerald-900/50 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition ${
                    fieldErrors.nic 
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" 
                      : "border-white/20 focus:border-emerald-400 focus:ring-emerald-400/20"
                  }`}
                  value={form.nic}
                  onChange={handleChange}
                  placeholder="Your NIC number"
                  required
                />
                {fieldErrors.nic && (
                  <p className="text-red-300 text-xs mt-1">⚠️ {fieldErrors.nic}</p>
                )}
              </div>
            </div>

            {/* Address Field */}
            <div>
              <label className="block text-white font-semibold mb-2">Residential Address</label>
              <textarea
                name="address"
                className={`w-full bg-emerald-900/50 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition resize-none ${
                  fieldErrors.address 
                    ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" 
                    : "border-white/20 focus:border-emerald-400 focus:ring-emerald-400/20"
                }`}
                value={form.address}
                onChange={handleChange}
                placeholder="Your residential address"
                rows={3}
                required
              ></textarea>
              {fieldErrors.address && (
                <p className="text-red-300 text-xs mt-1">⚠️ {fieldErrors.address}</p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/30 border-2 border-red-400 rounded-lg p-4 text-red-100 text-sm">
                <p className="font-semibold mb-1">❌ Registration Error:</p>
                <p>{error}</p>
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-900 font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 shadow-lg"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-8">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="text-white/60 text-sm">OR</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* Login Link */}
          <div className="text-center mb-6">
            <p className="text-white/80 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-teal-300 hover:text-teal-200 font-semibold transition">
                Login Now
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
  );
};

export default RegisterPage;
