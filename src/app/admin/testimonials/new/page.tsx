import BackButton from "@/components/BackButton";
import TestimonialForm from "@/components/TestimonialForm";

export default function NewTestimonialPage() {
    return (
        <div>
            <div className="mb-8">
                <BackButton href="/admin/testimonials" />
                <h1 className="font-serif text-3xl font-bold text-foreground mt-4">Add New Testimonial</h1>
            </div>

            <TestimonialForm />
        </div>
    );
}
