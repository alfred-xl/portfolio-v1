import { RevealWrapper, SectionLabel } from "@/Components/UI";

const CAPABILITIES = [
    {
        title: "Frontend Engineering",
        desc: "Responsive React and Inertia interfaces with strong component structure, accessible states, and polished interaction details.",
    },
    {
        title: "Backend Engineering",
        desc: "Laravel applications with clear MVC boundaries, validation, file handling, authorization, and maintainable feature flow.",
    },
    {
        title: "API Design & Integration",
        desc: "REST APIs and third-party integrations for payments, maps, messaging, data providers, and product workflows.",
    },
    {
        title: "Admin Dashboard Systems",
        desc: "Operational dashboards for managing users, listings, content, requests, reports, and business data.",
    },
    {
        title: "Database Architecture",
        desc: "Relational schemas, migrations, data integrity, query performance, and practical modeling for growing products.",
    },
    {
        title: "Cloud Deployment",
        desc: "Production setup, environment configuration, storage, queues, and deployment flows for Laravel applications.",
    },
    {
        title: "Scalable System Design",
        desc: "Systems planned around growth, caching, background work, clean data flow, and future maintenance.",
    },
];

export function CapabilitiesSection() {
    return (
        <section
            id="capabilities"
            className="border-t border-[#F3F0E7]/8 bg-[#111111]/45 px-5 py-24 sm:px-6 lg:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={3} label="Capabilities" />

                <div className="mb-10 max-w-3xl">
                    <h2 className="font-display text-[30px] font-bold leading-tight text-[#F3F0E7] sm:text-[42px]">
                        What can I build?
                    </h2>
                    <p className="mt-4 text-[16px] leading-8 text-[#CECAC8]">
                        Web products that combine polished interfaces,
                        dependable backend logic, and admin workflows clients
                        can actually operate.
                    </p>
                </div>

                <RevealWrapper>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {CAPABILITIES.map((cap, index) => (
                            <article
                                key={cap.title}
                                className="group rounded-md border border-[#F3F0E7]/8 bg-[#232323]/72 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#60989B]/38 hover:bg-[#232323]"
                            >
                                <span className="mb-5 inline-flex rounded-sm border border-[#60989B]/25 bg-[#285C70]/22 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#60989B]">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3 className="font-display text-[20px] font-bold text-[#F3F0E7] transition-colors group-hover:text-[#CECAC8]">
                                    {cap.title}
                                </h3>
                                <p className="mt-4 text-[14px] leading-7 text-[#CECAC8]">
                                    {cap.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                </RevealWrapper>
            </div>
        </section>
    );
}
