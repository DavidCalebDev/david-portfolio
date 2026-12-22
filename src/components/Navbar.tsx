"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#work" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar({ name = "David Caleb" }: { name?: string }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    const linkHref = (href: string) => (isHome ? href : `/${href}`);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "glass" : "bg-transparent"
                }`}
            style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
            <nav className="flex items-center justify-between px-6 lg:px-24 py-4 max-w-7xl mx-auto">
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-accent-gradient flex items-center justify-center text-white font-display font-bold text-sm shadow-glow flex-shrink-0">
                        {name.split(" ").map((w) => w[0]).join("")}
                    </span>
                    <span className="hidden sm:inline font-display font-bold text-lg tracking-tight">{name}</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {links.map((l) => (
                        <a key={l.href} href={linkHref(l.href)} className="text-sm text-muted hover:text-foreground transition-colors">
                            {l.label}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="md:hidden p-2 glass rounded-full"
                        aria-label="Open menu"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {mobileOpen && (
                    <div
                        className="fixed inset-0 z-50 bg-background md:hidden overflow-hidden"
                        style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 2rem)" }}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.3 }}
                            className="flex flex-col px-8 py-8 h-full"
                        >
                            <div className="flex justify-between items-center mb-14">
                                <span className="font-display font-bold text-lg">{name}</span>
                                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 glass rounded-full">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex flex-col gap-6">
                                {links.map((l, i) => (
                                    <motion.a
                                        key={l.href}
                                        href={linkHref(l.href)}
                                        onClick={() => setMobileOpen(false)}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + i * 0.06 }}
                                        className="font-display text-3xl font-semibold"
                                    >
                                        {l.label}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </header>
    );
}
