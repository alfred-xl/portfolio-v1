import { ProjectCard } from "./ProjectCard";
import { RevealWrapper, SectionLabel } from "@/Components/UI";

export function ProjectsSection({ projects }) {
    const regularProjects = projects.filter((project) => !project.is_featured);
    const visibleProjects =
        regularProjects.length > 0 ? regularProjects : projects.slice(0, 6);

    return (
        <section id="projects" className="border-t border-[#F3F0E7]/8 px-5 py-24 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={5} label="More Projects" />

                <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <h2 className="font-display text-[30px] font-bold leading-tight text-[#F3F0E7] sm:text-[40px]">
                            Production-minded work across the stack.
                        </h2>
                        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#CECAC8]">
                            A broader look at web apps, dashboards, websites,
                            and integration work.
                        </p>
                    </div>
                </div>

                {visibleProjects.length > 0 ? (
                    <RevealWrapper>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {visibleProjects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                        </div>
                    </RevealWrapper>
                ) : (
                    <p className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/70 px-6 py-14 text-center font-mono text-[12px] uppercase tracking-widest text-[#A1A1A1]">
                        No projects yet. Add them in the dashboard.
                    </p>
                )}
            </div>
        </section>
    );
}
