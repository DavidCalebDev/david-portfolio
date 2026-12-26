"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

type AboutProps = {
    bio: string;
    mission: string;
};

export default function AboutModal({ about }: { about: AboutProps }) {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const modalContent = (
        <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-surface text-foreground border border-[var(--line)] rounded-2xl p-8 max-w-2xl w-full relative shadow-glow overflow-y-auto max-h-[90vh]"
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                aria-label="Close"
                                className="absolute top-4 right-4 glass rounded-full p-2 hover:border-accent-violet transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <h2 className="text-3xl font-display font-bold mb-6 bg-text-gradient bg-clip-text text-transparent">About Me</h2>

                            <div className="space-y-6 text-muted leading-relaxed">
                                <div>
                                    <h3 className="text-sm tracking-widest uppercase text-muted mb-2 font-display font-semibold">My Background</h3>
                                    <p className="text-lg text-foreground/90">{about.bio}</p>
                                </div>

                                <div>
                                    <h3 className="text-sm tracking-widest uppercase text-accent-cyan mb-2 font-display font-semibold">The Mission</h3>
                                    <p className="text-lg italic border-l-2 border-accent-violet pl-4 py-1">{about.mission}</p>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-[var(--line)] flex justify-end">
                                <a
                                    href="/resume"
                                    className="inline-flex items-center gap-2 bg-accent-gradient text-background px-6 py-3 rounded-xl font-display font-semibold hover:scale-[1.03] transition-transform"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <span>View Full Resume</span>
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
        </AnimatePresence>
    );

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-2 glass px-8 py-4 rounded-xl font-display font-semibold hover:border-accent-violet transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>About Me</span>
            </button>

            {mounted && createPortal(modalContent, document.body)}
        </>
    );
}
