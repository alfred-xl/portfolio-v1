import { Head, Link, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Badge } from "@/Components/UI";

export default function ProjectsIndex({ projects }) {
    const toggleFeatured = (project) => {
        router.patch(route("admin.projects.toggle-featured", project.id));
    };

    const destroy = (project) => {
        if (!confirm(`Delete "${project.title}"? This cannot be undone.`))
            return;
        router.delete(route("admin.projects.destroy", project.id));
    };

    return (
        <AdminLayout title="Projects">
            <Head title="Admin — Projects" />

            <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[11px] text-white/25 tracking-widest uppercase">
                    {projects.length} project{projects.length !== 1 ? "s" : ""}
                </p>
                <Link
                    href={route("admin.projects.create")}
                    className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-mono text-[11px] px-4 py-2 rounded-sm tracking-widest uppercase transition-all"
                >
                    + New Project
                </Link>
            </div>

            <div className="bg-[#0c0c10] border border-white/6 rounded-sm overflow-hidden">
                {projects.length === 0 ? (
                    <div className="py-16 text-center font-mono text-[11px] text-white/15 tracking-widest uppercase">
                        No projects yet. Add your first one.
                    </div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/6">
                                {[
                                    "Project",
                                    "Type",
                                    "Featured",
                                    "Visible",
                                    "Actions",
                                ].map((h) => (
                                    <th
                                        key={h}
                                        className="text-left px-5 py-3 font-mono text-[9px] text-white/20 tracking-[0.2em] uppercase"
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors"
                                >
                                    {/* Title */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            {project.image_url && (
                                                <img
                                                    src={project.image_url}
                                                    alt=""
                                                    className="w-8 h-8 object-cover rounded-sm opacity-60"
                                                />
                                            )}
                                            <span className="text-[13px] font-medium text-white/75">
                                                {project.title}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Type badge */}
                                    <td className="px-5 py-4">
                                        <Badge
                                            variant={
                                                project.type === "featured"
                                                    ? "live"
                                                    : "demo"
                                            }
                                        >
                                            {project.type}
                                        </Badge>
                                    </td>

                                    {/* Featured toggle */}
                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() =>
                                                toggleFeatured(project)
                                            }
                                            className={`w-8 h-4 rounded-full transition-colors relative ${
                                                project.is_featured
                                                    ? "bg-blue-500"
                                                    : "bg-white/10"
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${
                                                    project.is_featured
                                                        ? "left-4"
                                                        : "left-0.5"
                                                }`}
                                            />
                                        </button>
                                    </td>

                                    {/* Visible */}
                                    <td className="px-5 py-4">
                                        <span
                                            className={`font-mono text-[10px] tracking-widest ${project.is_visible ? "text-white/30" : "text-red-400/50"}`}
                                        >
                                            {project.is_visible
                                                ? "Yes"
                                                : "Hidden"}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <Link
                                                href={route(
                                                    "admin.projects.edit",
                                                    project.id,
                                                )}
                                                className="font-mono text-[10px] text-white/30 hover:text-blue-400 tracking-widest uppercase transition-colors"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => destroy(project)}
                                                className="font-mono text-[10px] text-white/20 hover:text-red-400 tracking-widest uppercase transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </AdminLayout>
    );
}
