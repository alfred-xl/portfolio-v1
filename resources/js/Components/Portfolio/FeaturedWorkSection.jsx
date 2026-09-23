import { ProjectCard } from "./ProjectCard";
import { RevealWrapper, SectionLabel } from "@/Components/UI";

export function FeaturedWorkSection({ projects }) {
    const featured = projects.filter((project) => project.is_featured);
    const preview = featured.length > 0 ? featured : projects.slice(0, 2);

    if (preview.length === 0) return null;

    return (
        <section
            id="featured-work"
            className="border-t border-[#F3F0E7]/8 bg-[#111111]/55 px-5 py-24 sm:px-6 lg:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={1} label="Featured Work" />

                <div className="mb-10 max-w-3xl">
                    <h2 className="font-display text-[32px] font-bold leading-tight text-[#F3F0E7] sm:text-[44px]">
                        Selected builds shaped around real product workflows.
                    </h2>
                    <p className="mt-4 text-[16px] leading-8 text-[#CECAC8]">
                        Case-study style snapshots of dashboards, platforms,
                        websites, and integration-heavy products built with a
                        full-stack approach.
                    </p>
                </div>

                <RevealWrapper>
                    <div className="grid gap-6">
                        {preview.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                featured
                            />
                        ))}
                    </div>
                </RevealWrapper>
            </div>
        </section>
    );
}
