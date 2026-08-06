const trustItems = [
    {
        icon: (
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                    d="M12 3L4 7v5c0 5 3.6 9.3 8 10.3C16.4 21.3 20 17 20 12V7l-8-4z"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M9 12l2 2 4-4"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
        label: "HARERA Registered",
        value: "RC/REP/GGM/944/676/2025/47",
    },
    {
        icon: (
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect
                    x="3"
                    y="11"
                    width="18"
                    height="10"
                    rx="1"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                />
                <path
                    d="M9 21V11M15 21V11"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M3 11l9-8 9 8"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
        label: "Developer",
        value: "Krishna Group × Sumitomo Corp.",
    },
    {
        icon: (
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                />
                <circle cx="12" cy="9" r="2.5" stroke="#d6ae55" strokeWidth="1.5" />
            </svg>
        ),
        label: "Location",
        value: "Sector 36A, Gurgaon · NPR",
    },
    {
        icon: (
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect
                    x="3"
                    y="4"
                    width="18"
                    height="18"
                    rx="2"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                />
                <path
                    d="M16 2v4M8 2v4M3 10h18"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M8 15l2.5 2.5L16 13"
                    stroke="#d6ae55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
        label: "Construction Status",
        value: "Under Construction · Pre-Launch",
    },
]

export default function TrustStrip() {
    return (
        <section
            aria-label="Project trust indicators"
            className="border-y border-[#2e2c26] bg-[#1b1a16]"
        >
            <div className="mx-auto grid max-w-[1850px] grid-cols-2 divide-x divide-y divide-[#2e2c26] sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0">
                {trustItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 px-5 py-5 sm:px-7 sm:py-6">
                        <div className="shrink-0">{item.icon}</div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-[2px] text-[#6b6559] uppercase sm:text-[11px]">
                                {item.label}
                            </p>
                            <p className="mt-0.5 truncate text-[12px] font-medium text-[#ede8de] sm:text-[13px]">
                                {item.value}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
