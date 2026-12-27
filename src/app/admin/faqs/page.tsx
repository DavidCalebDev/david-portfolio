import Link from "next/link";
import { getFaqItems, deleteFaq } from "@/actions/faq";
import DeleteButton from "@/components/DeleteButton";

export default async function AdminFaqsPage() {
    const faqs = await getFaqItems();

    return (
        <div>
            <div className="flex flex-wrap gap-3 justify-between items-center mb-8">
                <h1 className="font-serif text-3xl font-bold text-foreground">Manage FAQs</h1>
                <Link href="/admin/faqs/new" className="whitespace-nowrap bg-accent-violet text-white px-6 py-2 rounded font-bold hover:opacity-90 transition">
                    + Add FAQ
                </Link>
            </div>

            <div className="bg-surface border border-[var(--line)] rounded-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-[var(--surface-2)] text-muted">
                        <tr>
                            <th className="p-4">Order</th>
                            <th className="p-4">Question</th>
                            <th className="p-4">Answer Snippet</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)] text-foreground">
                        {faqs.map((f) => (
                            <tr key={f.id} className="hover:bg-[var(--surface-2)] transition">
                                <td className="p-4 font-bold text-muted">{f.order}</td>
                                <td className="p-4 font-medium text-foreground max-w-xs truncate">{f.question}</td>
                                <td className="p-4 max-w-xs truncate">{f.answer}</td>
                                <td className="p-4 text-right">
                                    <form action={deleteFaq.bind(null, f.id)} className="inline-block">
                                        <DeleteButton />
                                    </form>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
