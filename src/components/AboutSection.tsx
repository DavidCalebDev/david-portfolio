"use client";

import { motion } from "framer-motion";

type AboutProps = {
    bio: string;
    mission: string;
};

const IconWrap = ({ children }: { children: React.ReactNode }) => (
    <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">{children}</span>
);

const icons: Record<string, React.ReactNode> = {
    "Next.js": (
        <IconWrap>
            <svg viewBox="0 0 180 180" className="w-full h-full">
                <mask id="nextMask" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x={0} y={0} width={180} height={180}>
                    <circle cx={90} cy={90} r={90} fill="black" />
                </mask>
                <g mask="url(#nextMask)">
                    <circle cx={90} cy={90} r={90} fill="currentColor" />
                    <path d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 94.995a90.1 90.1 0 0 0 9.509-6.859Z" fill="var(--background)" />
                    <rect x={115} y={54} width={12} height={72} fill="var(--background)" />
                </g>
            </svg>
        </IconWrap>
    ),
    "React": (
        <IconWrap>
            <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-full h-full">
                <circle cx={0} cy={0} r={2.05} fill="currentColor" />
                <g stroke="currentColor" strokeWidth={1} fill="none">
                    <ellipse rx={11} ry={4.2} />
                    <ellipse rx={11} ry={4.2} transform="rotate(60)" />
                    <ellipse rx={11} ry={4.2} transform="rotate(120)" />
                </g>
            </svg>
        </IconWrap>
    ),
    "TypeScript": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full">
                <rect width={24} height={24} rx={4} fill="currentColor" />
                <path d="M13.5 9.5h5.3v1.7h-1.8v7.2h-1.9v-7.2h-1.6zM9.6 18.6c-.9 0-1.6-.2-2.2-.6-.6-.4-1-1-1.2-1.7l1.6-.9c.2.7.7 1.1 1.5 1.1.4 0 .7-.1.9-.3.2-.2.3-.4.3-.7 0-.3-.1-.6-.4-.8-.2-.2-.6-.4-1.1-.6l-.6-.2c-.7-.3-1.3-.6-1.6-1-.4-.4-.6-.9-.6-1.6 0-.5.1-.9.4-1.3.2-.4.6-.7 1-.9.4-.2.9-.3 1.5-.3.8 0 1.4.2 1.9.5.5.3.8.8 1 1.4l-1.5.9c-.1-.3-.3-.6-.5-.7-.2-.2-.5-.3-.9-.3-.3 0-.6.1-.8.2-.2.1-.3.3-.3.6 0 .2.1.4.3.6.2.2.5.3.9.5l.6.2c.7.3 1.3.6 1.7 1 .4.4.6.9.6 1.6 0 .5-.1 1-.4 1.4-.3.4-.6.7-1.1.9-.5.3-1 .4-1.6.4z" fill="var(--background)" />
            </svg>
        </IconWrap>
    ),
    "Tailwind CSS": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
                <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12z" />
            </svg>
        </IconWrap>
    ),
    "Figma": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full">
                <path fill="#F24E1E" d="M8 0h4v8H8a4 4 0 1 1 0-8z" />
                <path fill="#A259FF" d="M12 0h4a4 4 0 1 1 0 8h-4V0z" />
                <path fill="#1ABCFE" d="M16 8a4 4 0 1 1-4 4V8h4z" />
                <path fill="#0ACF83" d="M8 8h4v4a4 4 0 1 1-4-4z" />
                <path fill="#FF7262" d="M8 16a4 4 0 1 1 4-4H8v4z" />
            </svg>
        </IconWrap>
    ),
    "Photoshop": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
                <rect width={24} height={24} rx={4} />
                <text x={12} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--background)">Ps</text>
            </svg>
        </IconWrap>
    ),
    "Illustrator": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
                <rect width={24} height={24} rx={4} />
                <text x={12} y={16} textAnchor="middle" fontSize={9} fontWeight={700} fill="var(--background)">Ai</text>
            </svg>
        </IconWrap>
    ),
    "Brand Identity": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <circle cx={12} cy={12} r={9} />
                <circle cx={12} cy={12} r={4.5} />
                <circle cx={12} cy={12} r={1} fill="currentColor" />
            </svg>
        </IconWrap>
    ),
    "Content Creation": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6.586-6.586a2 2 0 012.828 0l.172.172a2 2 0 010 2.828L12 14l-4 1 1-4z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 19h14" />
            </svg>
        </IconWrap>
    ),
    "Social Media": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <circle cx={6} cy={12} r={2.5} />
                <circle cx={18} cy={6} r={2.5} />
                <circle cx={18} cy={18} r={2.5} />
                <path strokeLinecap="round" d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
            </svg>
        </IconWrap>
    ),
    "CapCut": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l16 10M20 7L4 17" />
                <circle cx={5.5} cy={6} r={1.6} fill="currentColor" stroke="none" />
                <circle cx={5.5} cy={18} r={1.6} fill="currentColor" stroke="none" />
            </svg>
        </IconWrap>
    ),
    "AI Tools": (
        <IconWrap>
            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.4-6.4l-2.1 2.1M9.1 14.9l-2.1 2.1m0-12.6l2.1 2.1m7.3 7.3l2.1 2.1" />
                <circle cx={12} cy={12} r={3} />
            </svg>
        </IconWrap>
    ),
};

const skillGroups = [
    { label: "Development", skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { label: "Design", skills: ["Figma", "Photoshop", "Illustrator", "Brand Identity"] },
    { label: "Creative", skills: ["Content Creation", "Social Media", "CapCut", "AI Tools"] },
];

export default function AboutSection({ about }: { about: AboutProps }) {
    return (
        <section id="about" className="py-24 px-6 lg:px-24 bg-background">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">Who I Am</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">About Me</h2>
                    <p className="text-muted leading-relaxed mb-6">{about.bio}</p>
                    <p className="italic leading-relaxed border-l-2 border-accent-violet pl-5 text-foreground/90">
                        {about.mission}
                    </p>
                    <a
                        href="/resume"
                        className="inline-flex items-center gap-2 mt-8 glass px-6 py-3 rounded-xl font-display font-semibold hover:border-accent-violet transition-colors"
                    >
                        View Full Resume
                    </a>
                </motion.div>

                <div className="space-y-8">
                    <p className="text-muted font-display tracking-widest uppercase text-sm">Skills &amp; Expertise</p>
                    {skillGroups.map((group, gIdx) => (
                        <motion.div
                            key={group.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: gIdx * 0.1 }}
                        >
                            <h3 className="text-xs font-display font-semibold tracking-widest uppercase text-muted mb-3">
                                {group.label}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="glass pl-2.5 pr-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 text-foreground hover:border-accent-violet hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                                    >
                                        {icons[skill]}
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
