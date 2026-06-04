"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import React from "react";

export default function Signup() {
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const email = formData.get("email");
    const password = formData.get("password");

    try {
      await axios.post("/api/auth/signup", {
        email,
        password,
      });

      toast.success("Account created! Check your email.");
      router.push("/auth/login");
    } catch (err) {
      toast.error("Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <form onSubmit={handleSignup} className="p-10 bg-base-100 rounded-xl shadow-md w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center">Create Account</h1>

        <input
          name="email"
          placeholder="Email"
          className="input input-bordered w-full"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="input input-bordered w-full"
        />

        <button className="btn btn-primary w-full transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-95">
          Sign Up
        </button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <a href="/auth/login" className="text-blue-500">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}