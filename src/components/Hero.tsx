"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";

import AboutModal from "./AboutModal";
import MagneticButton from "./MagneticButton";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type SettingsProps = {
    name: string;
    headline: string;
    subtext: string;
    profileImage: string;
    whatsappNumber?: string;
    contactEmail?: string | null;
    githubUrl?: string | null;
    linkedinUrl?: string | null;
    statYears?: string;
    statYearsLabel?: string;
    statProjects?: string;
    statProjectsLabel?: string;
    statReach?: string;
    statReachLabel?: string;
    statDedication?: string;
    statDedicationLabel?: string;
};

type AboutProps = {
    bio: string;
    mission: string;
};

const stats = (settings: SettingsProps) => [
    { value: settings.statYears || "3+", label: settings.statYearsLabel || "Years Experience" },
    { value: settings.statProjects || "20+", label: settings.statProjectsLabel || "Projects Completed" },
    { value: settings.statReach || "10K+", label: settings.statReachLabel || "Total Reach" },
    { value: settings.statDedication || "100%", label: settings.statDedicationLabel || "Dedication" },
];

export default function Hero({ settings, aboutSettings }: { settings: SettingsProps; aboutSettings?: AboutProps }) {
    return (
        <section className="relative min-h-screen bg-background overflow-hidden flex flex-col justify-center px-6 py-28 lg:px-24">
            <HeroScene />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
                <div className="flex-1 space-y-6 max-w-2xl">
                    <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs tracking-wide text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                        Available for new projects
                    </div>

                    <h1 className="font-serif font-semibold text-5xl md:text-7xl tracking-tight leading-[1.08] flex flex-wrap gap-x-[0.22em] gap-y-1">
                        {settings.name.split(" ").map((word, idx) => (
                            <span key={idx} className="overflow-hidden inline-flex pb-2">
                                <motion.span
                                    initial={{ y: "120%", opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
                                    className="inline-block bg-text-gradient bg-clip-text text-transparent"
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="text-muted text-base md:text-lg max-w-lg leading-relaxed"
                    >
                        {settings.headline}
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="text-sm text-muted/80 max-w-md"
                    >
                        {settings.subtext}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="flex flex-wrap items-center gap-4 pt-4"
                    >
                        <MagneticButton>
                            <a href="#work" className="inline-flex items-center gap-2 bg-accent-gradient text-background px-8 py-4 rounded-xl font-display font-semibold shadow-glow hover:scale-[1.03] transition-transform">
                                View My Work
                            </a>
                        </MagneticButton>
                        {aboutSettings ? (
                            <AboutModal about={aboutSettings} />
                        ) : (
                            settings.contactEmail && (
                                <a href={`mailto:${settings.contactEmail}`} className="inline-flex items-center gap-2 glass px-8 py-4 rounded-xl font-display font-semibold hover:border-accent-violet transition-colors">
                                    About Me
                                </a>
                            )
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex gap-5 pt-2"
                    >
                        {settings.githubUrl && (
                            <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors">
                                <span className="sr-only">GitHub</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </a>
                        )}
                        {settings.linkedinUrl && (
                            <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                                </svg>
                            </a>
                        )}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex-shrink-0"
                >
                    <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-80 md:h-[26rem] lg:w-96 lg:h-[30rem] rounded-3xl overflow-hidden glass shadow-glow">
                        <Image
                            src={settings.profileImage}
                            alt={`${settings.name} - Profile`}
                            fill
                            className="object-cover object-top"
                            priority
                            sizes="(max-width: 640px) 224px, (max-width: 1024px) 320px, 384px"
                        />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="relative z-10 mt-20 glass rounded-2xl grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--line)]"
            >
                {stats(settings).map((stat) => (
                    <div key={stat.label} className="px-4 py-6 text-center">
                        <div className="font-display font-bold text-2xl md:text-3xl bg-text-gradient bg-clip-text text-transparent">
                            {stat.value}
                        </div>
                        <div className="text-xs md:text-sm text-muted mt-1">{stat.label}</div>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
