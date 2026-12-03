import { Head } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { about, links, profile, projects } from "@/data/portfolio";

const TITLE = "Boateng Alfred — Full-stack developer";

const linkClass =
    "underline decoration-site-line decoration-1 underline-offset-[3px] transition-colors hover:text-site-accent hover:decoration-site-accent";

function ExternalLink({ href, className = linkClass, children }) {
    return (
        <a href={href} target="_blank" rel="noopener" className={className}>
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

function SocialLinks() {
    return (
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {links.map((link) => (
                <li key={link.label}>
                    <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </li>
            ))}
            <li>
                <a href={`mailto:${profile.email}`} className={linkClass}>
                    Email
                </a>
            </li>
        </ul>
    );
}

function Section({ id, label, children }) {
    return (
        <section aria-labelledby={`${id}-heading`} className="mt-16">
            <h2
                id={`${id}-heading`}
                className="mb-6 text-[14px] font-normal text-site-muted"
            >
                {label}
            </h2>
            {children}
        </section>
    );
}

function CopyEmail() {
    const [copied, setCopied] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 1600);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="ml-2 inline-flex items-center rounded border border-site-line px-2 py-0.5 align-middle text-[13px] text-site-muted transition-colors hover:text-site-fg"
        >
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
    );
}

export default function Home() {
    return (
        <>
            <Head title={TITLE} />

            <div className="min-h-screen bg-site-bg font-site text-[15px] leading-[1.6] text-site-fg antialiased sm:text-base">
                <div className="fade-in mx-auto max-w-[640px] px-6 pb-16 pt-12 sm:pt-24">
                    <header>
                        {profile.photo && (
                            <img
                                src={profile.photo}
                                alt={profile.name}
                                width="52"
                                height="52"
                                className="mb-5 h-[52px] w-[52px] rounded-full object-cover"
                            />
                        )}
                        <h1 className="text-[19px] font-semibold leading-snug">
                            {profile.name}
                        </h1>
                        <p className="text-site-muted">{profile.role}</p>

                        <div className="mt-6 space-y-3">
                            <p>{profile.intro.join(" ")}</p>
                            <p className="flex items-start gap-2">
                                <span
                                    aria-hidden="true"
                                    className="mt-[0.6em] inline-block h-2 w-2 shrink-0 rounded-full bg-site-dot"
                                />
                                {profile.availability}
                            </p>
                        </div>

                        <div className="mt-6">
                            <SocialLinks />
                        </div>
                    </header>

                    <main>
                        <Section id="work" label="Work">
                            <ul className="divide-y divide-site-line border-y border-site-line">
                                {projects.map((project) => (
                                    <li key={project.name} className="py-6">
                                        <h3 className="font-semibold">
                                            <ExternalLink
                                                href={project.url}
                                                className="group inline-flex items-baseline gap-1 underline decoration-transparent decoration-1 underline-offset-[3px] transition-colors hover:decoration-site-fg"
                                            >
                                                {project.name}
                                                <span
                                                    aria-hidden="true"
                                                    className="inline-block text-site-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-site-fg motion-reduce:transition-none"
                                                >
                                                    ↗
                                                </span>
                                            </ExternalLink>
                                        </h3>
                                        <p className="mt-1">{project.description}</p>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section id="about" label="About">
                            <p>
                                {about.text}
                                {about.personal && ` ${about.personal}`}
                            </p>
                            <p className="mt-3 text-[14px] text-site-muted">
                                {about.stack.join(" · ")}
                            </p>
                        </Section>

                        <Section id="contact" label="Contact">
                            <p>
                                Have something to build? Email me at{" "}
                                <a
                                    href={`mailto:${profile.email}`}
                                    className={linkClass}
                                >
                                    {profile.email}
                                </a>
                                <CopyEmail />
                            </p>
                            <div className="mt-4">
                                <SocialLinks />
                            </div>
                        </Section>
                    </main>

                    <footer className="mt-16 text-[14px] text-site-muted">
                        © {new Date().getFullYear()} {profile.name}
                    </footer>
                </div>
            </div>
        </>
    );
}
