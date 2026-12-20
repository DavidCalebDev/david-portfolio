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
        <section className="py-24 px-6 lg:px-24 bg-background transition-colors duration-500">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">Workflow</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold">How I Work</h2>
                </div>

                <div className="space-y-12 relative border-l border-[var(--line)] ml-4 md:ml-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute w-5 h-5 bg-accent-gradient rounded-full -left-[11px] top-1 border-4 border-background shadow-glow"></div>

                            <h3 className="text-2xl font-display font-bold mb-2">
                                <span className="bg-text-gradient bg-clip-text text-transparent mr-2">0{idx + 1}.</span> {step.title}
                            </h3>
                            <p className="text-muted text-lg leading-relaxed max-w-2xl">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
