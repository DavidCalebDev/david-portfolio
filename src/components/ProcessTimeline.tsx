"use client";

import { motion } from "framer-motion";

type Step = {
    id: string;
    title: string;
    description: string;
    order: number;
};

export default function ProcessTimeline({ steps }: { steps: Step[] }) {
    if (!steps || steps.length === 0) return null;

    return (
        <section className="py-24 px-6 lg:px-24 bg-ink text-white">
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <p className="text-white/50 font-sans font-semibold tracking-widest uppercase text-sm mb-2">Workflow</p>
                    <h2 className="text-3xl md:text-5xl font-serif font-semibold">How I Work</h2>
                </div>

                <div className="space-y-12 relative border-l border-ink-line ml-4 md:ml-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute w-4 h-4 bg-accent-cyan rounded-full -left-[9px] top-1.5 border-2 border-ink"></div>

                            <h3 className="text-2xl font-display font-bold mb-2">
                                <span className="text-accent-cyan mr-2">0{idx + 1}.</span> {step.title}
                            </h3>
                            <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
