import { RevealWrapper, SectionLabel } from "@/Components/UI";

const VALUE_POINTS = [
    {
        title: "Product-focused",
        text: "I treat interface decisions, backend tradeoffs, and delivery details as parts of one product outcome.",
    },
    {
        title: "Clean backend architecture",
        text: "Laravel systems are structured around clear data flow, maintainable models, and dependable admin workflows.",
    },
    {
        title: "Responsive UI delivery",
        text: "React and Tailwind interfaces are built to stay readable, fast, and polished across real devices.",
    },
];

export function AboutSection({ about }) {
    const paragraphs = about?.content
        ? about.content.split("\n\n").filter(Boolean)
        : [
              "I am a full-stack developer who builds practical web products from first interface to production backend. My work sits at the point where product thinking, clean implementation, and reliable delivery meet.",
              "I focus on Laravel, React, Inertia, Tailwind, and MySQL for dashboards, listing platforms, business websites, admin systems, and API-powered products that need to be understandable after launch.",
          ];

    return (
        <section id="about" className="border-t border-[#F3F0E7]/8 px-5 py-24 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={2} label="About" />

                <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    <RevealWrapper>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60989B]">
                            How I work
                        </p>
                        <h2 className="mt-4 font-display text-[32px] font-bold leading-tight text-[#F3F0E7] sm:text-[42px]">
                            Full-stack delivery with product sense and system
                            discipline.
                        </h2>
                        {about?.cv_url && (
                            <a
                                href={about.cv_url}
                                download
                                className="mt-8 inline-flex rounded-sm border border-[#60989B]/35 bg-[#232323] px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-[#F3F0E7] transition-all hover:border-[#60989B]/70 hover:bg-[#285C70]/40"
                            >
                                Download CV
                            </a>
                        )}
                    </RevealWrapper>

                    <RevealWrapper delay={100}>
                        <div className="space-y-5">
                            {paragraphs.map((para, index) => (
                                <p
                                    key={index}
                                    className="text-[16px] leading-8 text-[#CECAC8]"
                                >
                                    {para}
                                </p>
                            ))}
                        </div>

                        <div className="mt-9 grid gap-4 sm:grid-cols-3">
                            {VALUE_POINTS.map((item) => (
                                <article
                                    key={item.title}
                                    className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/72 p-5 transition-all hover:border-[#60989B]/35 hover:bg-[#232323]"
                                >
                                    <h3 className="font-display text-[17px] font-bold text-[#F3F0E7]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-[13.5px] leading-6 text-[#A1A1A1]">
                                        {item.text}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </RevealWrapper>
                </div>
            </div>
        </section>
    );
}
