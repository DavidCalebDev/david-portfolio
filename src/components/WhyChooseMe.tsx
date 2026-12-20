"use client";

import { motion } from "framer-motion";

const reasons = [
    "Fast delivery (24–72 hours)",
    "Clean modern design",
    "Affordable pricing",
    "Mobile-friendly"
];

export default function WhyChooseMe() {
    return (
        <section className="bg-surface border-y border-[var(--line)] py-24 px-6 lg:px-24 overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1 space-y-8">
                    <div>
                        <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">Why Choose Me</p>
                        <h2 className="text-3xl md:text-5xl font-display font-bold">Value Driven Designs</h2>
                    </div>

                    <ul className="space-y-4">
                        {reasons.map((reason, idx) => (
                            <motion.li
                                key={reason}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex items-center space-x-4 text-lg"
                            >
                                <svg className="w-5 h-5 text-accent-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span>{reason}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 relative"
                >
                    <div className="aspect-square glass shadow-glow rounded-2xl p-8 flex items-center justify-center">
                        <div className="text-center space-y-4">
                            <h3 className="text-3xl font-display font-bold bg-text-gradient bg-clip-text text-transparent">Let&apos;s build trust.</h3>
                            <p className="text-muted">Professional branding directly translates to customer confidence.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
