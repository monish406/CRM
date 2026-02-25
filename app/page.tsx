"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");  // ✅ renamed from email
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginUser({ username, password });  // ✅ now username exists in scope
      alert(res.message);

      // Redirect based on role
      router.push("/dashboard");

    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleLogin} className="p-6 shadow-lg rounded w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input
          type="text"                              // ✅ was "name" which is not a valid input type
          placeholder="Username"                   // ✅ renamed from "name"
          className="border p-2 w-full mb-3"
          value={username}                         // ✅ was pointing to email state
          onChange={(e) => setUsername(e.target.value)}  // ✅ updated setter
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"                            // ✅ added type="submit" so form submits properly
          className="bg-blue-600 text-white w-full p-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}