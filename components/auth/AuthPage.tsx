'use client'

import { FcGoogle } from "react-icons/fc";
import useLogin from "@/hooks/authhooks/use-login";

export default function AuthPage() {
  const {
    email,
    password,
    onChange,
    onSubmit,
    isLoading,
  } = useLogin();

  return (
    <div className="flex items-center min-h-screen w-full justify-center">
      <div className="max-w-md w-full bg-zinc-900 p-8 rounded-lg shadow-lg flex flex-col gap-6">

        <h1 className="text-3xl font-bold text-white text-center">
          Welcome to MySpotify
        </h1>

        {/* Google Login */}
        <button
          type="button"
          className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded font-semibold hover:bg-green-500 hover:text-white transition"
        >
          <FcGoogle size={20} />
          Login with Google
        </button>

        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <div className="flex-1 h-px bg-zinc-700" />
          <span>OR</span>
          <div className="flex-1 h-px bg-zinc-700" />
        </div>

        {/* FORM */}
        <form onSubmit={onSubmit} className="flex flex-col gap-4">

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={onChange}
            required
            className="bg-zinc-800 text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={onChange}
            required
            className="bg-zinc-800 text-white px-4 py-2 rounded placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="bg-green-500 text-white py-2 rounded font-semibold hover:bg-green-600 transition disabled:opacity-60"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <button
          type="button"
          className="bg-white text-black py-2 rounded font-semibold hover:bg-green-500 hover:text-white transition"
        >
          Sign Up
        </button>

        <p className="text-gray-400 text-sm text-center">
          By signing up, you agree to our{" "}
          <span className="text-white underline cursor-pointer">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-white underline cursor-pointer">
            Privacy Policy
          </span>.
        </p>
      </div>
    </div>
  );
}
