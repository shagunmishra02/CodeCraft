import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, Key, CheckCircle, RefreshCw, Sparkles, BookOpen } from "lucide-react";

interface AuthWindowProps {
  onSuccess: (userProfile: any, token: string) => void;
}

export default function AuthWindow({ onSuccess }: AuthWindowProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  
  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Forgot/Reset state
  const [resetStep, setResetStep] = useState(1); // 1: request, 2: commit
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetMessage, setResetMessage] = useState<{ text: string; code?: string; link?: string } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";
      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      setSuccess(isLogin ? "Logged in successfully!" : "Account created successfully!");
      setTimeout(() => {
        onSuccess(data.user, data.token);
      }, 800);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResetMessage(null);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Email not registered");
      }

      setResetMessage({
        text: data.message,
        code: data.verificationCode,
        link: data.resetLink,
      });
      setResetStep(2);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Password reset failed");
      }

      setSuccess("Password updated! You can now log in.");
      setTimeout(() => {
        setIsForgotPassword(false);
        setResetStep(1);
        setIsLogin(true);
        setPassword("");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth_container" className="flex items-center justify-center min-h-[85vh] px-4 py-8 bg-[#0A0A0B]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md overflow-hidden bg-[#161618] shadow-2xl rounded-3xl border border-white/10"
      >
        {/* Banner */}
        <div className="relative p-8 text-center text-white bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-850">
          <div className="absolute inset-0 bg-grid-white/10 opacity-20"></div>
          <div className="relative flex justify-center mb-3">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-black tracking-tight uppercase">CODECRAFT</h1>
          <p className="mt-1 text-[10px] text-blue-200 font-extrabold tracking-widest leading-none">
            AI-POWERED PLATFORM FOR ENGINEERS
          </p>
        </div>

        {/* Content Body */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {isForgotPassword ? (
              /* Forgot password Flow */
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-xl font-bold text-white mb-2">Reset Password</h2>
                <p className="text-white/60 text-xs mb-6">
                  {resetStep === 1 
                    ? "Enter your academic email to retrieve custom simulation reset credentials."
                    : "Confirm your simulation code below to commit your new password securely."}
                </p>

                {error && (
                  <div className="p-3 mb-4 bg-rose-500/10 text-rose-455 rounded-xl text-xs font-semibold border border-rose-500/20">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-3 mb-4 bg-emerald-500/10 text-emerald-400 rounded-xl text-xs font-semibold border border-emerald-500/20">
                    {success}
                  </div>
                )}

                {resetStep === 1 ? (
                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                        Student Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 w-4.5 h-4.5 text-white/40" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all font-medium placeholder-white/30"
                          placeholder="rahul@codecraft.edu"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-blue-650 hover:bg-blue-700 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md shadow-blue-500/20 disabled:opacity-55"
                    >
                      {loading ? "Discovering profile..." : "Generate Reset Link"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleResetPassword} className="space-y-4">
                    {resetMessage && (
                      <div className="p-4 mb-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl space-y-2">
                        <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                          <Sparkles className="w-4 h-4" />
                          <span>Simulation Link Generated</span>
                        </div>
                        <p className="text-xs text-white/70 leading-relaxed">
                          Your simulated reset PIN token is: <strong className="text-blue-300 select-all font-mono tracking-wider bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{resetMessage.code}</strong>
                        </p>
                        <div className="text-xs">
                          <a 
                            href="#copy-link" 
                            onClick={(e) => {
                              e.preventDefault();
                              navigator.clipboard.writeText(resetMessage.link || "");
                              alert("Link copied standard simulator URL!");
                            }}
                            className="text-blue-400 hover:underline font-semibold"
                          >
                            Copy standard callback reset URL
                          </a>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                        Enter Simulated PIN Token
                      </label>
                      <div className="relative">
                        <Key className="absolute left-3 top-3.5 w-4.5 h-4.5 text-white/40" />
                        <input
                          type="text"
                          required
                          value={resetCode}
                          onChange={(e) => setResetCode(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all font-mono placeholder-white/30"
                          placeholder="EX: 123456"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                        New Passcode Secure
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3.5 w-4.5 h-4.5 text-white/40" />
                        <input
                          type="password"
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all placeholder-white/30"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || resetCode !== resetMessage?.code}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md shadow-blue-500/20 disabled:opacity-55"
                    >
                      {loading ? "Re-encrypting..." : "Update Password"}
                    </button>
                    {resetCode !== resetMessage?.code && resetCode.length > 0 && (
                      <p className="text-center text-[10px] text-rose-500 font-semibold uppercase tracking-wider">PIN Code verification does not match</p>
                    )}
                  </form>
                )}

                <div className="mt-6 text-center">
                  <button
                    onClick={() => {
                      setIsForgotPassword(false);
                      setResetStep(1);
                      setError("");
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 font-bold"
                  >
                    Return to Login
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Login & Signup forms */
              <motion.div
                key={isLogin ? "login" : "signup"}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white">
                    {isLogin ? "Welcome Back Student" : "Register CodeCraft Account"}
                  </h2>
                  <p className="text-white/60 text-xs mt-1">
                    {isLogin ? "Enter your tech credentials to resume learning" : "Join top programmers tracking progress dynamically"}
                  </p>
                </div>

                {error && (
                  <div className="p-3 mb-4 bg-rose-500/10 text-rose-400 rounded-xl text-xs font-semibold border border-rose-500/20">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-3 mb-4 bg-emerald-500/10 text-emerald-450 rounded-xl text-xs font-semibold border border-emerald-500/20">
                    {success}
                  </div>
                )}

                <form onSubmit={handleAuth} className="space-y-4">
                  {!isLogin && (
                    <div>
                      <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1.5">
                        Student Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all placeholder-white/30"
                          placeholder="Rahul Sharma"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1.5">
                      Academic Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all placeholder-white/30"
                        placeholder="rahul.ds@codecraft.edu"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest">
                        Password Key
                      </label>
                      {isLogin && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsForgotPassword(true);
                            setError("");
                          }}
                          className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-transparent border-0 cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-5 h-5 text-white/40" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 outline-none rounded-xl text-white text-xs focus:border-blue-500 transition-all placeholder-white/305"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-lg shadow-blue-500/20 disabled:opacity-55"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Authenticating Student...
                      </span>
                    ) : isLogin ? (
                      "Sign In Securely"
                    ) : (
                      "Create Engineering Roster"
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center border-t border-white/10 pt-6">
                  <p className="text-white/50 text-xs">
                    {isLogin ? "New to CodeCraft study modules?" : "Already verified placement candidate?"}{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(!isLogin);
                        setError("");
                      }}
                      className="text-blue-440 hover:text-blue-300 font-extrabold bg-transparent border-0 cursor-pointer"
                    >
                      {isLogin ? "Create an account" : "Sign in here"}
                    </button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
