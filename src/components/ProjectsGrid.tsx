"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Project = {
    id: string;
    title: string;
    slug: string;
    description: string;
    client?: string | null;
    categories: string[];
    technologies: string[];
    liveUrl?: string | null;
    githubUrl?: string | null;
    thumbnailUrl?: string | null;
    isFeatured: boolean;
};

function TiltCard({ project, index }: { project: Project; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState("rotateX(0deg) rotateY(0deg)");

    function handleMove(e: React.MouseEvent<HTMLDivElement>) {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTransform(`rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`);
    }

    function handleLeave() {
        setTransform("rotateX(0deg) rotateY(0deg)");
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            style={{ perspective: "1000px" }}
        >
            <div
                ref={cardRef}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={{ transform, transformStyle: "preserve-3d", transition: "transform 0.15s ease-out" }}
                className="group relative rounded-2xl overflow-hidden glass hover:shadow-glow"
            >
                <div className="relative h-56 overflow-hidden" style={{ transform: "translateZ(20px)" }}>
                    {project.thumbnailUrl ? (
                        <Image
                            src={project.thumbnailUrl}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    ) : (
                        <div className="w-full h-full bg-accent-gradient opacity-20" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {project.isFeatured && (
                        <span className="absolute top-4 left-4 text-xs font-display font-semibold bg-accent-gradient text-background px-3 py-1 rounded-full">
                            Featured
                        </span>
                    )}
                </div>

                <div className="p-6 space-y-3" style={{ transform: "translateZ(30px)" }}>
                    <h3 className="font-display font-semibold text-lg">{project.title}</h3>
                    <p className="text-sm text-muted line-clamp-2">{project.description}</p>

                    {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                            {project.technologies.slice(0, 4).map((tech) => (
                                <span key={tech} className="text-xs px-2.5 py-1 rounded-full border border-[var(--line)] text-muted">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="flex items-center gap-4 pt-3">
                        <Link href={`/projects/${project.slug}`} className="text-sm font-display font-semibold text-accent-violet hover:underline">
                            Case Study →
                        </Link>
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors" aria-label="Live site">
                                Live Site
                            </a>
                        )}
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground transition-colors" aria-label="GitHub repository">
                                GitHub
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProjectsGrid({ initialProjects }: { initialProjects: Project[] }) {
    const [filter, setFilter] = useState("All");
    const categories = ["All", ...Array.from(new Set(initialProjects.flatMap((p) => p.categories)))];
    const filtered = filter === "All" ? initialProjects : initialProjects.filter((p) => p.categories.includes(filter));

    return (
        <div>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`text-sm font-display px-4 py-2 rounded-full border transition-colors ${filter === cat
                                ? "bg-accent-gradient text-background border-transparent"
                                : "border-[var(--line)] text-muted hover:text-foreground"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="text-center text-muted py-12">No projects in this category yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 lg:px-24">
                    {filtered.map((project, i) => (
                        <TiltCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            )}
        </div>
    );
}
