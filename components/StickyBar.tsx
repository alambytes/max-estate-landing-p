const LP_PHONE = "8886589000"
const LP_PHONE_DISPLAY = "+91 888-658-9000"

export default function StickyBar() {
    return (
        <div
            className="fixed bottom-0 left-0 z-50 w-full md:hidden"
            role="region"
            aria-label="Quick contact actions"
        >
            <div className="grid grid-cols-3 border-t border-[#2a2a2a] bg-[#0d0c0b]">
                {/* Call */}
                <a
                    href={`tel:+${LP_PHONE}`}
                    className="flex touch-manipulation flex-col items-center justify-center gap-1 px-2 py-3.5 text-center transition-colors focus-visible:ring-2 focus-visible:ring-[#d6ae55] focus-visible:outline-none focus-visible:ring-inset active:bg-[#1a1a1a]"
                    aria-label={`Call ${LP_PHONE_DISPLAY}`}
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M6.62 10.79a15.54 15.54 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24a11.36 11.36 0 003.57.57c.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                            fill="#d6ae55"
                        />
                    </svg>
                    <span className="text-[10px] font-semibold tracking-[1px] text-[#d6ae55] uppercase">
                        Call
                    </span>
                </a>

                {/* Get Price (center - most prominent) */}
                <a
                    href="#contact"
                    className="flex touch-manipulation flex-col items-center justify-center gap-1 bg-[#d6ae55] px-2 py-3.5 text-center transition-colors focus-visible:ring-2 focus-visible:ring-[#0d0c0b] focus-visible:outline-none focus-visible:ring-inset active:bg-[#c49e48]"
                    aria-label="Get price list and floor plans"
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M9 12h6M9 16h4M8 4H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2M8 4a2 2 0 012-2h4a2 2 0 012 2M8 4h8"
                            stroke="#0d0c0b"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="text-[10px] font-bold tracking-[1px] text-[#0d0c0b] uppercase">
                        Get Price
                    </span>
                </a>

                {/* WhatsApp */}
                <a
                    href={`https://wa.me/918886589000?text=${encodeURIComponent("Hi, I'm interested in Krisumi The Forest Reserve. Please share the details.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex touch-manipulation flex-col items-center justify-center gap-1 px-2 py-3.5 text-center transition-colors focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:outline-none focus-visible:ring-inset active:bg-[#1a1a1a]"
                    aria-label="Chat on WhatsApp"
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 32 32" fill="none">
                        <circle cx="16" cy="16" r="16" fill="#25D366" />
                        <path
                            d="M23.5 20.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.8.2-.2.3-.9 1-1.1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4-.1-.5-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.9 5.1 3.4 1.4 3.4.9 4 .9.6 0 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z"
                            fill="#fff"
                        />
                    </svg>
                    <span className="text-[10px] font-semibold tracking-[1px] text-[#25D366] uppercase">
                        WhatsApp
                    </span>
                </a>
            </div>

            {/* Safe area for devices with home indicator */}
            <div className="pb-safe bg-[#0d0c0b]" aria-hidden="true" />
        </div>
    )
}
