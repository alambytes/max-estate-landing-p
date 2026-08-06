import Image from "next/image"

const LP_PHONE = "+918886589000"
const LP_PHONE_DISPLAY = "+91 888-658-9000"
const WA_LINK = `https://wa.me/918886589000?text=${encodeURIComponent(
    "Hi, I'm interested in Krisumi The Forest Reserve. Please share the details.",
)}`

export default function Header() {
    return (
        <header className="relative z-50 w-full">
            {/* Main bar */}
            <nav
                aria-label="Primary navigation"
                className="flex min-h-20 items-center justify-between gap-6 px-5 py-3 sm:px-9"
            >
                {/* Logo */}

                <a href="#overview" className="shrink-0">
                    <Image
                        src="/maxEstate/maxlogo.jpg"
                        alt="Krisumi The Forest Reserve"
                        width={190}
                        height={60}
                        className="h-10 w-auto object-contain sm:h-12"
                        preload
                    />
                </a>

                {/* Desktop anchor links (minimal) */}
                <div className="hidden items-center gap-8 lg:flex">
                    {[
                        { label: "Floor Plan", href: "#floor-plan" },
                        { label: "Location", href: "#location" },
                        { label: "FAQs", href: "#faqs" },
                    ].map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="hover:text-brand-red focus-visible:ring-brand-red text-[15px] font-semibold tracking-[1.5px] text-zinc-800 uppercase transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden shrink-0 items-center gap-4 md:flex">
                    <a
                        href={`tel:${LP_PHONE}`}
                        className="flex h-11 items-center gap-2.5 border border-zinc-300 px-5 text-[13px] font-semibold tracking-[1.5px] text-zinc-700 uppercase transition-[border-color,color] hover:border-zinc-700 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                        <svg
                            aria-hidden="true"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M6.62 10.79a15.54 15.54 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24A11.36 11.36 0 0020 16c.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                        {LP_PHONE_DISPLAY}
                    </a>

                    <a
                        href={WA_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 items-center gap-2.5 border border-[#25D366]/40 px-5 text-[13px] font-semibold tracking-[1.5px] text-[#25D366] uppercase transition-[border-color] hover:border-[#25D366] focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                        <svg
                            aria-hidden="true"
                            width="16"
                            height="16"
                            viewBox="0 0 32 32"
                            fill="none"
                        >
                            <circle cx="16" cy="16" r="16" fill="#25D366" />
                            <path
                                d="M23.5 20.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.8.2-.2.3-.9 1-1.1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4-.1-.5-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.9 5.1 3.4 1.4 3.4.9 4 .9.6 0 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z"
                                fill="#fff"
                            />
                        </svg>
                        WhatsApp Us
                    </a>

                    <a
                        href="#contact"
                        className="bg-[#F37A21] focus-visible:ring-[#F37A21] hidden h-11 shrink-0 items-center justify-center px-7 text-[13px] font-bold tracking-[2px] text-white uppercase transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none lg:inline-flex"
                    >
                        Book Site Visit
                    </a>
                </div>

                {/* Mobile CTA + hamburger */}
                <div className="flex items-center gap-3 lg:hidden">
                    <a
                        href="#contact"
                        className="shrink-0 items-center justify-center rounded-xs border border-[#F37A21] bg-[#F37A21] px-2 py-2 text-[12px] font-medium tracking-[2px] text-white uppercase transition-[background-color,border-color] duration-200 hover:border-zinc-800 hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-[#F37A21] focus-visible:ring-offset-2 focus-visible:outline-none lg:inline-flex"
                    >
                        Book Site Visit
                    </a>
                </div>
            </nav>
        </header>
    )
}
