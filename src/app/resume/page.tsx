import { getResumeData } from "@/actions/resume";
import { getProjects } from "@/actions/projects";
import Link from "next/link";
import { Metadata } from "next";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
    title: "Resume | David Caleb",
    description: "Full-Stack Software Engineer & UI/UX Specialist",
};

type Experience = { role: string; company: string; duration: string; description: string };
type Education = { degree: string; school: string; year: string };
type SkillGroup = { category: string; skillsArray: string[] };

export default async function ResumePage() {
    const resume = await getResumeData();
    const projects = await getProjects();

    const experiences = resume.experiences as Experience[];
    const education = resume.education as Education[];
    const skills = resume.skills as SkillGroup[];

    return (
        <main className="min-h-screen bg-background pb-24 print:bg-white print:text-black print:p-0 print:m-0">
            <nav className="px-6 md:px-12 pt-24 md:pt-28 mb-8 print:hidden">
                <Link href="/" className="text-muted hover:text-foreground transition-colors font-medium">
                    &larr; Back to Portfolio
                </Link>
            </nav>

            <div className="max-w-4xl mx-auto px-6 md:px-12 print:px-0 print:max-w-full">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 print:mb-8 print:flex-row print:justify-between">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight print:text-black">{resume.fullName}</h1>
                        <p className="text-xl md:text-2xl bg-text-gradient bg-clip-text text-transparent mt-2 font-medium print:text-green-700">{resume.role}</p>
                    </div>
                    <div className="print:hidden mt-6 md:mt-0">
                        <PrintButton />
                    </div>
                </div>

                <div className="border-t border-[var(--line)] pt-12 space-y-16 print:border-gray-300 print:pt-8 print:space-y-10">
                    <section>
                        <h2 className="text-sm font-display font-bold tracking-widest uppercase text-muted mb-6">Professional Summary</h2>
                        <p className="text-lg leading-relaxed text-foreground/90">
                            {resume.summary}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold mb-8 uppercase tracking-widest text-muted print:text-gray-500 print:mb-4">Experience</h2>
                        <div className="space-y-10 print:space-y-6">
                            {experiences.map((exp, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-[var(--line)] print:border-gray-300">
                                    <div className="absolute w-3 h-3 bg-accent-gradient rounded-full -left-[7px] top-2 print:bg-black"></div>
                                    <h3 className="text-xl font-display font-bold print:text-black">{exp.role}</h3>
                                    <div className="flex flex-col md:flex-row md:items-center text-muted mt-1 mb-3 print:flex-row">
                                        <span className="font-semibold text-accent-violet print:text-green-700">{exp.company}</span>
                                        <span className="hidden md:inline mx-2 print:inline">&bull;</span>
                                        <span>{exp.duration}</span>
                                    </div>
                                    <p className="text-muted leading-relaxed print:text-gray-800">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {projects.length > 0 && (
                        <section className="print:break-inside-avoid">
                            <h2 className="text-2xl font-display font-bold mb-8 uppercase tracking-widest text-muted print:text-gray-500 print:mb-4">Key Projects</h2>
                            <div className="space-y-6">
                                {projects.slice(0, 3).map((project) => (
                                    <div key={project.id} className="glass p-6 rounded-xl print:border print:border-gray-300 print:p-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="text-lg font-display font-bold print:text-black">{project.title}</h3>
                                            {project.slug && (
                                                <a href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-cyan hover:underline print:hidden">View Project</a>
                                            )}
                                        </div>
                                        <p className="text-muted mb-3 text-sm print:text-gray-800">{project.description}</p>
                                        <div className="flex flex-wrap gap-2 print:gap-1">
                                            {project.categories.map((category: string) => (
                                                <span key={category} className="px-2 py-1 text-xs font-semibold glass rounded-full text-muted print:bg-gray-100 print:text-gray-800">
                                                    {category}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <section>
                        <h2 className="text-sm font-display font-bold tracking-widest uppercase text-muted mb-6">Education</h2>
                        <div className="space-y-8">
                            {education.map((edu, idx) => (
                                <div key={idx}>
                                    <h3 className="text-xl font-display font-bold">{edu.degree}</h3>
                                    <p className="text-muted mt-1">{edu.school} • {edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-sm font-display font-bold tracking-widest uppercase text-muted mb-6">Core Competencies</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {skills.map((skillGroup, idx) => (
                                <div key={idx}>
                                    <h3 className="font-display font-bold mb-4 border-b border-[var(--line)] pb-2">{skillGroup.category}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skillGroup.skillsArray.map((skill: string, sIdx: number) => (
                                            <span key={sIdx} className="px-3 py-1 glass text-sm rounded-full font-medium text-muted">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
