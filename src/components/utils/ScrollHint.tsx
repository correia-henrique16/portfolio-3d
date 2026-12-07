export function ScrollHint() {
    return (
        <div
            aria-hidden
            className="hero-hint pointer-events-none absolute left-1/2 top-[calc(100vh-4.5rem)] flex -translate-x-1/2 flex-col items-center gap-1 text-text2/60"
        >
            <svg className="h-6 w-6 animate-bounce" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
            </svg>
        </div>
    )
}