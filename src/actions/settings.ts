"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getSiteSettings() {
    let settings = await prisma.siteSettings.findFirst();

    if (!settings) {
        settings = await prisma.siteSettings.create({
            data: {
                name: "David Caleb",
                headline: "We build websites that bring real customers",
                subtext: "I’m David Caleb, a Website Developer and Graphic Designer helping businesses attract customers and grow online.",
                profileImage: "/images/profile.jpg",
                whatsappNumber: "+2349045729555",
                showWhatsApp: true,
                showRateService: true,
                contactEmail: "david.caleb.vl@gmail.com",
                githubUrl: "https://github.com/DavidCalebDev",
                linkedinUrl: "https://www.linkedin.com/in/david-caleb-2b0185408",
                statYears: "3+",
                statYearsLabel: "Years Experience",
                statProjects: "20+",
                statProjectsLabel: "Projects Completed",
                statReach: "10K+",
                statReachLabel: "Total Reach",
                statDedication: "100%",
                statDedicationLabel: "Dedication"
            }
        });
    }

    // Replace the old guessed profile links already saved in the database.
    const fix: { githubUrl?: string; linkedinUrl?: string } = {};
    if (/github\.com\/davidcaleb\/?$/i.test(settings.githubUrl ?? "")) fix.githubUrl = "https://github.com/DavidCalebDev";
    if (/linkedin\.com\/in\/davidcaleb\/?$/i.test(settings.linkedinUrl ?? "")) fix.linkedinUrl = "https://www.linkedin.com/in/david-caleb-2b0185408";
    if (fix.githubUrl || fix.linkedinUrl) {
        settings = await prisma.siteSettings.update({ where: { id: settings.id }, data: fix });
    }

    // One-time swap to the new headshot. Later uploads from admin are left alone.
    if ((settings.photoVersion ?? 0) < 1) {
        settings = await prisma.siteSettings.update({
            where: { id: settings.id },
            data: { profileImage: "/images/david-caleb.jpg", photoVersion: 1 },
        });
    }

    return settings;
}

export async function updateSiteSettings(formData: FormData, profileImage: string) {
    const name = formData.get("name") as string;
    const headline = formData.get("headline") as string;
    const subtext = formData.get("subtext") as string;
    const whatsappNumber = formData.get("whatsappNumber") as string;
    const contactEmail = formData.get("contactEmail") as string;
    const githubUrl = formData.get("githubUrl") as string;
    const linkedinUrl = formData.get("linkedinUrl") as string;
    const showWhatsApp = formData.get("showWhatsApp") === "on";
    const showRateService = formData.get("showRateService") === "on";
    const statYears = (formData.get("statYears") as string) || "3+";
    const statYearsLabel = (formData.get("statYearsLabel") as string) || "Years Experience";
    const statProjects = (formData.get("statProjects") as string) || "20+";
    const statProjectsLabel = (formData.get("statProjectsLabel") as string) || "Projects Completed";
    const statReach = (formData.get("statReach") as string) || "10K+";
    const statReachLabel = (formData.get("statReachLabel") as string) || "Total Reach";
    const statDedication = (formData.get("statDedication") as string) || "100%";
    const statDedicationLabel = (formData.get("statDedicationLabel") as string) || "Dedication";

    const data = {
        name, headline, subtext, profileImage, whatsappNumber, contactEmail, githubUrl, linkedinUrl, showWhatsApp, showRateService,
        statYears, statYearsLabel, statProjects, statProjectsLabel, statReach, statReachLabel, statDedication, statDedicationLabel,
    };

    const existing = await prisma.siteSettings.findFirst();

    if (existing) {
        await prisma.siteSettings.update({ where: { id: existing.id }, data });
    } else {
        await prisma.siteSettings.create({ data });
    }

    revalidatePath("/");
    revalidatePath("/admin/settings");
}
