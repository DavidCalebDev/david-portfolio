import Link from "next/link";
import { getProcessSteps, deleteProcessStep } from "@/actions/process";
import DeleteButton from "@/components/DeleteButton";

export default async function AdminProcessPage() {
    const steps = await getProcessSteps();

    return (
        <div>
            <div className="flex flex-wrap gap-3 justify-between items-center mb-8">
                <h1 className="font-serif text-3xl font-bold text-foreground">Manage Workflows / Processes</h1>
                <Link href="/admin/process/new" className="whitespace-nowrap bg-accent-violet text-white px-6 py-2 rounded font-bold hover:opacity-90 transition">
                    + Add Step
                </Link>
            </div>

            <div className="bg-surface border border-[var(--line)] rounded-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-[var(--surface-2)] text-muted">
                        <tr>
                            <th className="p-4">Order</th>
                            <th className="p-4">Title</th>
                            <th className="p-4">Description Snippet</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)] text-foreground">
                        {steps.map((s) => (
                            <tr key={s.id} className="hover:bg-[var(--surface-2)] transition">
                                <td className="p-4 font-bold text-muted">{s.order}</td>
                                <td className="p-4 font-medium text-foreground max-w-xs truncate">{s.title}</td>
                                <td className="p-4 max-w-xs truncate">{s.description}</td>
                                <td className="p-4 text-right">
                                    <form action={deleteProcessStep.bind(null, s.id)} className="inline-block">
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
