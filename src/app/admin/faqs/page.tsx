import { getFaqItems, deleteFaq } from "@/actions/faq";
import AdminList from "@/components/AdminList";

export default async function AdminFaqsPage() {
    const faqs = await getFaqItems();

    return (
        <AdminList
            title="FAQs"
            addHref="/admin/faqs/new"
            addLabel="+ Add FAQ"
            empty="No FAQs yet."
            items={faqs.map((f) => ({
                id: f.id,
                title: f.question,
                detail: f.answer,
                remove: deleteFaq.bind(null, f.id),
            }))}
        />
    );
}
