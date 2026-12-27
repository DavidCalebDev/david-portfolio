"use client";

import { useState } from "react";

export default function DeleteAction({ action, label }: { action: () => Promise<unknown>; label: string }) {
    const [busy, setBusy] = useState(false);

    async function remove() {
        if (!window.confirm(`Delete "${label}"? This cannot be undone.`)) return;
        setBusy(true);
        try {
            await action();
            window.location.reload();
        } catch {
            setBusy(false);
            window.alert("Delete failed. Log out, log in again, then retry.");
        }
    }

    return (
        <button type="button" onClick={remove} disabled={busy} className="flex-1 py-3 rounded-lg border border-red-500/40 text-red-500 text-sm font-semibold disabled:opacity-50">
            {busy ? "Deleting..." : "Delete"}
        </button>
    );
}
