import Link from "next/link";
import { getPricingPlans, deletePricingPlan } from "@/actions/pricing";
import DeleteButton from "@/components/DeleteButton";

export default async function PricingAdminPage() {
    const plans = await getPricingPlans();

    return (
        <div>
            <div className="flex flex-wrap gap-3 justify-between items-center mb-8">
                <h1 className="font-serif text-3xl font-bold text-foreground">Manage Pricing Plans</h1>
                <Link href="/admin/pricing/new" className="whitespace-nowrap bg-accent-violet text-white px-6 py-2 rounded font-bold hover:opacity-90 transition">
                    + Add Plan
                </Link>
            </div>

            <div className="bg-surface border border-[var(--line)] rounded-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-[var(--surface-2)] text-muted">
                        <tr>
                            <th className="p-4">Order Index</th>
                            <th className="p-4">Plan Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)] text-foreground">
                        {plans.map((p) => (
                            <tr key={p.id} className="hover:bg-[var(--surface-2)] transition">
                                <td className="p-4 font-bold text-muted">{p.order}</td>
                                <td className="p-4 font-medium text-foreground">{p.name}</td>
                                <td className="p-4 text-green-600 font-bold">{p.price}</td>
                                <td className="p-4 text-right space-x-3">
                                    <Link href={`/admin/pricing/edit/${p.id}`} className="text-accent-violet hover:underline">
                                        Edit
                                    </Link>
                                    <form action={deletePricingPlan.bind(null, p.id)} className="inline-block">
                                        <DeleteButton />
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {plans.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-muted">No pricing plans found. Generate default ones by visiting the live homepage!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
