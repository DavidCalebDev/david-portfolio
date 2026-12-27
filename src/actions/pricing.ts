"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

async function requireAdmin() {
    const session = await getServerSession(authOptions);
    if (!session) {
        throw new Error("Unauthorized");
    }
}

const DEFAULT_FEATURES: Record<string, string[]> = {
    basic: ["Single-page landing page", "Fast delivery (24 to 72 hrs)", "Mobile responsive", "Basic SEO optimization"],
    pro: ["Multi-page business website", "Custom UI design", "Speed optimization", "Contact form integration"],
    premium: ["Full custom web solution", "Advanced features & animations", "CMS integration", "SEO optimization"],
    ultra: ["Full-scale custom platform", "E-commerce ready", "Priority support", "Ongoing maintenance"],
};

export async function getPricingPlans() {
    let plans = await prisma.pricingPlan.findMany({
        orderBy: { order: 'asc' }
    });

    // Self-heal: any existing plan with no features gets sensible defaults, persisted once.
    for (const plan of plans) {
        if (!plan.features || plan.features.length === 0) {
            const defaults = DEFAULT_FEATURES[plan.name.trim().toLowerCase()];
            if (defaults) {
                await prisma.pricingPlan.update({
                    where: { id: plan.id },
                    data: { features: defaults },
                });
                plan.features = defaults;
            }
        }
    }

    if (!plans || plans.length === 0) {
        await prisma.pricingPlan.createMany({
            data: [
                {
                    name: "Basic", price: "$80", order: 1,
                    description: "Single-page landing page",
                    features: ["Fast delivery", "Mobile responsive", "Basic SEO"],
                    isPopular: false,
                },
                {
                    name: "Pro", price: "$150", order: 2,
                    description: "Multi-page business website",
                    features: ["Multi-page structure", "Mobile responsive", "Custom UI design", "Contact form"],
                    isPopular: true,
                },
                {
                    name: "Premium", price: "$300", order: 3,
                    description: "Full custom web solution",
                    features: ["Advanced features", "CMS integration", "SEO optimization", "Priority support"],
                    isPopular: false,
                },
                {
                    name: "Ultra", price: "$600", order: 4,
                    description: "Full-scale custom platform",
                    features: ["E-commerce ready", "Custom admin panel", "Advanced animations", "Ongoing support"],
                    isPopular: false,
                },
            ]
        });

        plans = await prisma.pricingPlan.findMany({
            orderBy: { order: 'asc' }
        });
    }

    return plans;
}

function parseFeatures(raw: FormDataEntryValue | null): string[] {
    const str = raw as string;
    return str ? str.split("\n").map((f) => f.trim()).filter(Boolean) : [];
}

export async function createPricingPlan(formData: FormData) {
    await requireAdmin();
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = (formData.get("description") as string) || "";
    const features = parseFeatures(formData.get("features"));
    const isPopular = formData.get("isPopular") === "on";
    const ctaLabel = (formData.get("ctaLabel") as string) || "Get Started";
    const order = parseInt(formData.get("order") as string) || 0;

    await prisma.pricingPlan.create({
        data: { name, price, description, features, isPopular, ctaLabel, order }
    });

    revalidatePath("/");
    revalidatePath("/admin/pricing");
}

export async function updatePricingPlan(id: string, formData: FormData) {
    await requireAdmin();
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = (formData.get("description") as string) || "";
    const features = parseFeatures(formData.get("features"));
    const isPopular = formData.get("isPopular") === "on";
    const ctaLabel = (formData.get("ctaLabel") as string) || "Get Started";
    const order = parseInt(formData.get("order") as string) || 0;

    await prisma.pricingPlan.update({
        where: { id },
        data: { name, price, description, features, isPopular, ctaLabel, order }
    });

    revalidatePath("/");
    revalidatePath("/admin/pricing");
}

export async function deletePricingPlan(id: string) {
    await requireAdmin();
    await prisma.pricingPlan.delete({
        where: { id }
    });

    revalidatePath("/");
    revalidatePath("/admin/pricing");
}
