import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Dashboard({ stats, recentMessages }) {
    return (
        <AdminLayout title="Overview">
            <Head title="Admin — Dashboard" />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                {[
                    {
                        label: "Total Projects",
                        value: stats.projects,
                        accent: true,
                    },
                    { label: "Skills Listed", value: stats.skills },
                    { label: "Messages", value: stats.messages },
                    {
                        label: "Unread",
                        value: stats.unread,
                        accent: stats.unread > 0,
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="bg-[#0c0c10] border border-white/6 p-6 rounded-sm hover:border-white/10 transition-colors"
                    >
                        <div
                            className={`font-display text-[36px] font-bold leading-none mb-2 ${item.accent ? "text-blue-400" : "text-white/80"}`}
                        >
                            {item.value}
                        </div>
                        <div className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase">
                            {item.label}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-8">
                {[
                    {
                        href: route("admin.projects.create"),
                        label: "+ New Project",
                    },
                    {
                        href: route("admin.skills.index"),
                        label: "Manage Skills",
                    },
                    { href: route("admin.about.edit"), label: "Edit Bio" },
                ].map((action) => (
                    <Link
                        key={action.href}
                        href={action.href}
                        className="flex items-center justify-center py-3 bg-[#0c0c10] border border-white/6 hover:border-blue-500/30 hover:bg-blue-500/5 rounded-sm font-mono text-[11px] text-white/40 hover:text-blue-400 tracking-widest uppercase transition-all"
                    >
                        {action.label}
                    </Link>
                ))}
            </div>

            <div className="bg-[#0c0c10] border border-white/6 rounded-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-white/6">
                    <h2 className="font-mono text-[11px] text-white/35 tracking-[0.2em] uppercase">
                        Recent Messages
                    </h2>
                </div>
                {recentMessages.length === 0 ? (
                    <div className="px-6 py-10 text-center font-mono text-[11px] text-white/15 tracking-widest uppercase">
                        No messages yet
                    </div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/4">
                                {["Name", "Subject", "Date", "Status"].map(
                                    (h) => (
                                        <th
                                            key={h}
                                            className="text-left px-6 py-3 font-mono text-[9px] text-white/20 tracking-[0.2em] uppercase"
                                        >
                                            {h}
                                        </th>
                                    ),
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {recentMessages.map((msg) => (
                                <tr
                                    key={msg.id}
                                    className="border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors"
                                >
                                    <td className="px-6 py-3.5 text-[13px] text-white/65">
                                        {msg.name}
                                    </td>
                                    <td className="px-6 py-3.5 text-[12px] text-white/35 max-w-[200px] truncate">
                                        {msg.subject || "(no subject)"}
                                    </td>
                                    <td className="px-6 py-3.5 font-mono text-[11px] text-white/20">
                                        {new Date(
                                            msg.created_at,
                                        ).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <span
                                            className={`font-mono text-[9px] px-2 py-1 border rounded-sm tracking-widest uppercase ${msg.is_read ? "text-white/20 border-white/8" : "text-blue-400 border-blue-500/30 bg-blue-500/8"}`}
                                        >
                                            {msg.is_read ? "Read" : "New"}
                                        </span>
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
