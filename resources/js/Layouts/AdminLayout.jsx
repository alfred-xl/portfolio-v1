// resources/js/Layouts/AdminLayout.jsx
import { Link, usePage, router } from "@inertiajs/react";

const NAV = [
    { href: "admin.dashboard", label: "Overview", icon: "⊞" },
    { href: "admin.projects.index", label: "Projects", icon: "◈" },
    { href: "admin.skills.index", label: "Skills", icon: "◎" },
    { href: "admin.about.edit", label: "About", icon: "◉" },
    { href: "admin.social-links.index", label: "Social Links", icon: "◌" },
];

function NavItem({ item }) {
    const { url } = usePage();
    const href = route(item.href);
    // Active if current URL starts with this route's path
    const isActive =
        url === href ||
        (item.href !== "admin.dashboard" &&
            url.startsWith(new URL(href, location.origin).pathname));

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-4 py-2.5 text-[12.5px] font-mono tracking-wide transition-all rounded-sm ${
                isActive
                    ? "text-white bg-blue-500/10 border-l-2 border-blue-500"
                    : "text-white/35 hover:text-white/70 hover:bg-white/4 border-l-2 border-transparent"
            }`}
        >
            <span className="text-base leading-none">{item.icon}</span>
            <span className="tracking-widest uppercase text-[11px]">
                {item.label}
            </span>
        </Link>
    );
}

export default function AdminLayout({ children, title }) {
    const { auth, flash } = usePage().props;

    const logout = () => {
        router.post(route("logout"));
    };

    return (
        <div className="min-h-screen bg-[#050507] text-[#e2e0dc] flex font-body">
            {/* ── Sidebar ───────────────────────────────────────────────────── */}
            <aside className="w-56 bg-[#0c0c10] border-r border-white/6 flex flex-col flex-shrink-0 fixed h-full z-40">
                {/* Brand */}
                <div className="px-5 py-5 border-b border-white/6">
                    <Link
                        href={route("home")}
                        className="flex items-center gap-2 group"
                    >
                        <span className="font-display text-[14px] font-bold text-white tracking-wider">
                            BA<span className="text-blue-500">.</span>
                        </span>
                        <span className="text-[10px] font-mono text-white/25 tracking-widest uppercase group-hover:text-white/40 transition-colors">
                            Admin
                        </span>
                    </Link>
                </div>

                {/* Nav */}
                <nav className="flex-1 py-4 px-3 flex flex-col gap-0.5">
                    {NAV.map((item) => (
                        <NavItem key={item.href} item={item} />
                    ))}
                </nav>

                {/* User / Logout */}
                <div className="border-t border-white/6 px-4 py-4">
                    <div className="text-[11px] font-mono text-white/25 tracking-widest uppercase mb-2 truncate">
                        {auth?.user?.email}
                    </div>
                    <button
                        onClick={logout}
                        className="text-[11px] font-mono text-white/30 hover:text-red-400 tracking-widest uppercase transition-colors"
                    >
                        Logout →
                    </button>
                </div>
            </aside>

            {/* ── Main ──────────────────────────────────────────────────────── */}
            <div className="flex-1 ml-56">
                {/* Topbar */}
                <div className="sticky top-0 z-30 bg-[#050507]/95 backdrop-blur-sm border-b border-white/6 px-8 h-14 flex items-center justify-between">
                    <h1 className="font-display text-[13px] font-semibold text-white/60 tracking-widest uppercase">
                        {title}
                    </h1>
                    <Link
                        href={route("home")}
                        target="_blank"
                        className="font-mono text-[10px] text-white/25 hover:text-blue-400 tracking-widest uppercase transition-colors"
                    >
                        View Portfolio ↗
                    </Link>
                </div>

                {/* Flash messages */}
                {flash?.success && (
                    <div className="mx-8 mt-4 px-4 py-3 bg-emerald-500/10 border border-emerald-500/25 rounded text-[13px] text-emerald-400 font-mono tracking-wide">
                        ✓ {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="mx-8 mt-4 px-4 py-3 bg-red-500/10 border border-red-500/25 rounded text-[13px] text-red-400 font-mono tracking-wide">
                        ✗ {flash.error}
                    </div>
                )}

                {/* Page content */}
                <div className="p-8">{children}</div>
            </div>
        </div>
    );
}
