import Link from "next/link";
import { getTestimonials } from "@/actions/testimonials";
import DeleteButton from "@/components/DeleteButton";
import { deleteTestimonial } from "@/actions/testimonials";

export default async function TestimonialsAdminPage() {
    const testimonials = await getTestimonials();

    return (
        <div>
            <div className="flex flex-wrap gap-3 justify-between items-center mb-8">
                <h1 className="font-serif text-3xl font-bold text-foreground">Manage Testimonials</h1>
                <Link href="/admin/testimonials/new" className="whitespace-nowrap bg-accent-violet text-white px-6 py-2 rounded font-bold hover:opacity-90 transition">
                    + Add Testimonial
                </Link>
            </div>

            <div className="bg-surface border border-[var(--line)] rounded-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-[var(--surface-2)] text-muted">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Review Text</th>
                            <th className="p-4">Rating</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)] text-foreground">
                        {testimonials.map((t) => (
                            <tr key={t.id} className="hover:bg-[var(--surface-2)] transition">
                                <td className="p-4 font-medium text-foreground">{t.name}</td>
                                <td className="p-4 truncate max-w-xs">{t.text}</td>
                                <td className="p-4 text-yellow-600">{"★".repeat(t.rating)}</td>
                                <td className="p-4 text-right space-x-3">
                                    <Link href={`/admin/testimonials/edit/${t.id}`} className="text-accent-violet hover:underline">
                                        Edit
                                    </Link>
                                    <form action={deleteTestimonial.bind(null, t.id)} className="inline-block">
                                        <DeleteButton />
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {testimonials.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-muted">No testimonials found. Add some!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
