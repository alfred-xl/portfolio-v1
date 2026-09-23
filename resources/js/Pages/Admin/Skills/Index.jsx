import { Head, useForm, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { AdminInput, AdminSelect } from "@/Components/UI";

export default function SkillsIndex({ skills }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        category: "frontend",
        sort_order: skills.length,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.skills.store"), { onSuccess: () => reset() });
    };
    const destroy = (skill) => {
        if (!confirm(`Remove "${skill.name}"?`)) return;
        router.delete(route("admin.skills.destroy", skill.id));
    };

    return (
        <AdminLayout title="Skills">
            <Head title="Admin — Skills" />
            <div className="grid lg:grid-cols-2 gap-8">
                <div>
                    <h2 className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase mb-4">
                        Current Skills ({skills.length})
                    </h2>
                    <div className="bg-[#0c0c10] border border-white/6 rounded-sm divide-y divide-white/4">
                        {skills.length === 0 && (
                            <div className="py-10 text-center font-mono text-[11px] text-white/15 tracking-widest uppercase">
                                No skills yet
                            </div>
                        )}
                        {skills.map((skill) => (
                            <div
                                key={skill.id}
                                className="flex items-center justify-between px-5 py-3.5 hover:bg-white/2 transition-colors group"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase w-16">
                                        {skill.category}
                                    </span>
                                    <span className="text-[13px] text-white/65">
                                        {skill.name}
                                    </span>
                                </div>
                                <button
                                    onClick={() => destroy(skill)}
                                    className="font-mono text-[9px] text-white/15 hover:text-red-400 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase mb-4">
                        Add Skill
                    </h2>
                    <form
                        onSubmit={submit}
                        className="bg-[#0c0c10] border border-white/6 rounded-sm p-6 space-y-4"
                    >
                        <AdminInput
                            label="Skill Name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="e.g. Laravel"
                            error={errors.name}
                            required
                        />
                        <AdminSelect
                            label="Category"
                            value={data.category}
                            onChange={(e) =>
                                setData("category", e.target.value)
                            }
                            error={errors.category}
                        >
                            {[
                                "frontend",
                                "backend",
                                "database",
                                "cloud",
                                "tools",
                            ].map((c) => (
                                <option
                                    key={c}
                                    value={c}
                                    className="bg-[#0c0c10] capitalize"
                                >
                                    {c.charAt(0).toUpperCase() + c.slice(1)}
                                </option>
                            ))}
                        </AdminSelect>
                        <AdminInput
                            label="Sort Order"
                            type="number"
                            value={data.sort_order}
                            onChange={(e) =>
                                setData(
                                    "sort_order",
                                    parseInt(e.target.value) || 0,
                                )
                            }
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-mono text-[11px] py-2.5 rounded-sm tracking-widest uppercase transition-all"
                        >
                            {processing ? "Adding..." : "Add Skill"}
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
