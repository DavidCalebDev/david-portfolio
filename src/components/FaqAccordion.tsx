"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Faq = {
    id: string;
    question: string;
    answer: string;
};

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
    const [openId, setOpenId] = useState<string | null>(null);

    if (!faqs || faqs.length === 0) return null;

    return (
        <section className="py-24 px-6 lg:px-24 bg-background transition-colors duration-500">
            <div className="max-w-3xl mx-auto">
                <div className="mb-16">
                    <p className="text-muted font-sans font-semibold tracking-widest uppercase text-sm mb-2">Clarity</p>
                    <h2 className="text-3xl md:text-5xl font-serif font-semibold">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div key={faq.id} className="bg-ink-card text-white rounded-xl overflow-hidden border border-ink-line">
                            <button
                                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-white/5 transition-colors"
                                aria-expanded={openId === faq.id}
                            >
                                <span className="font-display font-semibold pr-4">{faq.question}</span>
                                <svg
                                    className={`w-5 h-5 text-white/60 flex-shrink-0 transform transition-transform duration-300 ${openId === faq.id ? "rotate-180" : ""}`}
                                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <AnimatePresence>
                                {openId === faq.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-ink-line">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
