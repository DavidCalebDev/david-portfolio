"use client";

import { motion } from "framer-motion";

type AboutProps = {
    bio: string;
    mission: string;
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
                                        className="glass px-4 py-2 rounded-full text-sm font-medium hover:border-accent-violet hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                                    >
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
