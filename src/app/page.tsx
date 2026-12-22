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
                        <div className="flex items-center gap-2 font-display font-bold text-xl mb-2">
                            <span className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center text-sm">DC</span>
                            David Caleb
                        </div>
                        <p className="text-white/50 text-sm">Build. Design. Innovate.</p>
                    </div>

                    <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
                        <a href="#home" className="hover:text-white transition-colors">Home</a>
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                        <a href="#work" className="hover:text-white transition-colors">Projects</a>
                        <a href="#services" className="hover:text-white transition-colors">Services</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </nav>

                    <div className="flex gap-4">
                        {[
                            { label: "GitHub", href: "https://github.com/davidcaleb", path: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" },
                            { label: "TikTok", href: "https://tiktok.com/@davidcaleb", path: "M16.6 5.82c-.8-.7-1.3-1.72-1.3-2.82h-3.06v13.44c0 1.57-1.28 2.86-2.86 2.86a2.86 2.86 0 01-2.86-2.86c0-1.58 1.28-2.86 2.86-2.86.3 0 .58.04.86.13v-3.1a6.03 6.03 0 00-.86-.06A5.9 5.9 0 003.5 16.5a5.9 5.9 0 005.9 5.9 5.9 5.9 0 005.9-5.9V9.03a7.8 7.8 0 004.6 1.48V7.47c-1.1 0-2.1-.37-2.9-1.01l-.4-.32z" },
                            { label: "X", href: "https://x.com/davidcaleb", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                            { label: "Instagram", href: "https://instagram.com/davidcaleb", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947C23.73 2.7 21.308.273 16.95.073 15.668.014 15.259 0 12 0z" },
                        ].map((social) => (
                            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/15 transition-colors">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d={social.path} />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 pt-6 text-sm text-white/50">
                    <p>&copy; {new Date().getFullYear()} David Caleb. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                        <span>&bull;</span>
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
