import { RevealWrapper } from "@/Components/UI";

const STACK = ["Laravel", "React", "Inertia", "Tailwind", "MySQL"];
const METRICS = ["10+ Projects", "Full-stack", "Production-ready"];

export function HeroSection({ about }) {
    return (
        <section
            id="top"
            className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:pt-28"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[-8rem] top-32 h-[28rem] w-[28rem] rounded-full bg-[#60989B]/10 blur-3xl"
            />

            <RevealWrapper>
                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#60989B]/25 bg-[#111111]/55 px-4 py-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60989B] opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#60989B]" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CECAC8]">
                        Available for selected projects
                    </span>
                </div>

                <h1 className="max-w-4xl font-display text-[42px] font-bold leading-[1.04] text-[#F3F0E7] sm:text-[58px] lg:text-[70px]">
                    I build polished web products with Laravel, React & clean
                    system design.
                </h1>

                <p className="mt-6 max-w-2xl text-[16px] leading-8 text-[#CECAC8] sm:text-[17px]">
                    Full-stack developer focused on scalable dashboards,
                    listing platforms, business websites, admin systems, and
                    API-powered products.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                        href="#featured-work"
                        className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#60989B]/45 bg-[#285C70] px-6 py-3 text-center font-mono text-[11px] uppercase tracking-widest text-[#F3F0E7] transition-all hover:border-[#60989B]/80 hover:bg-[#60989B]/35"
                    >
                        View Selected Work
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#F3F0E7]/12 bg-[#232323]/70 px-6 py-3 text-center font-mono text-[11px] uppercase tracking-widest text-[#CECAC8] transition-all hover:border-[#60989B]/45 hover:text-[#F3F0E7]"
                    >
                        Contact Me
                    </a>
                    {about?.cv_url && (
                        <a
                            href={about.cv_url}
                            download
                            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#F3F0E7]/12 px-6 py-3 text-center font-mono text-[11px] uppercase tracking-widest text-[#CECAC8] transition-all hover:border-[#60989B]/45 hover:text-[#F3F0E7]"
                        >
                            Download CV
                        </a>
                    )}
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]">
                    Laravel / React / Inertia / Tailwind / MySQL
                </p>
            </RevealWrapper>

            <RevealWrapper delay={120}>
                <div className="portfolio-card teal-glow relative overflow-hidden rounded-md p-5 sm:p-6">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60989B]/70 to-transparent"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute right-[-7rem] top-[-8rem] h-64 w-64 rounded-full bg-[#60989B]/18 blur-3xl"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute bottom-[-7rem] left-[-8rem] h-64 w-64 rounded-full bg-[#285C70]/24 blur-3xl"
                    />

                    <div className="relative rounded-sm border border-[#F3F0E7]/8 bg-[#111111]/68 p-5">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60989B]">
                                    Developer profile
                                </p>
                                <h2 className="mt-4 font-display text-[28px] font-bold leading-tight text-[#F3F0E7]">
                                    Boateng Alfred
                                </h2>
                                <p className="mt-1 text-[14px] text-[#CECAC8]">
                                    Full-stack Developer
                                </p>
                            </div>
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#60989B]/30 bg-[#285C70]/40 font-display text-[16px] font-bold text-[#F3F0E7]">
                                BA
                            </div>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-2">
                            {STACK.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-sm border border-[#F3F0E7]/10 bg-[#232323]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#CECAC8]"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3">
                            {METRICS.map((metric) => (
                                <div
                                    key={metric}
                                    className="rounded-sm border border-[#F3F0E7]/8 bg-[#232323]/70 p-3 text-center"
                                >
                                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[#F3F0E7]">
                                        {metric}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 rounded-sm border border-[#60989B]/22 bg-[#285C70]/18 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60989B]">
                                Currently building
                            </p>
                            <p className="mt-3 text-[14px] leading-6 text-[#CECAC8]">
                                Admin dashboards, marketplace workflows, and
                                Laravel/Inertia products with clean data models.
                            </p>
                        </div>
                    </div>
                </div>
            </RevealWrapper>
        </section>
    );
}
