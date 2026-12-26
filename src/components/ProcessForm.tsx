"use client";

import { useTransition } from "react";
import { createProcessStep } from "@/actions/process";

export default function ProcessForm() {
    const [isPending, startTransition] = useTransition();

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => {
            createProcessStep(formData);
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-surface p-8 rounded-lg border border-[var(--line)]">
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Process Step Title</label>
                <input
                    name="title"
                    required
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                    name="description"
                    required
                    rows={4}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition leading-relaxed"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Display Order (e.g. 1, 2, 3)</label>
                <input
                    name="order"
                    type="number"
                    required
                    defaultValue={0}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-accent-violet text-white font-bold py-3 rounded mt-4 hover:opacity-90 transition disabled:opacity-50"
            >
                {isPending ? "Creating..." : "Create Process Step"}
            </button>
        </form>
    );
}
