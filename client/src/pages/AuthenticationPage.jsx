import { useState } from "react";
import { Lock, UserPlus, Mail, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import authApi from "../api/authApi";

export default function AuthenticationPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { setUser, setLoggedIn } = useAuth();

  const toggleForm = (e) => {
    e.preventDefault();
    setIsLogin(!isLogin);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const data = await authApi.login(email, password);
        setUser(data.user);
        setLoggedIn(true);
      } else {
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          setLoading(false);
          return;
        }
        const data = await authApi.register(name, email, password);
        setUser(data.user);
        setLoggedIn(true);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-md border border-gray-700/30 rounded-2xl p-8 shadow-2xl shadow-green-500/10">
        <div className="text-center mb-8">
          {isLogin ? (
            <Lock className="w-12 h-12 mx-auto mb-4 text-green-400" />
          ) : (
            <UserPlus className="w-12 h-12 mx-auto mb-4 text-green-400" />
          )}
          <h1 className="text-3xl font-bold text-gray-50">
            {isLogin ? "Secure Access" : "Create Account"}
          </h1>
          <p className="text-gray-400 mt-2">
            {isLogin
              ? "Enter your credentials to proceed"
              : "Get started with a new account"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name (only for signup) */}
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/70 focus:border-transparent"
              />
            </div>
          )}

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/70 focus:border-transparent"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/70 focus:border-transparent"
            />
          </div>

          {/* Confirm Password (only for signup) */}
          {!isLogin && (
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm password"
                className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-gray-700 rounded-lg placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/70 focus:border-transparent"
              />
            </div>
          )}

          {/* Error */}
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-medium bg-green-400 text-gray-900 hover:bg-green-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-green-500/40 transition-transform transform hover:scale-105"
          >
            {loading
              ? isLogin
                ? "Logging in..."
                : "Signing up..."
              : isLogin
              ? "Log In"
              : "Sign Up"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-400">
          {isLogin ? "Not a member?" : "Already have an account?"}
          <a
            href="#"
            onClick={toggleForm}
            className="ml-1 font-medium text-green-400 hover:text-green-300"
          >
            {isLogin ? "Sign up now" : "Log In"}
          </a>
        </p>
      </div>
    </div>
  );
}
