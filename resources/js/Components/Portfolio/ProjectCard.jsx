import { useState } from "react";
import { Badge, Tag } from "@/Components/UI";

function projectBadge(project) {
    if (project.is_featured) return { label: "Featured", variant: "featured" };
    if (project.live_url) return { label: "Web App", variant: "app" };
    if (project.github_url) return { label: "Demo", variant: "demo" };
    return { label: "Dashboard", variant: "default" };
}

function ProjectPreview({ project, featured, imgError, setImgError }) {
    if (project.image_url && !imgError) {
        return (
            <div
                className={`overflow-hidden bg-[#111111] ${
                    featured ? "min-h-[260px] lg:h-full" : "aspect-video"
                }`}
            >
                <img
                    src={project.image_url}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover opacity-[0.82] transition duration-500 group-hover:scale-[1.025] group-hover:opacity-100"
                    onError={() => setImgError(true)}
                />
            </div>
        );
    }

    return (
        <div
            className={`relative flex overflow-hidden bg-[#111111] ${
                featured ? "min-h-[260px] lg:h-full" : "aspect-video"
            }`}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(96,152,155,0.22),transparent_32%),linear-gradient(135deg,rgba(40,92,112,0.48),rgba(35,35,35,0.92))]" />
            <div className="relative m-5 flex flex-1 items-end rounded-sm border border-[#F3F0E7]/10 p-5">
                <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60989B]">
                        Project preview
                    </span>
                    <p className="mt-3 max-w-xs font-display text-[22px] font-bold leading-tight text-[#F3F0E7]">
                        {project.title}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function ProjectCard({ project, featured = false }) {
    const [imgError, setImgError] = useState(false);
    const badge = projectBadge(project);

    const content = (
        <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
                <Badge variant={badge.variant}>{badge.label}</Badge>
                {project.live_url && (
                    <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="font-mono text-[18px] leading-none text-[#A1A1A1] transition-all hover:-translate-y-0.5 hover:translate-x-0.5 hover:text-[#60989B]"
                    >
                        -&gt;
                    </a>
                )}
            </div>

            <h3
                className={`font-display font-bold leading-tight text-[#F3F0E7] transition-colors group-hover:text-[#CECAC8] ${
                    featured ? "text-[28px] sm:text-[34px]" : "text-[21px]"
                }`}
            >
                {project.title}
            </h3>

            <p
                className={`mt-4 flex-1 leading-7 text-[#CECAC8] ${
                    featured ? "text-[15.5px]" : "text-[14px]"
                }`}
            >
                {project.description}
            </p>

            {project.tech_stack?.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech_stack.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                    ))}
                </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F3F0E7]/8 pt-5">
                {project.live_url && (
                    <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10.5px] uppercase tracking-widest text-[#60989B] transition-colors hover:text-[#F3F0E7]"
                    >
                        Live Site
                    </a>
                )}
                {project.github_url && (
                    <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10.5px] uppercase tracking-widest text-[#A1A1A1] transition-colors hover:text-[#F3F0E7]"
                    >
                        GitHub
                    </a>
                )}
                {!project.live_url && !project.github_url && (
                    <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#A1A1A1]">
                        Link coming soon
                    </span>
                )}
            </div>
        </div>
    );

    return (
        <article
            className={`group overflow-hidden rounded-md border border-[#F3F0E7]/8 bg-[#232323]/76 transition-all duration-300 hover:-translate-y-1 hover:border-[#60989B]/35 hover:shadow-[0_24px_80px_rgba(96,152,155,0.12)] ${
                featured ? "grid lg:grid-cols-[1.08fr_0.92fr]" : "flex flex-col"
            }`}
        >
            <ProjectPreview
                project={project}
                featured={featured}
                imgError={imgError}
                setImgError={setImgError}
            />
            {content}
        </article>
    );
}
