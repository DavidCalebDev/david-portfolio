import type { Metadata } from 'next';
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/actions/projects";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const project = await getProjectBySlug(params.slug);

    if (!project) return { title: 'Project Not Found' };

    return {
        title: `${project.title} | David Caleb Portfolio`,
        description: project.description.substring(0, 160),
        openGraph: {
            title: project.title,
            description: project.description.substring(0, 160),
            images: project.thumbnailUrl ? [{ url: project.thumbnailUrl }] : project.galleryUrls.length > 0 ? [{ url: project.galleryUrls[0] }] : [],
        },
    };
}

export default async function ProjectDetail({ params }: { params: { slug: string } }) {
    const project = await getProjectBySlug(params.slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background py-28 px-6 lg:px-24">
            <div className="max-w-4xl mx-auto space-y-8">
                <Link href="/" className="text-muted hover:text-foreground transition-colors text-sm">
                    &larr; Back to Portfolio
                </Link>
                <h1 className="text-4xl md:text-6xl font-display font-bold bg-text-gradient bg-clip-text text-transparent">{project.title}</h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                    <p>Client: {project.client || "Personal Project"}</p>
                    <p>&bull;</p>
                    <p>{project.categories.join(", ")}</p>
                </div>

                {project.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="text-xs px-3 py-1.5 rounded-full glass text-muted">
                                {tech}
                            </span>
                        ))}
                    </div>
                )}

                {(project.liveUrl || project.githubUrl) && (
                    <div className="flex flex-wrap gap-4 pt-2">
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-accent-gradient text-background px-6 py-3 rounded-xl font-display font-semibold hover:scale-[1.03] transition-transform">
                                Visit Live Site
                            </a>
                        )}
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 glass px-6 py-3 rounded-xl font-display font-semibold hover:border-accent-violet transition-colors">
                                View on GitHub
                            </a>
                        )}
                    </div>
                )}

                <p className="text-lg text-foreground/90 leading-relaxed mt-8 whitespace-pre-wrap">
                    {project.description}
                </p>

                <div className="pt-12 space-y-8">
                    {project.galleryUrls.map((url, idx) => (
                        <div key={idx} className="w-full h-96 md:h-[32rem] glass rounded-2xl overflow-hidden relative">
                            <Image src={url} alt={`${project.title} image ${idx + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 896px" />
                        </div>
                    ))}
                    {project.galleryUrls.length === 0 && project.thumbnailUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={project.thumbnailUrl} alt={project.title} className="w-full h-auto rounded-2xl" />
                    )}
                </div>
            </div>
        </main>
    );
}
