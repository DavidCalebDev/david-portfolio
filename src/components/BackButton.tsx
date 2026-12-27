import Link from "next/link";

// Icon-only back link. The label is read by screen readers but never shown.
export default function BackButton({ href }: { href: string }) {
    return (
        <Link href={href} aria-label="Back" className="print:hidden inline-flex shrink-0 w-11 h-11 items-center justify-center rounded-full bg-surface border border-[var(--line)] text-foreground hover:border-accent-violet transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6l-6 6 6 6" />
            </svg>
        </Link>
    );
}
