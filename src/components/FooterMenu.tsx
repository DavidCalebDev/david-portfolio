type Item = { label: string; href: string };

// Phone footer: each group is a row that opens straight down.
export default function FooterMenu({ email, whatsapp }: { email?: string | null; whatsapp?: string | null }) {
    const groups: { title: string; items: Item[] }[] = [
        {
            title: "Explore",
            items: [
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Projects", href: "#work" },
                { label: "Skills", href: "#skills" },
            ],
        },
        {
            title: "Services",
            items: ["Website Development", "Business Website Design", "Landing Page Development", "UI/UX Design", "Graphic Design", "Branding", "Digital Creative Solutions"]
                .map((label) => ({ label, href: "#services" })),
        },
        { title: "Pricing", items: [{ label: "Pricing Packages", href: "#pricing" }] },
        {
            title: "Contact",
            items: [
                { label: "Send a message", href: "#contact" },
                ...(whatsapp ? [{ label: "WhatsApp", href: `https://wa.me/${whatsapp.replace(/\D/g, "")}` }] : []),
                ...(email ? [{ label: email, href: `mailto:${email}` }] : []),
            ],
        },
    ];

    return (
        <nav className="md:hidden border-t border-ink-line">
            {groups.map((group) => (
                <details key={group.title} className="group border-b border-ink-line">
                    <summary className="flex items-center justify-between py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-white/70">
                        {group.title}
                        <svg className="w-4 h-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </summary>
                    <ul className="pb-4 space-y-3 text-sm text-white/50">
                        {group.items.map((item) => (
                            <li key={item.label}>
                                <a href={item.href} className="block hover:text-white">{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </details>
            ))}
        </nav>
    );
}
