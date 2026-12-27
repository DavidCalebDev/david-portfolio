"use client";

import { useState } from "react";
import { deleteProject } from "@/actions/projects";

export default function DeleteProjectButton({ id, title }: { id: string; title: string }) {
    const [busy, setBusy] = useState(false);

    async function remove() {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setBusy(true);
        try {
            await deleteProject(id);
            window.location.reload();
        } catch {
            setBusy(false);
            window.alert("Delete failed. Log out, log in again, then retry.");
        }
    }

    return (
        <button type="button" onClick={remove} disabled={busy} className="w-full py-3 rounded-lg border border-red-500/40 text-red-500 text-sm font-semibold disabled:opacity-50">
            {busy ? "Deleting..." : "Delete"}
        </button>
    );
}
