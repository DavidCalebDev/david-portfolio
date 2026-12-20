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

function parseListField(raw: FormDataEntryValue | null): string[] {
    const str = raw as string;
    return str ? str.split(",").map((c) => c.trim()).filter(Boolean) : [];
}

export async function createProject(formData: FormData, galleryUrls: string[], thumbnailUrl: string | null) {
    await requireAdmin();

    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;
    const client = formData.get("client") as string;
    const categories = parseListField(formData.get("categories"));
    const technologies = parseListField(formData.get("technologies"));
    const liveUrl = (formData.get("liveUrl") as string) || null;
    const githubUrl = (formData.get("githubUrl") as string) || null;
    const isPublished = formData.get("isPublished") === "on";
    const isFeatured = formData.get("isFeatured") === "on";

    await prisma.project.create({
        data: {
            title,
            slug,
            description,
            client,
            categories: categories.length ? categories : ["UI/UX Design"],
            technologies,
            liveUrl,
            githubUrl,
            thumbnailUrl,
            galleryUrls,
            isPublished,
            isFeatured,
        },
    });

    revalidatePath("/admin");
    revalidatePath("/");
    redirect("/admin");
}

export async function updateProject(id: string, formData: FormData, galleryUrls: string[], thumbnailUrl: string | null) {
    await requireAdmin();

    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;
    const client = formData.get("client") as string;
    const categories = parseListField(formData.get("categories"));
    const technologies = parseListField(formData.get("technologies"));
    const liveUrl = (formData.get("liveUrl") as string) || null;
    const githubUrl = (formData.get("githubUrl") as string) || null;
    const isPublished = formData.get("isPublished") === "on";
    const isFeatured = formData.get("isFeatured") === "on";

    await prisma.project.update({
        where: { id },
        data: {
            title,
            slug,
            description,
            client,
            categories: categories.length ? categories : ["UI/UX Design"],
            technologies,
            liveUrl,
            githubUrl,
            thumbnailUrl,
            galleryUrls,
            isPublished,
            isFeatured,
        },
    });

    revalidatePath("/admin");
    revalidatePath("/");
    redirect("/admin");
}

// Public-facing fetch: defaults to published-only. Admin screens pass includeDrafts: true explicitly.
export async function getProjects({ includeDrafts = false }: { includeDrafts?: boolean } = {}) {
    return await prisma.project.findMany({
        where: includeDrafts ? {} : { isPublished: true },
        orderBy: [
            { isFeatured: "desc" },
            { createdAt: "desc" }
        ],
    });
}

export async function getProjectById(id: string) {
    return await prisma.project.findUnique({
        where: { id },
    });
}

export async function getProjectBySlug(slug: string) {
    return await prisma.project.findUnique({
        where: { slug },
    });
}

export async function deleteProject(id: string) {
    await requireAdmin();
    await prisma.project.delete({
        where: { id },
    });
    revalidatePath("/admin");
    revalidatePath("/");
}
