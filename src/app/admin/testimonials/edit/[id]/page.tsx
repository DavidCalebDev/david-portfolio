import BackButton from "@/components/BackButton";
import TestimonialForm from "@/components/TestimonialForm";
import { getTestimonialById } from "@/actions/testimonials";
import { redirect } from "next/navigation";

export default async function EditTestimonialPage({ params }: { params: { id: string } }) {
    const testimonial = await getTestimonialById(params.id);

    if (!testimonial) {
        redirect("/admin/testimonials");
    }

    const { id, ...initialData } = testimonial;

    return (
        <div>
            <div className="mb-8">
                <BackButton href="/admin/testimonials" />
                <h1 className="font-serif text-3xl font-bold text-foreground mt-4">Edit Testimonial</h1>
            </div>

            <TestimonialForm mode="edit" testimonialId={id} initialData={initialData} />
        </div>
    );
}
