"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

async function requireAdmin() {
    const session = await getServerSession(authOptions);
    if (!session) {
        throw new Error("Unauthorized");
    }
}

// Admin use only: returns every testimonial, visible or pending.
export async function getTestimonials() {
    return prisma.testimonial.findMany({
        orderBy: { createdAt: "desc" }
    });
}

// Public use: only approved testimonials should ever reach the homepage.
export async function getVisibleTestimonials() {
    // One-time: bring back reviews that were public before approval filtering was added.
    const settings = await prisma.siteSettings.findFirst();
    if (settings && (settings.reviewsVersion ?? 0) < 1) {
        await prisma.testimonial.updateMany({ data: { isVisible: true } });
        await prisma.siteSettings.update({ where: { id: settings.id }, data: { reviewsVersion: 1 } });
    }

    return prisma.testimonial.findMany({
        where: { isVisible: true },
        orderBy: { createdAt: "desc" }
    });
}

export async function getTestimonialById(id: string) {
    return prisma.testimonial.findUnique({
        where: { id }
    });
}

export async function createTestimonial(formData: FormData) {
    await requireAdmin();
    const text = formData.get("text") as string;
    const name = formData.get("name") as string;
    const company = formData.get("company") as string;
    const rating = parseFloat(formData.get("rating") as string) || 5;
    const imageUrl = formData.get("imageUrl") as string || null;

    await prisma.testimonial.create({
        data: { text, name, company, rating, imageUrl, isVisible: true }
    });

    revalidatePath("/");
    revalidatePath("/admin/testimonials");
    redirect("/admin/testimonials");
}

export async function updateTestimonial(id: string, formData: FormData) {
    await requireAdmin();
    const text = formData.get("text") as string;
    const name = formData.get("name") as string;
    const company = formData.get("company") as string;
    const rating = parseFloat(formData.get("rating") as string) || 5;
    const imageUrl = formData.get("imageUrl") as string || null;
    const isVisible = formData.get("isVisible") === "on";

    await prisma.testimonial.update({
        where: { id },
        data: { text, name, company, rating, imageUrl, isVisible }
    });

    revalidatePath("/");
    revalidatePath("/admin/testimonials");
    redirect("/admin/testimonials");
}

// Public use: visitor submits feedback via the floating widget. Stays hidden until an admin approves it.
export async function submitFeedback(formData: FormData) {
    const text = formData.get("text") as string;
    const name = formData.get("name") as string || "Anonymous visitor";
    const rating = parseFloat(formData.get("rating") as string) || 5;

    await prisma.testimonial.create({
        data: { text, name, company: "Visitor Feedback", rating, isVisible: false }
    });
}

export async function deleteTestimonial(id: string) {
    await requireAdmin();
    await prisma.testimonial.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/testimonials");
}
