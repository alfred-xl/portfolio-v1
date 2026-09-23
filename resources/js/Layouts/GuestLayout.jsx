import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#050507] pt-6 sm:justify-center sm:pt-0">
            <div>
                <Link
                    href="/"
                    className="font-display text-[18px] font-bold text-white tracking-wider"
                >
                    BA<span className="text-blue-500">.</span>
                </Link>
            </div>
            <div className="mt-6 w-full overflow-hidden bg-[#0c0c10] border border-white/8 px-6 py-4 shadow-md sm:max-w-md sm:rounded-sm">
                {children}
            </div>
        </div>
    );
}
