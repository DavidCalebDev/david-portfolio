import { getPricingPlans, deletePricingPlan } from "@/actions/pricing";
import AdminList from "@/components/AdminList";

export default async function PricingAdminPage() {
    const plans = await getPricingPlans();

    return (
        <AdminList
            title="Pricing Plans"
            addHref="/admin/pricing/new"
            addLabel="+ Add Plan"
            empty="No pricing plans yet."
            items={plans.map((p) => ({
                id: p.id,
                title: p.name,
                detail: `${p.price} • order ${p.order}`,
                editHref: `/admin/pricing/edit/${p.id}`,
                remove: deletePricingPlan.bind(null, p.id),
            }))}
        />
    );
}
