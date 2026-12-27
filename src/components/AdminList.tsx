import DeleteAction from "./DeleteAction";

type Item = {
    id: string;
    title: string;
    detail: string;
    editHref?: string;
    remove: () => Promise<unknown>;
};

export default function AdminList({ title, addHref, addLabel, empty, items }: { title: string; addHref: string; addLabel: string; empty: string; items: Item[] }) {
    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold">{title}</h1>
                <a href={addHref} className="text-center whitespace-nowrap bg-accent-violet text-white px-5 py-3 rounded-lg font-semibold hover:opacity-90">
                    {addLabel}
                </a>
            </div>

            {items.length === 0 && <p className="text-muted">{empty}</p>}

            <ul className="space-y-4">
                {items.map((item) => (
                    <li key={item.id} className="bg-surface border border-[var(--line)] rounded-xl p-5">
                        <p className="font-semibold text-lg break-words">{item.title}</p>
                        <p className="text-muted text-sm mt-1 line-clamp-2">{item.detail}</p>
                        <div className="flex gap-2 mt-4">
                            {item.editHref && (
                                <a href={item.editHref} className="flex-1 text-center py-3 rounded-lg bg-accent-violet text-white text-sm font-semibold">Edit</a>
                            )}
                            <DeleteAction action={item.remove} label={item.title} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
