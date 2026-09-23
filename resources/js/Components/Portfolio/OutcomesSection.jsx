import { RevealWrapper, SectionLabel } from "@/Components/UI";

const OUTCOMES = [
    "Production-ready admin dashboards",
    "Listing and marketplace workflows",
    "API, payment, and location integrations",
    "Responsive business websites",
    "Backend systems with clean data models",
];

export function OutcomesSection() {
    return (
        <section
            id="outcomes"
            className="border-t border-[#F3F0E7]/8 bg-[#111111]/45 px-5 py-24 sm:px-6 lg:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={6} label="Outcomes" />

                <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <RevealWrapper>
                        <h2 className="font-display text-[30px] font-bold leading-tight text-[#F3F0E7] sm:text-[42px]">
                            Selected outcomes, not placeholder testimonials.
                        </h2>
                        <p className="mt-4 text-[16px] leading-8 text-[#CECAC8]">
                            The strongest proof is in the systems a client can
                            use, maintain, and extend after launch.
                        </p>
                    </RevealWrapper>

                    <RevealWrapper delay={100}>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {OUTCOMES.map((outcome, index) => (
                                <article
                                    key={outcome}
                                    className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/72 p-6 transition-all hover:border-[#60989B]/35"
                                >
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60989B]">
                                        Outcome {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="mt-4 font-display text-[20px] font-bold leading-tight text-[#F3F0E7]">
                                        {outcome}
                                    </h3>
                                </article>
                            ))}
                        </div>
                    </RevealWrapper>
                </div>
            </div>
        </section>
    );
}
