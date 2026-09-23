import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { AdminInput, AdminTextarea, AdminSelect } from "@/Components/UI";
import { useState } from "react";

export default function ProjectForm({ project }) {
    const isEditing = !!project;
    const [techInput, setTechInput] = useState("");

    const { data, setData, post, put, processing, errors } = useForm({
        title: project?.title ?? "",
        description: project?.description ?? "",
        live_url: project?.live_url ?? "",
        github_url: project?.github_url ?? "",
        tech_stack: project?.tech_stack ?? [],
        type: project?.type ?? "demo",
        is_featured: project?.is_featured ?? false,
        is_visible: project?.is_visible ?? true,
        sort_order: project?.sort_order ?? 0,
        image: null,
        _method: isEditing ? "PUT" : undefined,
    });

    const addTech = (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            const val = techInput.trim().replace(/,$/, "");
            if (val && !data.tech_stack.includes(val)) {
                setData("tech_stack", [...data.tech_stack, val]);
            }
            setTechInput("");
        }
    };

    const removeTech = (tech) => {
        setData(
            "tech_stack",
            data.tech_stack.filter((t) => t !== tech),
        );
    };

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            post(route("admin.projects.update", project.id), {
                forceFormData: true,
            });
        } else {
            post(route("admin.projects.store"), {
                forceFormData: true,
            });
        }
    };

    return (
        <AdminLayout title={isEditing ? "Edit Project" : "New Project"}>
            <Head title={isEditing ? "Edit Project" : "New Project"} />

            <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-8">
                    <Link
                        href={route("admin.projects.index")}
                        className="font-mono text-[10px] text-white/25 hover:text-white/50 tracking-widest uppercase transition-colors"
                    >
                        ← Projects
                    </Link>
                </div>

                <form
                    onSubmit={submit}
                    className="space-y-6"
                    encType="multipart/form-data"
                >
                    <AdminInput
                        label="Title"
                        value={data.title}
                        onChange={(e) => setData("title", e.target.value)}
                        placeholder="e.g. Nigeria Risk Index"
                        error={errors.title}
                        required
                    />

                    <AdminTextarea
                        label="Description"
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                        placeholder="A concise description of what this project does..."
                        error={errors.description}
                        rows={4}
                        required
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                        <AdminInput
                            label="Live URL"
                            type="url"
                            value={data.live_url}
                            onChange={(e) =>
                                setData("live_url", e.target.value)
                            }
                            placeholder="https://..."
                            error={errors.live_url}
                        />
                        <AdminInput
                            label="GitHub URL"
                            type="url"
                            value={data.github_url}
                            onChange={(e) =>
                                setData("github_url", e.target.value)
                            }
                            placeholder="https://github.com/..."
                            error={errors.github_url}
                        />
                    </div>

                    {/* Tech stack input */}
                    <div>
                        <label className="block font-mono text-[10px] text-white/35 tracking-widest uppercase mb-2">
                            Tech Stack
                        </label>
                        <div className="flex flex-wrap gap-2 mb-2">
                            {data.tech_stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-blue-400/70 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-sm"
                                >
                                    {tech}
                                    <button
                                        type="button"
                                        onClick={() => removeTech(tech)}
                                        className="text-blue-400/40 hover:text-red-400 transition-colors text-[11px] leading-none"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                        <input
                            type="text"
                            value={techInput}
                            onChange={(e) => setTechInput(e.target.value)}
                            onKeyDown={addTech}
                            placeholder="Type a technology and press Enter..."
                            className="w-full bg-[#0c0c10] border border-white/8 text-white/80 text-[13px] px-3.5 py-2.5 rounded-sm outline-none focus:border-blue-500/50 transition-colors placeholder:text-white/15"
                        />
                        <p className="mt-1 font-mono text-[10px] text-white/20">
                            Press Enter or comma to add each technology
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <AdminSelect
                            label="Type"
                            value={data.type}
                            onChange={(e) => setData("type", e.target.value)}
                            error={errors.type}
                        >
                            <option value="featured">Featured</option>
                            <option value="demo">Demo</option>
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
                            error={errors.sort_order}
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2.5 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) =>
                                    setData("is_featured", e.target.checked)
                                }
                                className="w-4 h-4 accent-blue-500"
                            />
                            <span className="font-mono text-[11px] text-white/40 tracking-widest uppercase group-hover:text-white/60 transition-colors">
                                Mark as Featured
                            </span>
                        </label>
                        <label className="flex items-center gap-2.5 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={data.is_visible}
                                onChange={(e) =>
                                    setData("is_visible", e.target.checked)
                                }
                                className="w-4 h-4 accent-blue-500"
                            />
                            <span className="font-mono text-[11px] text-white/40 tracking-widest uppercase group-hover:text-white/60 transition-colors">
                                Visible on Site
                            </span>
                        </label>
                    </div>

                    {/* Image upload */}
                    <div>
                        <label className="block font-mono text-[10px] text-white/35 tracking-widest uppercase mb-2">
                            Thumbnail Image
                        </label>
                        {project?.image_url && (
                            <img
                                src={project.image_url}
                                alt="Current"
                                className="w-32 h-20 object-cover rounded-sm mb-3 opacity-60 border border-white/8"
                            />
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData("image", e.target.files[0])
                            }
                            className="block w-full font-mono text-[11px] text-white/30 file:mr-4 file:py-2 file:px-4 file:border file:border-white/10 file:rounded-sm file:text-[10px] file:font-mono file:text-white/40 file:bg-transparent file:tracking-widest file:uppercase hover:file:border-blue-500/30 hover:file:text-blue-400 file:transition-all"
                        />
                        {errors.image && (
                            <p className="mt-1 font-mono text-[11px] text-red-400">
                                {errors.image}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-white/6">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-mono text-[11px] px-6 py-2.5 rounded-sm tracking-widest uppercase transition-all"
                        >
                            {processing
                                ? "Saving..."
                                : isEditing
                                  ? "Update Project"
                                  : "Create Project"}
                        </button>
                        <Link
                            href={route("admin.projects.index")}
                            className="font-mono text-[11px] text-white/25 hover:text-white/50 tracking-widest uppercase transition-colors"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
