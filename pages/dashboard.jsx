import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Dashboard() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    const storedRole = localStorage.getItem("role");

    if (!storedUser) {
      router.push("/login");
    } else {
      setUsername(storedUser);
      setRole(storedRole);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ── Navbar ── */}
      <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-600">MyApp</h1>

        <div className="flex items-center gap-4">
          {/* 👤 Username visible in navbar */}
          <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5">
            <span className="text-blue-500 text-lg">👤</span>
            <span className="text-sm font-semibold text-blue-700">{username}</span>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="max-w-3xl mx-auto mt-12 px-4 space-y-8">

        {/* Welcome Card */}
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

          {/* Avatar Circle */}
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-5">
            <span className="text-5xl">👤</span>
          </div>

          {/* ✅ Welcome + Username clearly visible */}
          <h2 className="text-4xl font-bold text-gray-800">
            Welcome,{" "}
            <span className="text-blue-600 underline underline-offset-4">
              {username}
            </span>
            !
          </h2>

          <p className="text-gray-400 mt-3 text-sm">
            {role ? `Role: ${role}` : "You are successfully logged in"}
          </p>

          {/* Username Badge */}
          <div className="mt-5 inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium px-5 py-2 rounded-full">
            <span>🪪</span>
            <span>Logged in as: <strong>{username}</strong></span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-md transition">
            <p className="text-4xl font-bold text-blue-600">12</p>
            <p className="text-gray-500 text-sm mt-2">Projects</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-md transition">
            <p className="text-4xl font-bold text-green-500">5</p>
            <p className="text-gray-500 text-sm mt-2">Tasks Done</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-md transition">
            <p className="text-4xl font-bold text-purple-500">3</p>
            <p className="text-gray-500 text-sm mt-2">Notifications</p>
          </div>
        </div>

        {/* Logout Button Bottom */}
        <div className="text-center pb-10">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-xl transition shadow"
          >
            🚪 Logout
          </button>
        </div>

      </main>
    </div>
  );
}