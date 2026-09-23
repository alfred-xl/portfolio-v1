import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
    { href: "#about", label: "About" },
    { href: "#featured-work", label: "Work" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#skills", label: "Stack" },
    { href: "#contact", label: "Contact" },
];

export default function PortfolioLayout({ children }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { auth } = usePage().props;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="portfolio-shell grain min-h-screen overflow-x-hidden font-body text-[#F3F0E7]">
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
                    scrolled || menuOpen
                        ? "border-[#F3F0E7]/10 bg-[#111111]/82 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                        : "border-transparent bg-[#111111]/35 backdrop-blur-md"
                }`}
            >
                <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-6">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-3"
                        aria-label="Boateng Alfred home"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#60989B]/30 bg-[#232323] font-display text-[14px] font-bold text-[#F3F0E7] md:hidden">
                            BA<span className="text-[#60989B]">.</span>
                        </span>
                        <span className="hidden md:block">
                            <span className="block font-display text-[15px] font-bold leading-tight tracking-wide text-[#F3F0E7]">
                                Boateng Alfred
                            </span>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1A1]">
                                Full-stack Developer
                            </span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-7 md:flex">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#CECAC8]/70 transition-colors hover:text-[#F3F0E7]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        {auth?.user && (
                            <Link
                                href={route("admin.dashboard")}
                                className="rounded-sm border border-[#60989B]/25 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[#CECAC8] transition-all hover:border-[#60989B]/55 hover:text-[#F3F0E7]"
                            >
                                Dashboard
                            </Link>
                        )}
                        <a
                            href="#contact"
                            className="rounded-sm border border-[#60989B]/35 bg-[#285C70] px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#F3F0E7] transition-all hover:border-[#60989B]/70 hover:bg-[#60989B]/35"
                        >
                            Let's Talk
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#F3F0E7]/10 bg-[#232323]/70 md:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        <span className="flex flex-col gap-1.5">
                            <span
                                className={`block h-px w-5 bg-[#F3F0E7] transition-transform duration-300 ${
                                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                                }`}
                            />
                            <span
                                className={`block h-px w-5 bg-[#F3F0E7] transition-opacity duration-300 ${
                                    menuOpen ? "opacity-0" : ""
                                }`}
                            />
                            <span
                                className={`block h-px w-5 bg-[#F3F0E7] transition-transform duration-300 ${
                                    menuOpen
                                        ? "-translate-y-[7px] -rotate-45"
                                        : ""
                                }`}
                            />
                        </span>
                    </button>
                </div>

                <div
                    className={`overflow-hidden border-t border-[#F3F0E7]/8 transition-[max-height] duration-300 md:hidden ${
                        menuOpen ? "max-h-96" : "max-h-0"
                    }`}
                >
                    <nav className="mx-auto flex max-w-6xl flex-col gap-2 bg-[#111111]/96 px-5 py-5">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-sm px-1 py-3 font-mono text-[12px] uppercase tracking-[0.18em] text-[#CECAC8] transition-colors hover:text-[#F3F0E7]"
                            >
                                {link.label}
                            </a>
                        ))}
                        {auth?.user && (
                            <Link
                                href={route("admin.dashboard")}
                                className="rounded-sm border border-[#60989B]/25 px-3 py-3 font-mono text-[11px] uppercase tracking-widest text-[#CECAC8]"
                            >
                                Dashboard
                            </Link>
                        )}
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <footer className="border-t border-[#F3F0E7]/8 px-5 py-8 sm:px-6">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                    <span className="font-display text-[13px] font-semibold tracking-wider text-[#CECAC8]">
                        BA<span className="text-[#60989B]">.</span>
                    </span>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1A1]">
                        &copy; {new Date().getFullYear()} Boateng Alfred. Built with
                        Laravel + React.
                    </p>
                    <a
                        href="#top"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1A1] transition-colors hover:text-[#60989B]"
                    >
                        Back to top
                    </a>
                </div>
            </footer>
        </div>
    );
}
