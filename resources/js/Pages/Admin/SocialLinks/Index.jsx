import { Head, useForm, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { AdminInput } from "@/Components/UI";

export default function SocialLinksIndex({ links }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        platform: "",
        label: "",
        url: "",
        sort_order: links.length,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.social-links.store"), { onSuccess: () => reset() });
    };
    const destroy = (link) => {
        if (!confirm(`Remove ${link.label}?`)) return;
        router.delete(route("admin.social-links.destroy", link.id));
    };

    return (
        <AdminLayout title="Social Links">
            <Head title="Admin — Social Links" />
            <div className="grid lg:grid-cols-2 gap-8">
                <div>
                    <h2 className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase mb-4">
                        Current Links ({links.length})
                    </h2>
                    <div className="bg-[#0c0c10] border border-white/6 rounded-sm divide-y divide-white/4">
                        {links.length === 0 && (
                            <div className="py-10 text-center font-mono text-[11px] text-white/15 tracking-widest uppercase">
                                No social links yet
                            </div>
                        )}
                        {links.map((link) => (
                            <div
                                key={link.id}
                                className="flex items-center justify-between px-5 py-4 hover:bg-white/2 transition-colors group"
                            >
                                <div>
                                    <div className="text-[13px] text-white/65 mb-0.5">
                                        {link.label}
                                    </div>
                                    <div className="font-mono text-[10px] text-white/25 truncate max-w-[260px]">
                                        {link.url}
                                    </div>
                                </div>
                                <button
                                    onClick={() => destroy(link)}
                                    className="font-mono text-[9px] text-white/15 hover:text-red-400 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all ml-4 flex-shrink-0"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase mb-4">
                        Add Link
                    </h2>
                    <form
                        onSubmit={submit}
                        className="bg-[#0c0c10] border border-white/6 rounded-sm p-6 space-y-4"
                    >
                        <AdminInput
                            label="Platform (e.g. github, linkedin, twitter)"
                            value={data.platform}
                            onChange={(e) =>
                                setData("platform", e.target.value)
                            }
                            placeholder="github"
                            error={errors.platform}
                            required
                        />
                        <AdminInput
                            label="Label"
                            value={data.label}
                            onChange={(e) => setData("label", e.target.value)}
                            placeholder="GitHub"
                            error={errors.label}
                            required
                        />
                        <AdminInput
                            label="URL"
                            type="url"
                            value={data.url}
                            onChange={(e) => setData("url", e.target.value)}
                            placeholder="https://github.com/yourusername"
                            error={errors.url}
                            required
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-mono text-[11px] py-2.5 rounded-sm tracking-widest uppercase transition-all"
                        >
                            {processing ? "Adding..." : "Add Link"}
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
