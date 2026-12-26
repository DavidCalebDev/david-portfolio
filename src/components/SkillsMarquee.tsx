"use client";

const skills = [
    "Figma", "UI/UX Design", "Graphic Design", "Logo Design", "Adobe Photoshop",
    "Illustrator", "Brand Identity", "Web Design", "Responsive Layouts",
    "HTML5 / CSS3", "Next.js", "Tailwind CSS", "Canva", "Typography"
];

export default function SkillsMarquee() {
    return (
        <section className="py-12 bg-surface border-y border-[var(--line)] overflow-hidden">
            <div className="flex w-max items-center whitespace-nowrap animate-marquee">
                {[...skills, ...skills, ...skills].map((skill, index) => (
                    <div key={index} className="flex items-center gap-4 pr-12">
                        <span className="text-xl md:text-2xl font-display font-bold text-muted/60 tracking-wider uppercase">
                            {skill}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-accent-cyan"></span>
                    </div>
                ))}
            </div>
        </section>
    );
}
