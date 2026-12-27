import { getProjects } from "@/actions/projects";
import Link from "next/link";
import DeleteProjectButton from "@/components/DeleteProjectButton";

export default async function AdminDashboard() {
    const projects = await getProjects({ includeDrafts: true });

    return (
        <div>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-surface border border-[var(--line)] rounded-lg p-5">
                    <p className="text-muted text-sm">Total Projects</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{projects.length}</p>
                </div>
                <div className="bg-surface border border-[var(--line)] rounded-lg p-5">
                    <p className="text-muted text-sm">Total Images</p>
                    <p className="text-3xl font-bold text-foreground mt-1">
                        {projects.reduce((acc, p) => acc + p.galleryUrls.length, 0)}
                    </p>
                </div>
                <div className="bg-surface border border-[var(--line)] rounded-lg p-5">
                    <p className="text-muted text-sm">Latest Project</p>
                    <p className="text-lg font-semibold text-foreground mt-1 truncate">
                        {projects.length > 0 ? projects[0].title : "None yet"}
                    </p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="font-serif text-3xl font-bold whitespace-nowrap">Manage Projects</h1>
                <Link href="/admin/new" className="text-center whitespace-nowrap bg-accent-violet text-white px-5 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                    + Add New Project
                </Link>
            </div>

            {projects.length === 0 && <p className="text-muted">No projects found. Create one above.</p>}

            <ul className="space-y-4">
                {projects.map((project) => (
                    <li key={project.id} className="bg-surface border border-[var(--line)] rounded-xl p-5">
                        <p className="font-semibold text-lg">{project.title}</p>
                        <p className="text-muted text-sm mt-1">
                            {project.client || "N/A"} &bull; {project.galleryUrls.length} images &bull; {new Date(project.createdAt).toLocaleDateString()}
                        </p>
                        <div className="flex gap-2 mt-2 text-xs">
                            {project.isFeatured && <span className="bg-yellow-500/20 text-yellow-600 px-2 py-0.5 rounded font-bold">Featured</span>}
                            {project.isPublished ? <span className="bg-green-500/20 text-green-600 px-2 py-0.5 rounded">Live</span> : <span className="bg-red-500/20 text-red-500 px-2 py-0.5 rounded">Draft</span>}
                        </div>
                        {/* Plain links: a full page load is the most reliable on phones */}
                        <div className="grid grid-cols-3 gap-2 mt-4">
                            <a href={`/projects/${project.slug}`} className="text-center py-3 rounded-lg border border-[var(--line)] text-sm font-semibold">View</a>
                            <a href={`/admin/edit/${project.id}`} className="text-center py-3 rounded-lg bg-accent-violet text-white text-sm font-semibold">Edit</a>
                            <DeleteProjectButton id={project.id} title={project.title} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
