import { getProcessSteps, deleteProcessStep } from "@/actions/process";
import AdminList from "@/components/AdminList";

export default async function AdminProcessPage() {
    const steps = await getProcessSteps();

    return (
        <AdminList
            title="Workflow Steps"
            addHref="/admin/process/new"
            addLabel="+ Add Step"
            empty="No steps yet."
            items={steps.map((s) => ({
                id: s.id,
                title: s.title,
                detail: s.description,
                remove: deleteProcessStep.bind(null, s.id),
            }))}
        />
    );
}
