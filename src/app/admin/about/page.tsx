import { getAboutSettings } from "@/actions/about";
import AboutSettingsForm from "@/components/AboutSettingsForm";

export default async function AdminAboutPage() {
    const data = await getAboutSettings();

    return (
        <div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-8">Manage About Me Modal</h1>
            <AboutSettingsForm initialData={data} />
        </div>
    );
}
