/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, ShieldAlert, Sparkles, Mail, Lock, Phone, User as UserIcon, CheckCircle, Smartphone } from "lucide-react";
import { User, UserRole } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User, token: string) => void;
  initialTab?: "login" | "register";
}

export default function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
  initialTab = "login",
}: AuthModalProps) {
  const [activeTab, setActiveTab] = React.useState<"login" | "register" | "otp">(initialTab);
  const [role, setRole] = React.useState<UserRole>("buyer");

  // Registration states
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  // OTP Verification states
  const [otpCode, setOtpCode] = React.useState("");
  const [simulatedOtp, setSimulatedOtp] = React.useState("");
  const [tempUserId, setTempUserId] = React.useState("");

  // Error/Success state
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setActiveTab(initialTab);
    setError("");
    setSuccess("");
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  // Local state validation
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !phone || !password || !confirmPassword) {
      setError("Please fill out all mandatory input fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long for secure validation.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Phone format check (must be roughly 10 digits or start with +91)
    const phoneRegex = /^(\+91[\-\s]?)?[0-9]{10}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-]/g, ""))) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone, role }),
      });

      const data = await response.json();
      if (response.ok) {
        setSimulatedOtp(data.simulatedOtp);
        setTempUserId(data.userId);
        setSuccess(data.message);
        setActiveTab("otp"); // Switch to OTP verification
      } else {
        setError(data.error || "Failed to register user.");
      }
    } catch (err: any) {
      setError("Network connection failure. Please retry later.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!otpCode || otpCode.length !== 6) {
      setError("Please enter the complete 6-digit OTP code.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: tempUserId, otp: otpCode }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess("Registration verified!");
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
          onClose();
        }, 1000);
      } else {
        setError(data.error || "Incorrect OTP code. Please check and try again.");
      }
    } catch (err: any) {
      setError("Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const triggerQuickLogin = async (emailVal: string, passwordVal: string) => {
    setError("");
    setSuccess("");
    setLoading(true);
    setEmail(emailVal);
    setPassword(passwordVal);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailVal, password: passwordVal }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess("Signed in as " + data.user.name + " (" + data.user.role + ")!");
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
          onClose();
        }, 1000);
      } else {
        setError(data.error || "Failed to login. Please verify credentials.");
      }
    } catch (err) {
      setError("Login network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Please input both email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess("Signed in successfully!");
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
          onClose();
        }, 1000);
      } else {
        setError(data.error || "Failed to login. Please verify credentials.");
      }
    } catch (err) {
      setError("Login network error.");
    } finally {
      setLoading(false);
    }
  };

  // Google Single-Sign-On OAuth Simulation
  const handleGoogleOAuth = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Create random buyer details from Google payload simulation
      const response = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "googleuser@gmail.com",
          name: "Saurabh Maurya (Google)",
          image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess("Google Sign-In successful!");
        setTimeout(() => {
          onLoginSuccess(data.user, data.token);
          onClose();
        }, 1000);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Google OAuth failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center border-b border-slate-800">
          <div>
            <h3 className="font-display font-bold text-base">Shaurya estates</h3>
            <p className="text-[10px] text-slate-400">Secure Authentication Platform</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Body */}
        <div className="p-6">
          {/* Alerts */}
          {error && (
            <div className="mb-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 p-3 rounded-xl text-xs flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-3 rounded-xl text-xs flex items-start gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Login / Register Tab Selectors */}
          {activeTab !== "otp" && (
            <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6 pb-1">
              <button
                onClick={() => {
                  setActiveTab("login");
                  setError("");
                }}
                className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTab === "login"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setActiveTab("register");
                  setError("");
                }}
                className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTab === "register"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white"
                }`}
              >
                Register Account
              </button>
            </div>
          )}

          {/* Tab 1: LOGIN */}
          {activeTab === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="name@shaurya.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Security Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer shadow-md"
              >
                {loading ? "Verifying..." : "Secure Sign In"}
              </button>

              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-4 space-y-2">
                <span className="block text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  ⚡ Interactive Quick-Login Presets
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => triggerQuickLogin("admin@shaurya.com", "AdminPassword123")}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-500/5 hover:bg-amber-500/10 hover:border-amber-400 transition-all cursor-pointer group"
                  >
                    <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                      Admin
                    </span>
                    <span className="text-[8px] text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                      Full Control
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerQuickLogin("agent@shaurya.com", "AgentPassword123")}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-blue-200/60 dark:border-blue-900/40 bg-blue-500/5 hover:bg-blue-500/10 hover:border-blue-400 transition-all cursor-pointer group"
                  >
                    <span className="text-[10px] font-extrabold text-[#3B82F6] dark:text-blue-400 uppercase tracking-wider">
                      Agent
                    </span>
                    <span className="text-[8px] text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                      List & Sell
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerQuickLogin("buyer@shaurya.com", "BuyerPassword123")}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-emerald-200/60 dark:border-emerald-900/40 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-400 transition-all cursor-pointer group"
                  >
                    <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      Buyer
                    </span>
                    <span className="text-[8px] text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                      Browse & Buy
                    </span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Tab 2: REGISTER */}
          {activeTab === "register" && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              {/* Name */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g., Saurabh Maurya"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Phone / Mobile Number (For SMS OTP)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="9012345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Account Purpose
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole("buyer")}
                    className={`py-2 text-xs font-semibold rounded-xl border cursor-pointer ${
                      role === "buyer"
                        ? "bg-blue-50 dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    🏠 Buy/Rent Properties
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("agent")}
                    className={`py-2 text-xs font-semibold rounded-xl border cursor-pointer ${
                      role === "agent"
                        ? "bg-blue-50 dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    💼 Agent Seller
                  </button>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Create Security Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer mt-2"
              >
                {loading ? "Registering..." : "Create New Account"}
              </button>
            </form>
          )}

          {/* Tab 3: VERIFY SMS OTP */}
          {activeTab === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center space-y-2">
                <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">Multi-Factor OTP Verification</h4>
                <p className="text-xs text-slate-500 px-4">
                  For your secure data protection, we have dispatched a verification code.
                </p>
                {simulatedOtp && (
                  <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 p-2.5 rounded-lg text-xs font-mono font-bold text-amber-700 dark:text-amber-400 inline-block">
                    🔐 Simulating OTP SMS Receipt: {simulatedOtp}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 text-center">
                  Enter 6-Digit OTP Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="000000"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-40 mx-auto block bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 text-center text-lg font-mono font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
              >
                {loading ? "Verifying OTP..." : "Verify Code & Sign In"}
              </button>
            </form>
          )}

          {/* Third Party Google OAuth Integration */}
          {activeTab !== "otp" && (
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="relative flex justify-center text-xs">
                <span className="bg-white dark:bg-slate-900 px-2 text-slate-400 uppercase font-semibold text-[10px]">
                  Or Login with Third-Party
                </span>
              </div>

              <button
                type="button"
                onClick={handleGoogleOAuth}
                className="w-full flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                {/* Google Colorful Icon */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google OAuth</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
