import { Head, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { AdminTextarea } from "@/Components/UI";

export default function AboutEdit({ about }) {
    const { data, setData, post, processing, errors } = useForm({
        content: about?.content ?? "",
        cv: null,
        _method: "PUT",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.about.update"), { forceFormData: true });
    };

    return (
        <AdminLayout title="About">
            <Head title="Admin — About" />
            <div className="max-w-2xl">
                <form
                    onSubmit={submit}
                    className="space-y-6"
                    encType="multipart/form-data"
                >
                    <AdminTextarea
                        label="Bio Content"
                        value={data.content}
                        onChange={(e) => setData("content", e.target.value)}
                        placeholder="Write your bio here. Separate paragraphs with a blank line."
                        error={errors.content}
                        rows={12}
                        required
                    />
                    <p className="font-mono text-[10px] text-white/20 -mt-3">
                        Separate paragraphs with a blank line — they render as
                        separate paragraphs on the site.
                    </p>
                    <div>
                        <label className="block font-mono text-[10px] text-white/35 tracking-widest uppercase mb-2">
                            CV / Resume (PDF)
                        </label>
                        {about?.cv_url && (
                            <a
                                href={about.cv_url}
                                target="_blank"
                                className="inline-block font-mono text-[11px] text-blue-400/60 hover:text-blue-400 tracking-widest uppercase mb-3 transition-colors"
                            >
                                Current CV ↗
                            </a>
                        )}
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => setData("cv", e.target.files[0])}
                            className="block w-full font-mono text-[11px] text-white/30 file:mr-4 file:py-2 file:px-4 file:border file:border-white/10 file:rounded-sm file:text-[10px] file:font-mono file:text-white/40 file:bg-transparent file:tracking-widest file:uppercase hover:file:border-blue-500/30 hover:file:text-blue-400 file:transition-all"
                        />
                        {errors.cv && (
                            <p className="mt-1 font-mono text-[11px] text-red-400">
                                {errors.cv}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-mono text-[11px] px-6 py-2.5 rounded-sm tracking-widest uppercase transition-all"
                    >
                        {processing ? "Saving..." : "Save About"}
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
}
