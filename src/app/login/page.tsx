"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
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
                        <Logo className="h-10 w-auto mx-auto mb-5" />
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
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-background border border-[var(--line)] rounded-xl text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition"
                                placeholder="Enter your password"
                            />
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
