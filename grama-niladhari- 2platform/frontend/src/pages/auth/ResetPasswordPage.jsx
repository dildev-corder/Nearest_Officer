import React, { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient.js";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState("method");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resetMethod, setResetMethod] = useState(null);
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axiosClient.post("/api/auth/forgot-password", {
        email,
        phone,
        // Send selected channel so backend can execute matching delivery path.
        resetMethod
      });

      setSuccess(
        `Reset token sent via ${resetMethod === "email" ? "email" : "SMS"}. Check your ${
          resetMethod === "email" ? "email" : "phone"
        } for the verification code.`
      );
      setStep("verify");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to send reset token. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndReset = async (e) => {
    e.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await axiosClient.post("/api/auth/reset-password", {
        email,
        resetToken: verificationCode,
        newPassword
      });

      setSuccess("Password reset successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to reset password. Please check the verification code."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="w-full max-w-md relative z-10">
        <div className="bg-gradient-to-br from-emerald-800/40 to-teal-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="text-6xl mb-4">🔐</div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-200 to-teal-200 text-transparent bg-clip-text">
              Reset Password
            </h1>
          </div>

          {/* Step 1: Choose Method */}
          {step === "method" && (
            <div className="space-y-6">
              <p className="text-white/70 text-center mb-8">
                How would you like to verify your identity?
              </p>

              <form onSubmit={handleRequestReset} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-white font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-white font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    required
                  />
                </div>

                {/* Method Selection */}
                <div className="space-y-3">
                  <p className="text-white font-semibold text-sm">Choose verification method:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setResetMethod("email")}
                      className={`py-3 px-4 rounded-lg font-semibold transition ${
                        resetMethod === "email"
                          ? "bg-emerald-500 text-white border-2 border-emerald-400"
                          : "bg-emerald-900/30 border-2 border-white/20 text-white hover:bg-emerald-900/50"
                      }`}
                    >
                      📧 Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setResetMethod("phone")}
                      className={`py-3 px-4 rounded-lg font-semibold transition ${
                        resetMethod === "phone"
                          ? "bg-teal-500 text-white border-2 border-teal-400"
                          : "bg-emerald-900/30 border-2 border-white/20 text-white hover:bg-emerald-900/50"
                      }`}
                    >
                      📱 SMS
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/20 border border-red-400/50 rounded-lg p-3 text-red-200 text-sm">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || !resetMethod}
                  className="w-full bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-900 font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  {loading ? "Sending Token..." : "Send Verification Code"}
                </button>
              </form>
            </div>
          )}

          {/* Step 2: Verify and Reset */}
          {step === "verify" && (
            <div className="space-y-6">
              <p className="text-white/70 text-center mb-8">
                Check your {resetMethod === "email" ? "email" : "phone"} for the verification code
              </p>

              <form onSubmit={handleVerifyAndReset} className="space-y-6">
                {/* Verification Code */}
                <div>
                  <label className="block text-white font-semibold mb-2">Verification Code</label>
                  <input
                    type="text"
                    className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="Enter the code sent to you"
                    required
                  />
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-white font-semibold mb-2">New Password</label>
                  <input
                    type="password"
                    className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    required
                    minLength={6}
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-white font-semibold mb-2">Confirm Password</label>
                  <input
                    type="password"
                    className="w-full bg-emerald-900/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    required
                    minLength={6}
                  />
                </div>

                {/* Success Message */}
                {success && (
                  <div className="bg-green-500/20 border border-green-400/50 rounded-lg p-3 text-green-200 text-sm">
                    ✓ {success}
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/20 border border-red-400/50 rounded-lg p-3 text-red-200 text-sm">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-900 font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>

                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => setStep("method")}
                  className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3 px-6 rounded-full transition duration-300"
                >
                  Back
                </button>
              </form>
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-white/10 pt-6 mt-8 text-center">
            <p className="text-white/80 text-sm">
              Remember your password?{" "}
              <Link to="/login" className="text-teal-300 hover:text-teal-200 font-semibold transition">
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;

