import Logo from "../components/Logo";
import FooterMenu from "../components/FooterMenu";
import ScrollKeeper from "../components/ScrollKeeper";
import Hero from "../components/Hero";
import ProjectsGrid from "../components/ProjectsGrid";
import ServicesSection from "../components/ServicesSection";
import WhyChooseMe from "../components/WhyChooseMe";
import CtaSection from "../components/CtaSection";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import SkillsMarquee from "../components/SkillsMarquee";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import PricingSection from "../components/PricingSection";
import FeedbackPopup from "../components/FeedbackPopup";
import ProcessTimeline from "../components/ProcessTimeline";
import AboutSection from "../components/AboutSection";
import FaqAccordion from "../components/FaqAccordion";
import { getProjects } from "@/actions/projects";
import { getSiteSettings } from "@/actions/settings";
import { getVisibleTestimonials } from "@/actions/testimonials";
import { getPricingPlans } from "@/actions/pricing";
import { getAboutSettings } from "@/actions/about";
import { getProcessSteps } from "@/actions/process";
import { getFaqItems } from "@/actions/faq";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
    let projects = await getProjects();
    const settings = await getSiteSettings();
    let testimonials = await getVisibleTestimonials();
    const pricingPlans = await getPricingPlans();
    const aboutSettings = await getAboutSettings();
    const processSteps = await getProcessSteps();
    const faqItems = await getFaqItems();

    if (!testimonials || testimonials.length === 0) {
        testimonials = [
            {
                id: "t1",
                name: "Client",
                company: "Verified Review",
                text: "Clean design and fast delivery. Highly recommend.",
                rating: 5,
                imageUrl: null,
                isVisible: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: "t2",
                name: "Client",
                company: "Verified Review",
                text: "Very professional and easy to work with.",
                rating: 5,
                imageUrl: null,
                isVisible: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: "t3",
                name: "Client",
                company: "Verified Review",
                text: "Great communication and quality work.",
                rating: 5,
                imageUrl: null,
                isVisible: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
    }

    if (!projects || projects.length === 0) {
        projects = [
            {
                id: "mock1",
                title: "Barber Booking Website (Demo)",
                slug: "barber-booking",
                description: "A clean, modern scheduling platform for hair studios. Allows clients to easily book appointments online.",
                client: "Demo",
                categories: ["Website Design"],
                technologies: ["Next.js", "Tailwind CSS"],
                liveUrl: null,
                githubUrl: null,
                thumbnailUrl: "https://images.unsplash.com/photo-1585747860715-ddc2a95c477a?q=80&w=1000&auto=format&fit=crop",
                galleryUrls: [],
                isPublished: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: "mock2",
                title: "Property Display Website",
                slug: "property-display",
                description: "Real estate listings platform. Showcases properties with advanced search filters, mobile-first design, and contact forms.",
                client: "Demo",
                categories: ["Website Design"],
                technologies: ["Next.js", "Tailwind CSS"],
                liveUrl: null,
                githubUrl: null,
                thumbnailUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
                galleryUrls: [],
                isPublished: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: "mock3",
                title: "Restaurant Landing Page (Concept)",
                slug: "restaurant-concept",
                description: "Mouth-watering, highly-converting single page for a local cafe. Features a digital menu and reservation CTA.",
                client: "Concept",
                categories: ["Landing Pages"],
                technologies: ["Next.js", "Framer Motion"],
                liveUrl: null,
                githubUrl: null,
                thumbnailUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
                galleryUrls: [],
                isPublished: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
    }

    return (
        <main className="relative bg-background transition-colors duration-500">
            <ScrollKeeper />
            <div id="home">
                <Hero settings={settings} aboutSettings={aboutSettings} />
            </div>
            <SkillsMarquee />
            <div id="services">
                <ServicesSection />
            </div>

            <div id="work" className="py-24 bg-surface transition-colors duration-500">
                <div className="text-center mb-14">
                    <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">Featured Work</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold">Recent Projects</h2>
                </div>
                <ProjectsGrid initialProjects={projects} />
            </div>

            <Testimonials data={testimonials} />
            <WhyChooseMe />
            <AboutSection about={aboutSettings} />
            <ProcessTimeline steps={processSteps} />
            <PricingSection plans={pricingPlans} />
            <FaqAccordion faqs={faqItems} />
            <div id="contact">
                <ContactForm />
            </div>

            <footer className="bg-ink text-white px-6 lg:px-24 py-14">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-ink-line">
                    <div>
                        <div className="flex items-center gap-3 font-display font-bold text-xl mb-2">
                            <Logo className="h-8 w-auto" />
                            David Caleb
                        </div>
                        <p className="text-white/50 text-sm">Build. Design. Innovate.</p>
                    </div>

                    <FooterMenu email={settings.contactEmail} whatsapp={settings.whatsappNumber} />

                    <nav className="hidden md:flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
                        <a href="#home" className="hover:text-white transition-colors">Home</a>
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                        <a href="#work" className="hover:text-white transition-colors">Projects</a>
                        <a href="#services" className="hover:text-white transition-colors">Services</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </nav>

                    <div className="flex flex-wrap gap-3">
                        {[
                            {
                                label: "GitHub", href: "https://github.com/DavidCalebDev",
                                icon: (
                                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="currentColor" />
                                ),
                            },
                            {
                                label: "LinkedIn", href: "https://www.linkedin.com/in/david-caleb-2b0185408",
                                icon: (
                                    <path d="M4 3a2 2 0 100 4 2 2 0 000-4zM2.5 9h3v12h-3zM9 9h3v1.7c.6-1 1.8-2 3.6-2 3 0 3.9 1.9 3.9 4.8V21h-3v-6.6c0-1.6-.3-2.8-1.9-2.8-1.8 0-2.6 1.2-2.6 3.1V21H9z" fill="currentColor" />
                                ),
                            },
                            {
                                label: "YouTube", href: "https://www.youtube.com/@DavidCaleb-l8u",
                                icon: (
                                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm3.5 10.7l-5 3a.6.6 0 01-.9-.5V8.8a.6.6 0 01.9-.5l5 3a.6.6 0 010 1z" fill="currentColor" />
                                ),
                            },
                            {
                                label: "X", href: "https://x.com/DavidCaleb46216",
                                icon: (
                                    <>
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" />
                                    </>
                                ),
                            },
                            {
                                label: "TikTok", href: "https://www.tiktok.com/@davidcaleb396",
                                icon: (
                                    <>
                                        <circle cx={9.3} cy={15.2} r={3.4} fill="currentColor" />
                                        <path d="M12.6 3.5h2.6c.2 1.9 1.5 3.4 3.3 3.8v2.6c-1.4-.1-2.7-.6-3.8-1.4v6.7c0 3-2.4 5.4-5.4 5.4a4.6 4.6 0 01-1.1-9.1v2.7a1.9 1.9 0 102.4 1.9V3.5z" fill="currentColor" />
                                    </>
                                ),
                            },
                            {
                                label: "Instagram", href: "https://www.instagram.com/davidcaleb194",
                                icon: (
                                    <>
                                        <rect x={2.2} y={2.2} width={19.6} height={19.6} rx={5.5} fill="none" stroke="currentColor" strokeWidth={2.1} />
                                        <circle cx={12} cy={12} r={4.4} fill="none" stroke="currentColor" strokeWidth={2.1} />
                                        <circle cx={17.3} cy={6.7} r={1.3} fill="currentColor" />
                                    </>
                                ),
                            },
                            {
                                label: "Pinterest", href: "https://pin.it/5GJfQcq3g",
                                icon: (
                                    <>
                                        <circle cx={12} cy={12} r={10} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
                                        <path d="M8.8 13.5C7 10 9 7 12.3 7c2.7 0 4.3 1.8 4.3 4 0 2.5-1.5 4.3-3.400 4.3-1 0-1.800-.6-1.900-1.4M12.300 10.500L9.300 21" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
                                    </>
                                ),
                            },
                        ].map((social) => (
                            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors">
                                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24">
                                    {social.icon}
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-3 pt-6 text-sm text-white/50">
                    <p>&copy; {new Date().getFullYear()} David Caleb. All rights reserved.</p>
                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                        <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                        <span className="hidden md:inline">&bull;</span>
                        <p>Powered by <a href="https://fixhubtech.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-semibold">FixHub Technology</a></p>
                    </div>
                </div>
            </footer>
            {settings.showWhatsApp !== false && (
                <FloatingWhatsApp phoneNumber={settings.whatsappNumber} />
            )}
            {settings.showRateService !== false && <FeedbackPopup />}
        </main>
    );
}
