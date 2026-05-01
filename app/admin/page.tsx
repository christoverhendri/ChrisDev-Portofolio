"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setError("Wrong password. Try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      {/* Radial glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 border border-[#D4AF37]/30 rounded-sm bg-[#D4AF37]/5 mb-6">
            <Lock size={20} className="text-[#D4AF37]" />
          </div>
          <h1 className="font-serif text-2xl text-white mb-1">Admin Access</h1>
          <p className="text-white/30 text-sm">ChrisDev Portfolio</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-[#111] border border-[#2a2a2a] text-white placeholder-white/20 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
              autoFocus
            />
          </div>

          {error && (
            <p className="text-red-400/80 text-xs text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4AF37] text-black font-medium text-sm tracking-wider py-3 rounded-sm hover:bg-[#C9A227] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Authenticating..." : "ACCESS DASHBOARD"}
          </button>
        </form>

        <p className="text-center mt-6">
          <a href="/" className="text-white/20 text-xs hover:text-white/40 transition-colors">
            ← Back to portfolio
          </a>
        </p>
      </div>
    </div>
  );
}
