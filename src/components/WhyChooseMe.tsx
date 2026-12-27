"use client";

import { motion } from "framer-motion";

const reasons = [
    "Fast delivery (24 to 72 hours)",
    "Clean modern design",
    "Affordable pricing",
    "Mobile-friendly"
];

export default function WhyChooseMe() {
    return (
        <section className="bg-background border-y border-[var(--line)] py-24 px-6 lg:px-24 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <p className="text-muted font-sans font-semibold tracking-widest uppercase text-sm mb-2">Why Choose Me</p>
                <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-8">Value Driven Designs</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 mb-8">
                    {reasons.map((reason, idx) => (
                        <motion.div
                            key={reason}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="flex items-center gap-3 text-lg"
                        >
                            <svg className="w-5 h-5 text-accent-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            <span>{reason}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="border border-[var(--line)] rounded-xl px-6 py-5"
                >
                    <p className="text-foreground">
                        <span className="font-display font-bold">Let&apos;s build trust.</span>{" "}
                        <span className="text-muted">Professional branding directly translates to customer confidence.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
