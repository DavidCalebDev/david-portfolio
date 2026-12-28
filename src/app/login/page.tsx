"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await signIn("credentials", {
            username,
            password,
            redirect: false, // Don't let NextAuth handle the redirect
        });

        setLoading(false);

        if (result?.error) {
            setError("Invalid username or password.");
        } else {
            // Manually redirect to /admin after successful login
            router.push("/admin");
            router.refresh();
        }
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-24 pb-12">
            <div className="w-full max-w-md">
                <div className="bg-surface border border-[var(--line)] rounded-2xl p-8 shadow-glow">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-serif font-semibold text-foreground mb-2">Admin Login</h1>
                        <p className="text-muted text-sm">Sign in to manage your portfolio</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-muted mb-2">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-background border border-[var(--line)] rounded-xl text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition"
                                placeholder="Enter your username"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-muted mb-2">
                                Password
                            </label>
                            <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full pl-4 pr-12 py-3 bg-background border border-[var(--line)] rounded-xl text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition"
                                placeholder="Enter your password"
                            />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-foreground"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                        <circle cx={12} cy={12} r={3} />
                                        {showPassword && <path strokeLinecap="round" d="M4 4l16 16" />}
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-accent-gradient text-white font-display font-semibold rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
