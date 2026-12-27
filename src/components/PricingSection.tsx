"use client";
import { motion } from "framer-motion";

type Plan = {
    id: string;
    name: string;
    price: string;
    description?: string;
    features?: string[];
    isPopular?: boolean;
    ctaLabel?: string;
};

export default function PricingSection({ plans }: { plans: Plan[] }) {
    return (
        <section id="pricing" className="py-24 px-6 lg:px-24 bg-ink text-white">
            <div className="text-center mb-14">
                <p className="text-white/50 font-sans font-semibold tracking-widest uppercase text-sm mb-2">Pricing</p>
                <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-3">Pricing Packages</h2>
                <p className="text-white/60">Choose a plan that fits your business goals</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {plans.map((plan, i) => (
                    <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className={`relative rounded-2xl p-7 flex flex-col bg-ink-card border ${plan.isPopular ? "border-accent-violet shadow-[0_0_30px_-8px_rgba(22,114,251,0.5)] md:-translate-y-3" : "border-ink-line"}`}
                    >
                        {plan.isPopular && (
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-violet text-white text-xs font-display font-semibold px-3 py-1 rounded-full">
                                Popular
                            </span>
                        )}
                        <h3 className="font-display font-semibold text-lg text-white">{plan.name}</h3>
                        <div className="font-display font-bold text-4xl mt-3 mb-2 text-white">
                            {plan.price}
                        </div>
                        {plan.description && <p className="text-sm text-white/60 mb-5">{plan.description}</p>}

                        {plan.features && plan.features.length > 0 && (
                            <ul className="space-y-2.5 mb-7 flex-1">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-start gap-2 text-sm text-white/80">
                                        <svg className="w-4 h-4 mt-0.5 text-accent-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                        {f.replace(/\s*[–—]\s*/g, " to ")}
                                    </li>
                                ))}
                            </ul>
                        )}

                        <a
                            href="#contact"
                            className="text-center font-display font-semibold px-6 py-3 rounded-xl transition-transform hover:scale-[1.03] bg-accent-violet text-white"
                        >
                            {plan.ctaLabel || "Get Started"}
                        </a>
                    </motion.div>
                ))}
            </div>
            <p className="text-center text-xs text-white/40 mt-8">Prices may vary depending on project requirements.</p>
        </section>
    );
}
