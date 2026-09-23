export default function PrimaryButton({
    className = "",
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={
                `inline-flex items-center justify-center bg-blue-500 hover:bg-blue-400
                disabled:opacity-50 disabled:cursor-not-allowed
                text-white font-mono text-[11px] tracking-widest uppercase
                px-5 py-2.5 rounded-sm transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-[#0c0c10]
                active:scale-[0.98] ` + className
            }
        >
            {children}
        </button>
    );
}
