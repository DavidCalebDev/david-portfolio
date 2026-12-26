import prisma from "@/lib/prisma";
import PricingForm from "@/components/PricingForm";
import { notFound } from "next/navigation";

export default async function EditPricingPlanPage({ params }: { params: { id: string } }) {
    const plan = await prisma.pricingPlan.findUnique({
        where: { id: params.id }
    });

    if (!plan) {
        notFound();
    }

    return (
        <div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-8">Edit Pricing Plan</h1>
            <PricingForm
                mode="edit"
                planId={plan.id}
                initialData={{
                    name: plan.name,
                    price: plan.price,
                    description: plan.description,
                    features: plan.features,
                    isPopular: plan.isPopular,
                    ctaLabel: plan.ctaLabel,
                    order: plan.order
                }}
            />
        </div>
    );
}
