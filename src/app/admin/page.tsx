import { getProjects, deleteProject } from "@/actions/projects";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function AdminDashboard() {
    const projects = await getProjects();

    async function handleDelete(formData: FormData) {
        "use server";
        const id = formData.get("id") as string;
        await deleteProject(id);
    }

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

            <div className="flex justify-between items-center mb-6">
                <h1 className="font-serif text-3xl font-bold">Manage Projects</h1>
                <Link href="/admin/new" className="bg-accent-violet text-white px-4 py-2 rounded font-medium hover:opacity-90 transition">
                    + Add New Project
                </Link>
            </div>

            <div className="bg-surface p-6 rounded-lg border border-[var(--line)]">
                {projects.length === 0 ? (
                    <p className="text-muted">No projects found. Create one above.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-[var(--line)]">
                                    <th className="py-3 px-4">Title</th>
                                    <th className="py-3 px-4">Client</th>
                                    <th className="py-3 px-4">Images</th>
                                    <th className="py-3 px-4">Date</th>
                                    <th className="py-3 px-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map((project) => (
                                    <tr key={project.id} className="border-b border-[var(--line)] hover:bg-[var(--surface-2)] transition">
                                        <td className="py-3 px-4 font-medium">
                                            {project.title}
                                            <div className="flex space-x-2 mt-1 text-xs">
                                                {project.isFeatured && <span className="bg-yellow-500/20 text-yellow-600 px-2 py-0.5 rounded font-bold">Featured</span>}
                                                {project.isPublished ? <span className="bg-green-500/20 text-green-500 px-2 py-0.5 rounded">Live</span> : <span className="bg-red-500/20 text-red-500 px-2 py-0.5 rounded">Draft</span>}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-muted">{project.client || "N/A"}</td>
                                        <td className="py-3 px-4 text-muted">{project.galleryUrls.length}</td>
                                        <td className="py-3 px-4 text-muted">{new Date(project.createdAt).toLocaleDateString()}</td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="flex justify-end items-center space-x-3">
                                                <Link
                                                    href={`/projects/${project.slug}`}
                                                    target="_blank"
                                                    className="text-green-600 hover:text-green-700 text-sm"
                                                >
                                                    View
                                                </Link>
                                                <Link href={`/admin/edit/${project.id}`} className="text-accent-violet hover:opacity-80 text-sm">
                                                    Edit
                                                </Link>
                                                <form action={handleDelete}>
                                                    <input type="hidden" name="id" value={project.id} />
                                                    <DeleteButton />
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
