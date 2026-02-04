import { Mail, Lock, LogIn } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../APP/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    const role = email.includes("admin") ? "admin" : "user";

    dispatch(
      login({
        email,
        role,
      }),
    );

    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm rounded-2xl bg-neutral-900 p-6 shadow-lg"
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="mt-1 text-sm text-neutral-400">Login to continue</p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="mb-1 block text-sm text-neutral-400">Email</label>
          <div className="flex items-center rounded-lg bg-neutral-800 px-3">
            <Mail className="h-4 w-4 text-neutral-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="ml-2 w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-neutral-500"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="mb-1 block text-sm text-neutral-400">
            Password
          </label>
          <div className="flex items-center rounded-lg bg-neutral-800 px-3">
            <Lock className="h-4 w-4 text-neutral-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="ml-2 w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-neutral-500"
            />
          </div>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-500 py-2 text-sm font-semibold text-white transition hover:bg-pink-400"
        >
          <LogIn className="h-4 w-4" />
          Login
        </button>

        <p className="mt-6 text-center text-xs text-neutral-500">
          Demo login (no real auth)
        </p>
      </form>
    </div>
  );
};

export default Login;
