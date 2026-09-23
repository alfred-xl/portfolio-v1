import { useForm } from "@inertiajs/react";
import { RevealWrapper, SectionLabel } from "@/Components/UI";

const PLATFORM_LABELS = {
    github: "GH",
    linkedin: "IN",
    twitter: "X",
    email: "EM",
};

export function ContactSection({ socialLinks }) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        recentlySuccessful,
    } = useForm({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("contact.store"), {
            onSuccess: () => reset(),
        });
    };

    return (
        <section id="contact" className="border-t border-[#F3F0E7]/8 px-5 py-24 sm:px-6 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <SectionLabel index={7} label="Contact" />

                <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    <RevealWrapper>
                        <h2 className="font-display text-[34px] font-bold leading-tight text-[#F3F0E7] sm:text-[50px]">
                            Have a product, dashboard, or website to build?
                        </h2>
                        <p className="mt-5 max-w-xl text-[16px] leading-8 text-[#CECAC8]">
                            Tell me what you are building, where the product is
                            now, and what needs to happen next. I will respond
                            with a practical path forward.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            {socialLinks?.map((link) => (
                                <a
                                    key={link.platform}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-3 rounded-sm border border-[#F3F0E7]/10 bg-[#232323]/72 px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest text-[#CECAC8] transition-all hover:border-[#60989B]/45 hover:text-[#F3F0E7]"
                                >
                                    <span className="text-[#60989B]">
                                        {PLATFORM_LABELS[link.platform] ?? "LN"}
                                    </span>
                                    {link.label}
                                </a>
                            ))}
                            {(!socialLinks || socialLinks.length === 0) &&
                                ["GitHub", "LinkedIn", "Email"].map((label) => (
                                    <span
                                        key={label}
                                        className="inline-flex min-h-11 items-center rounded-sm border border-[#F3F0E7]/8 px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest text-[#A1A1A1]"
                                    >
                                        {label}
                                    </span>
                                ))}
                        </div>
                    </RevealWrapper>

                    <RevealWrapper delay={100}>
                        <div className="rounded-md border border-[#F3F0E7]/8 bg-[#232323]/72 p-5 sm:p-6">
                            {recentlySuccessful && (
                                <div className="mb-5 rounded-sm border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 font-mono text-[12px] tracking-wide text-emerald-300">
                                    Message sent. I will get back to you soon.
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Name" error={errors.name}>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData("name", e.target.value)
                                            }
                                            placeholder="Your name"
                                            className={fieldClass}
                                        />
                                    </Field>
                                    <Field label="Email" error={errors.email}>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            placeholder="your@email.com"
                                            className={fieldClass}
                                        />
                                    </Field>
                                </div>

                                <Field label="Subject" error={errors.subject}>
                                    <input
                                        type="text"
                                        value={data.subject}
                                        onChange={(e) =>
                                            setData("subject", e.target.value)
                                        }
                                        placeholder="What is this about?"
                                        className={fieldClass}
                                    />
                                </Field>

                                <Field label="Message" error={errors.message}>
                                    <textarea
                                        rows={6}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData("message", e.target.value)
                                        }
                                        placeholder="Tell me about your project..."
                                        className={`${fieldClass} resize-y`}
                                    />
                                </Field>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex min-h-12 w-full items-center justify-center rounded-sm border border-[#60989B]/45 bg-[#285C70] px-6 py-3.5 font-mono text-[11px] uppercase tracking-widest text-[#F3F0E7] transition-all hover:border-[#60989B]/80 hover:bg-[#60989B]/35 disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    {processing ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        </div>
                    </RevealWrapper>
                </div>
            </div>
        </section>
    );
}

const fieldClass =
    "w-full rounded-sm border border-[#F3F0E7]/10 bg-[#111111] px-4 py-3.5 font-body text-[16px] text-[#F3F0E7] outline-none transition-colors placeholder:text-[#A1A1A1]/55 focus:border-[#60989B] focus:ring-1 focus:ring-[#60989B]/20";

function Field({ label, error, children }) {
    return (
        <div>
            <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1A1]">
                {label}
            </label>
            {children}
            {error && (
                <p className="mt-2 font-mono text-[11px] text-red-300">
                    {error}
                </p>
            )}
        </div>
    );
}
