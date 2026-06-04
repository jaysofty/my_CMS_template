"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import React, { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    try {
      const res = await axios.post("/api/auth/login", {
        email: (form.elements.namedItem("email") as HTMLInputElement).value,
        password: (form.elements.namedItem("password") as HTMLInputElement)
          .value,
      });

      toast.success("Login successful");

      // ✅ Important fixes
      router.replace("/dashboard");
      router.refresh(); // forces re-check of auth state
    } catch (err) {
      console.log(err);
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-base-100 shadow-xl rounded-xl space-y-4 w-96"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

        <input
          name="email"
          placeholder="Email"
          className="input input-bordered w-full"
          disabled={loading}
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          className="input input-bordered w-full"
          disabled={loading}
        />

        <button className="btn btn-primary w-full transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-95" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="text-center text-sm">
          Don’t have an account?{" "}
          <span
            className="text-primary cursor-pointer"
            onClick={() => router.push("/auth/signup")}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
