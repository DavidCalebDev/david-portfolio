"use client";

import { useEffect } from "react";

const KEY = "home-scroll";

// Remembers where you were on the homepage when you open a project, and returns you there.
export default function ScrollKeeper() {
    useEffect(() => {
        const save = (e: MouseEvent) => {
            if ((e.target as HTMLElement).closest('a[href^="/projects/"]')) {
                sessionStorage.setItem(KEY, JSON.stringify({ y: window.scrollY, hash: location.hash }));
            }
        };
        document.addEventListener("click", save, true);

        let timer: ReturnType<typeof setTimeout>;
        const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
        // A link to another section (e.g. /#pricing) should win over the saved spot.
        if (saved && (!location.hash || location.hash === saved.hash)) {
            let tries = 0;
            const restore = () => {
                window.scrollTo({ top: saved.y, behavior: "instant" });
                // Retry briefly while the page is still growing or being moved to the top.
                if (++tries < 8) timer = setTimeout(restore, 60);
                else sessionStorage.removeItem(KEY);
            };
            restore();
        }

        return () => {
            document.removeEventListener("click", save, true);
            clearTimeout(timer);
        };
    }, []);

    return null;
}
