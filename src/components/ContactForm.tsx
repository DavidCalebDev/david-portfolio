"use client";

import { useState } from "react";
import { submitInquiry } from "@/actions/contact";
import { motion } from "framer-motion";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        const res = await submitInquiry(formData);

        if (res?.error) {
            setStatus("error");
            setMessage(res.error);
        } else {
            setStatus("success");
            setMessage("Message sent successfully! I will get back to you shortly.");
            (e.target as HTMLFormElement).reset();
        }
    }

    const inputClass =
        "w-full bg-surface border border-[var(--line)] rounded-lg p-3 text-foreground placeholder:text-muted/60 focus:border-accent-violet focus:outline-none transition-colors";

    return (
        <section className="bg-surface border-t border-[var(--line)] py-24 px-6 lg:px-24 transition-colors duration-500">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
                <div className="flex-1 space-y-6">
                    <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">Contact Me</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold">Let&apos;s start a project together</h2>
                    <p className="text-muted">
                        Fill out the form with the details of your project. I will review it and get back to you with a direct plan of action. No spam, just serious business.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 glass p-8 rounded-2xl shadow-glow"
                >
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                        <div>
                            <label htmlFor="cf-name" className="block text-sm font-medium text-muted mb-2">Name</label>
                            <input id="cf-name" name="name" required minLength={2} className={inputClass} placeholder="John Doe" />
                        </div>
                        <div>
                            <label htmlFor="cf-email" className="block text-sm font-medium text-muted mb-2">Email Address</label>
                            <input id="cf-email" type="email" name="email" required className={inputClass} placeholder="john@example.com" />
                        </div>
                        <div>
                            <label htmlFor="cf-message" className="block text-sm font-medium text-muted mb-2">Your Enquiry</label>
                            <textarea id="cf-message" name="message" required minLength={10} rows={4} className={inputClass} placeholder="I need a completely new branding strategy..."></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full bg-accent-gradient text-background font-display font-semibold py-3 rounded-lg transition-transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {status === "loading" ? "Sending..." : "Send Message"}
                        </button>

                        {status === "error" && <p className="text-red-400 text-sm mt-4 text-center">{message}</p>}
                        {status === "success" && <p className="text-accent-cyan text-sm mt-4 text-center">{message}</p>}
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
