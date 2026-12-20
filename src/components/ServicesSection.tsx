"use client";

import { motion } from "framer-motion";

const services = [
    { title: "Website Development", desc: "Fast, modern, fully custom websites built with the latest frameworks — no cookie-cutter templates." },
    { title: "Business Website Design", desc: "Professional sites that establish credibility and turn visitors into customers." },
    { title: "Landing Page Development", desc: "High-converting single-page designs built specifically to drive action." },
    { title: "UI/UX Design", desc: "Clean, intuitive interfaces designed around how real people actually use your product." },
    { title: "Graphic Design", desc: "Logos, flyers, banners, and visual assets that make your brand instantly recognizable." },
    { title: "Branding", desc: "Cohesive visual identity systems that carry your brand consistently across every touchpoint." },
    { title: "Digital Creative Solutions", desc: "Content, visuals, and systems built to turn your digital presence into real opportunities." },
];

export default function ServicesSection() {
    return (
        <section className="bg-background py-24 px-6 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16 text-center">
                    <p className="text-muted font-display tracking-widest uppercase text-sm mb-2">My Services</p>
                    <h2 className="text-3xl md:text-5xl font-display font-bold">What I Can Do For You</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: index * 0.07 }}
                            className="glass p-8 rounded-2xl hover:border-accent-violet hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-11 h-11 bg-accent-gradient text-background rounded-xl flex items-center justify-center mb-6 font-display font-bold">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            <h3 className="font-display font-semibold text-lg mb-3">{service.title}</h3>
                            <p className="text-muted leading-relaxed text-sm">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
