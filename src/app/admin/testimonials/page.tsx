import { getTestimonials, deleteTestimonial } from "@/actions/testimonials";
import AdminList from "@/components/AdminList";

export default async function TestimonialsAdminPage() {
    const testimonials = await getTestimonials();

    return (
        <AdminList
            title="Testimonials"
            addHref="/admin/testimonials/new"
            addLabel="+ Add Testimonial"
            empty="No testimonials yet."
            items={testimonials.map((t) => ({
                id: t.id,
                title: t.name,
                detail: `${t.rating}★ • ${t.isVisible ? "Showing" : "Hidden"} • ${t.text}`,
                editHref: `/admin/testimonials/edit/${t.id}`,
                remove: deleteTestimonial.bind(null, t.id),
            }))}
        />
    );
}
