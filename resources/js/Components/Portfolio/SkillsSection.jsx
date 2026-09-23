import { RevealWrapper, SectionLabel } from "@/Components/UI";

const CATEGORY_LABELS = {
    frontend: "Frontend",
    backend: "Backend",
    database: "Database",
    cloud: "Cloud",
    tools: "Tools",
};

const CATEGORY_ORDER = ["frontend", "backend", "database", "cloud", "tools"];

export function SkillsSection({ skills }) {
    const grouped = skills.reduce((acc, skill) => {
        const category = skill.category;
        if (!acc[category]) acc[category] = [];
        acc[category].push(skill);
        return acc;
    }, {});

    const categories = CATEGORY_ORDER.map((category) => [
        category,
        grouped[category] ?? [],
    ]).filter(([, items]) => items.length > 0);

    return (
        <section id="skills" className="border-t border-[#F3F0E7]/8 px-5 py-24 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={4} label="Stack" />

                <div className="mb-10 max-w-3xl">
                    <h2 className="font-display text-[30px] font-bold leading-tight text-[#F3F0E7] sm:text-[42px]">
                        What tools do I use?
                    </h2>
                    <p className="mt-4 text-[16px] leading-8 text-[#CECAC8]">
                        A focused stack for shipping Laravel/Inertia products
                        with reliable data, responsive UI, and practical
                        deployment workflows.
                    </p>
                </div>

                {categories.length > 0 ? (
                    <RevealWrapper>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                            {categories.map(([category, items]) => (
                                <article
                                    key={category}
                                    className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/72 p-5 transition-all hover:border-[#60989B]/35 hover:bg-[#232323]"
                                >
                                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60989B]">
                                        {CATEGORY_LABELS[category] ?? category}
                                    </h3>
                                    <ul className="mt-5 flex flex-wrap gap-2 lg:block lg:space-y-3">
                                        {items.map((skill) => (
                                            <li
                                                key={skill.id}
                                                className="rounded-sm border border-[#F3F0E7]/8 bg-[#111111]/45 px-3 py-2 text-[14px] font-medium text-[#F3F0E7] lg:border-0 lg:bg-transparent lg:px-0 lg:py-0"
                                            >
                                                {skill.name}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </RevealWrapper>
                ) : (
                    <p className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/70 px-6 py-12 text-center font-mono text-[12px] uppercase tracking-widest text-[#A1A1A1]">
                        Skills will appear here once they are added.
                    </p>
                )}
            </div>
        </section>
    );
}
