import { useEffect, useRef } from "react";

export function SectionLabel({ index, label }) {
    return (
        <div className="flex items-center gap-4 mb-10 sm:mb-14">
            <span className="font-mono text-[11px] text-[#60989B] tracking-[0.2em] uppercase">
                {label}
            </span>
            <div className="h-px w-12 bg-[#60989B]/35 sm:w-16" />
            <span className="font-mono text-[11px] text-[#A1A1A1] tracking-widest">
                {String(index).padStart(2, "0")}
            </span>
        </div>
    );
}

export function RevealWrapper({ children, delay = 0, className = "" }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const timer = window.setTimeout(
                        () => el.classList.add("visible"),
                        delay,
                    );
                    observer.unobserve(el);
                    return () => window.clearTimeout(timer);
                }
            },
            { threshold: 0.12 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <div ref={ref} className={`reveal ${className}`}>
            {children}
        </div>
    );
}

export function Badge({ children, variant = "default" }) {
    const variants = {
        default: "bg-[#F3F0E7]/6 text-[#CECAC8] border-[#F3F0E7]/10",
        live: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
        demo: "bg-[#285C70]/20 text-[#CECAC8] border-[#60989B]/25",
        featured: "bg-[#60989B]/14 text-[#F3F0E7] border-[#60989B]/35",
        app: "bg-[#F3F0E7]/7 text-[#CECAC8] border-[#F3F0E7]/12",
    };

    return (
        <span
            className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${variants[variant]}`}
        >
            {children}
        </span>
    );
}

export function Tag({ children }) {
    return (
        <span className="rounded-sm border border-[#F3F0E7]/10 bg-[#111111]/55 px-2.5 py-1 font-mono text-[10.5px] tracking-wide text-[#CECAC8]">
            {children}
        </span>
    );
}

export function AdminInput({ label, error, className = "", ...props }) {
    return (
        <div className={className}>
            {label && (
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-white/35">
                    {label}
                </label>
            )}
            <input
                className="w-full rounded-sm border border-white/8 bg-[#0c0c10] px-3.5 py-2.5 font-body text-[13px] text-white/80 outline-none transition-colors placeholder:text-white/20 focus:border-[#60989B]/60 focus:ring-1 focus:ring-[#60989B]/20"
                {...props}
            />
            {error && (
                <p className="mt-1 font-mono text-[11px] text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}

export function AdminTextarea({
    label,
    error,
    rows = 5,
    className = "",
    ...props
}) {
    return (
        <div className={className}>
            {label && (
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-white/35">
                    {label}
                </label>
            )}
            <textarea
                rows={rows}
                className="w-full resize-y rounded-sm border border-white/8 bg-[#0c0c10] px-3.5 py-2.5 font-body text-[13px] text-white/80 outline-none transition-colors placeholder:text-white/20 focus:border-[#60989B]/60 focus:ring-1 focus:ring-[#60989B]/20"
                {...props}
            />
            {error && (
                <p className="mt-1 font-mono text-[11px] text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}

export function AdminSelect({
    label,
    error,
    children,
    className = "",
    ...props
}) {
    return (
        <div className={className}>
            {label && (
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-white/35">
                    {label}
                </label>
            )}
            <select
                className="w-full rounded-sm border border-white/8 bg-[#0c0c10] px-3.5 py-2.5 font-body text-[13px] text-white/80 outline-none transition-colors focus:border-[#60989B]/60"
                {...props}
            >
                {children}
            </select>
            {error && (
                <p className="mt-1 font-mono text-[11px] text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}
