"use client";

import { useState, useTransition } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { updateSiteSettings } from "@/actions/settings";

type SettingsFormProps = {
    settings: {
        id: string;
        name: string;
        headline: string;
        subtext: string;
        profileImage: string;
        whatsappNumber: string;
        contactEmail: string | null;
        githubUrl: string | null;
        linkedinUrl: string | null;
        showWhatsApp: boolean;
        showRateService: boolean;
        statYears?: string;
        statYearsLabel?: string;
        statProjects?: string;
        statProjectsLabel?: string;
        statReach?: string;
        statReachLabel?: string;
        statDedication?: string;
        statDedicationLabel?: string;
    };
};

export default function SettingsForm({ settings }: SettingsFormProps) {
    const [profileImage, setProfileImage] = useState(settings.profileImage);
    const [isPending, startTransition] = useTransition();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        startTransition(async () => {
            await updateSiteSettings(formData, profileImage);
            alert("Settings saved successfully!");
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-surface p-8 rounded-lg border border-[var(--line)]">
            <input type="hidden" name="id" value={settings.id} />

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Display Name</label>
                <input
                    name="name"
                    required
                    defaultValue={settings.name}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Main Headline</label>
                <textarea
                    name="headline"
                    required
                    rows={3}
                    defaultValue={settings.headline}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
                <p className="text-xs text-muted mt-1">Note: You can use line breaks (Enter) to format the headline</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Call to Action Subtext</label>
                <input
                    name="subtext"
                    required
                    defaultValue={settings.subtext}
                    className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground focus:border-accent-violet focus:outline-none transition"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">WhatsApp Number (e.g. +234...)</label>
                    <input
                        name="whatsappNumber"
                        required
                        defaultValue={settings.whatsappNumber}
                        className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Contact Email</label>
                    <input
                        name="contactEmail"
                        type="email"
                        defaultValue={settings.contactEmail || ""}
                        className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">GitHub URL</label>
                    <input
                        name="githubUrl"
                        type="url"
                        placeholder="https://github.com/yourusername"
                        defaultValue={settings.githubUrl || ""}
                        className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">LinkedIn URL</label>
                    <input
                        name="linkedinUrl"
                        type="url"
                        placeholder="https://linkedin.com/in/yourusername"
                        defaultValue={settings.linkedinUrl || ""}
                        className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-3 text-foreground focus:border-accent-violet focus:outline-none transition"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <h3 className="text-foreground font-medium">Hero Stats Bar</h3>
                <p className="text-muted text-sm">The 4 stat tiles shown under your hero section.</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                        <input name="statYears" defaultValue={settings.statYears || "3+"} placeholder="3+" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground text-sm mb-1 focus:border-accent-violet focus:outline-none transition" />
                        <input name="statYearsLabel" defaultValue={settings.statYearsLabel || "Years Experience"} placeholder="Label" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-muted text-xs focus:border-accent-violet focus:outline-none transition" />
                    </div>
                    <div>
                        <input name="statProjects" defaultValue={settings.statProjects || "20+"} placeholder="20+" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground text-sm mb-1 focus:border-accent-violet focus:outline-none transition" />
                        <input name="statProjectsLabel" defaultValue={settings.statProjectsLabel || "Projects Completed"} placeholder="Label" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-muted text-xs focus:border-accent-violet focus:outline-none transition" />
                    </div>
                    <div>
                        <input name="statReach" defaultValue={settings.statReach || "10K+"} placeholder="10K+" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground text-sm mb-1 focus:border-accent-violet focus:outline-none transition" />
                        <input name="statReachLabel" defaultValue={settings.statReachLabel || "Total Reach"} placeholder="Label" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-muted text-xs focus:border-accent-violet focus:outline-none transition" />
                    </div>
                    <div>
                        <input name="statDedication" defaultValue={settings.statDedication || "100%"} placeholder="100%" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-foreground text-sm mb-1 focus:border-accent-violet focus:outline-none transition" />
                        <input name="statDedicationLabel" defaultValue={settings.statDedicationLabel || "Dedication"} placeholder="Label" className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded p-2 text-muted text-xs focus:border-accent-violet focus:outline-none transition" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[var(--surface-2)] p-4 rounded border border-[var(--line)]">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-foreground font-medium">Show Floating WhatsApp</h3>
                        <p className="text-muted text-sm">Enable or disable the floating WhatsApp button on the site</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="showWhatsApp" defaultChecked={settings.showWhatsApp} className="sr-only peer" />
                        <div className="w-11 h-6 bg-[var(--muted)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-foreground font-medium">Show Rate Service</h3>
                        <p className="text-muted text-sm">Enable or disable the floating rate service popup</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" name="showRateService" defaultChecked={settings.showRateService} className="sr-only peer" />
                        <div className="w-11 h-6 bg-[var(--muted)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-foreground mb-2">Profile Image</label>
                <div className="flex items-center space-x-6">
                    <div className="w-24 h-24 relative overflow-hidden rounded-[50%] border-2 border-[var(--line)]">
                        <img src={profileImage} alt="Profile" className="object-cover w-full h-full" />
                    </div>

                    <CldUploadWidget
                        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                        signatureEndpoint="/api/upload"
                        onSuccess={(result) => {
                            if (typeof result.info === 'object' && result.info !== null && 'secure_url' in result.info) {
                                setProfileImage(result.info.secure_url as string);
                            }
                        }}
                    >
                        {({ open }) => (
                            <button type="button" onClick={() => open()} className="bg-[var(--surface-2)] text-foreground px-4 py-2 rounded hover:opacity-80 transition">
                                Upload New Image
                            </button>
                        )}
                    </CldUploadWidget>
                </div>
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-accent-violet text-white font-bold py-3 rounded mt-6 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isPending ? "Saving..." : "Save Settings"}
            </button>
        </form>
    );
}
