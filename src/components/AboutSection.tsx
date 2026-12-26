"use client";

import { motion } from "framer-motion";

type AboutProps = {
    bio: string;
    mission: string;
};

const Chip = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
    <span className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden" style={{ background: bg }}>
        {children}
    </span>
);

const icons: Record<string, React.ReactNode> = {
    "Next.js": (
        <Chip bg="#000000">
            <span className="text-white font-display font-bold text-xs">N</span>
        </Chip>
    ),
    "React": (
        <Chip bg="#0b1120">
            <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-4 h-4">
                <circle cx={0} cy={0} r={2.05} fill="#61DAFB" />
                <g stroke="#61DAFB" strokeWidth={1} fill="none">
                    <ellipse rx={11} ry={4.2} />
                    <ellipse rx={11} ry={4.2} transform="rotate(60)" />
                    <ellipse rx={11} ry={4.2} transform="rotate(120)" />
                </g>
            </svg>
        </Chip>
    ),
    "Tailwind CSS": (
        <Chip bg="#0b1120">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#38BDF8">
                <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12z" />
            </svg>
        </Chip>
    ),
    "TypeScript": (
        <Chip bg="#3178C6">
            <span className="text-white font-display font-bold text-[10px]">TS</span>
        </Chip>
    ),
    "Figma": (
        <Chip bg="#1e1e1e">
            <svg viewBox="0 0 24 24" className="w-4 h-4">
                <path fill="#F24E1E" d="M8 0h4v8H8a4 4 0 1 1 0-8z" />
                <path fill="#A259FF" d="M12 0h4a4 4 0 1 1 0 8h-4V0z" />
                <path fill="#1ABCFE" d="M16 8a4 4 0 1 1-4 4V8h4z" />
                <path fill="#0ACF83" d="M8 8h4v4a4 4 0 1 1-4-4z" />
                <path fill="#FF7262" d="M8 16a4 4 0 1 1 4-4H8v4z" />
            </svg>
        </Chip>
    ),
    "Photoshop": (
        <Chip bg="#001E36">
            <span className="text-[#31A8FF] font-display font-bold text-[10px]">Ps</span>
        </Chip>
    ),
    "Illustrator": (
        <Chip bg="#330000">
            <span className="text-[#FF9A00] font-display font-bold text-[10px]">Ai</span>
        </Chip>
    ),
    "CapCut": (
        <Chip bg="#000000">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#ffffff" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l16 10M20 7L4 17" />
            </svg>
        </Chip>
    ),
    "DaVinci Resolve": (
        <Chip bg="#1e1e1e">
            <svg viewBox="0 0 24 24" className="w-4 h-4">
                <circle cx={8} cy={12} r={6} fill="#ef4444" opacity={0.85} />
                <circle cx={14} cy={8} r={6} fill="#3b82f6" opacity={0.85} />
                <circle cx={14} cy={16} r={6} fill="#eab308" opacity={0.85} />
            </svg>
        </Chip>
    ),
    "AI Tools": (
        <Chip bg="#374151">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#ffffff" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.4-6.4l-2.1 2.1M9.1 14.9l-2.1 2.1m0-12.6l2.1 2.1m7.3 7.3l2.1 2.1" />
                <circle cx={12} cy={12} r={3} />
            </svg>
        </Chip>
    ),
};

const allSkills = ["Next.js", "React", "Tailwind CSS", "TypeScript", "Figma", "Photoshop", "CapCut", "DaVinci Resolve", "AI Tools"];

export default function AboutSection({ about }: { about: AboutProps }) {
    return (
        <section id="about" className="py-24 px-6 lg:px-24 bg-background">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                <motion.div
                    id="skills"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-8">Skills &amp; Expertise</h2>
                    <div className="flex flex-wrap gap-3">
                        {allSkills.map((skill) => (
                            <span
                                key={skill}
                                className="bg-ink-card text-white pl-2 pr-4 py-2 rounded-full text-sm font-display font-medium flex items-center gap-2 border border-ink-line hover:-translate-y-0.5 transition-transform duration-200 cursor-default"
                            >
                                {icons[skill]}
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-6">Who I Am</h2>
                    <p className="text-muted leading-relaxed mb-6">{about.bio}</p>
                    <ul className="space-y-2 mb-6">
                        {["Creative Thinker", "Problem Solver", "Team Player", "Always improving"].map((trait) => (
                            <li key={trait} className="flex items-center gap-2 text-foreground/90">
                                <svg className="w-5 h-5 text-accent-violet flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.7 7.7l-5.4 5.4a1 1 0 01-1.4 0l-2.6-2.6a1 1 0 111.4-1.4l1.9 1.9 4.7-4.7a1 1 0 111.4 1.4z" clipRule="evenodd" />
                                </svg>
                                {trait}
                            </li>
                        ))}
                    </ul>
                    <p className="italic leading-relaxed border-l-2 border-accent-violet pl-5 text-foreground/80 mb-6">
                        {about.mission}
                    </p>
                    <a
                        href="/resume"
                        className="inline-flex items-center gap-2 border border-accent-violet text-accent-violet px-6 py-3 rounded-full font-display font-semibold hover:bg-accent-violet hover:text-white transition-colors"
                    >
                        Learn More
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
