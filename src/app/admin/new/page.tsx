import BackButton from "@/components/BackButton";
import ProjectForm from "@/components/ProjectForm";

export default function NewProjectPage() {
    return (
        <div>
            <div className="flex items-center space-x-4 mb-6">
                <BackButton href="/admin" />
                <h1 className="font-serif text-3xl font-bold">Add New Project</h1>
            </div>
            <ProjectForm />
        </div>
    );
}
