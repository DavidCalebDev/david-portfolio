"use client";

import { useTransition } from "react";
import { createPricingPlan, updatePricingPlan } from "@/actions/pricing";

type Props = {
    mode?: "create" | "edit";
    planId?: string;
    initialData?: {
        name: string;
        price: string;
        description?: string;
        features?: string[];
        isPopular?: boolean;
        ctaLabel?: string;
        order: number;
    };
};

export default function PricingForm({ mode = "create", planId, initialData }: Props) {
    const [isPending, startTransition] = useTransition();

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        startTransition(() => {
            if (mode === "edit" && planId) {
                updatePricingPlan(planId, formData);
            } else {
                createPricingPlan(formData);
            }
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-surface p-8 rounded-lg border border-[var(--line)]">
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Plan Name (e.g., Basic, Pro, Ultra)</label>
                <input
                    name="name"
                    required
                    defaultValue={initialData?.name}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Price Value (e.g., $80)</label>
                <input
                    name="price"
                    required
                    defaultValue={initialData?.price}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Short Description</label>
                <input
                    name="description"
                    defaultValue={initialData?.description || ""}
                    placeholder="Single-page landing page"
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Features (one per line)</label>
                <textarea
                    name="features"
                    rows={4}
                    defaultValue={initialData?.features?.join("\n") || ""}
                    placeholder={"Fast delivery\nMobile responsive\nBasic SEO"}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Button Label</label>
                <input
                    name="ctaLabel"
                    defaultValue={initialData?.ctaLabel || "Get Started"}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Display Order (1 = First, 2 = Second)</label>
                <input
                    name="order"
                    type="number"
                    step="1"
                    required
                    defaultValue={initialData?.order || 0}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <label className="flex items-center space-x-2 text-sm text-foreground">
                <input
                    type="checkbox"
                    name="isPopular"
                    defaultChecked={initialData?.isPopular ?? false}
                    className="w-4 h-4 text-yellow-600 focus:ring-yellow-500 bg-[var(--surface-2)] border-[var(--line)] rounded"
                />
                <span>Mark as &quot;Popular&quot; (highlighted badge)</span>
            </label>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-accent-violet text-white font-bold py-3 rounded mt-4 hover:opacity-90 transition disabled:opacity-50"
            >
                {isPending ? "Saving..." : mode === "create" ? "Create Pricing Plan" : "Save Changes"}
            </button>
        </form>
    );
}
