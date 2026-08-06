import LeadForm from "./LeadForm"

const LP_PHONE = "8886589000"
const LP_PHONE_DISPLAY = "+91 888-658-9000"
const WA_LINK = `https://wa.me/918886589000?text=${encodeURIComponent(
    "Hi, I'm interested in Krisumi The Forest Reserve. Please share the details.",
)}`

export default function FinalCTA() {
    return (
        <section
            id="contact"
            className="w-full bg-[#090908] px-5 py-20 text-white sm:px-9 md:py-24 lg:py-28"
        >
            <div className="mx-auto grid w-full max-w-350 grid-cols-1 gap-14 lg:grid-cols-[1fr_460px] lg:gap-16 xl:gap-24">
                {/* Left: Heading & direct contacts */}
                <div className="flex flex-col justify-center">
                    {/* Label */}
                    <div className="mb-7 inline-flex w-fit bg-[#d10b2e] px-5 py-2.5">
                        <p className="text-[11px] font-semibold tracking-[3px] text-white uppercase">
                            Limited Inventory · Early Advantage
                        </p>
                    </div>

                    <h2 className="font-serif text-[36px] leading-[1.12] font-normal tracking-[-0.5px] text-pretty text-[#f8f6f1] sm:text-[46px] lg:text-[54px] xl:text-[60px]">
                        Step Into a Life Shaped by Nature, Design, and Quiet Luxury
                    </h2>

                    <p className="mt-6 max-w-150 text-[16px] leading-[1.8] font-light text-[#b0a88e] lg:text-[18px]">
                        Speak to our team for the latest floor plans, pricing, and exclusive
                        early-investor benefits. We typically respond within 30 minutes.
                    </p>

                    {/* Direct contact options */}
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <a
                            href={`tel:+${LP_PHONE}`}
                            className="flex min-h-15 items-center justify-center gap-3 border border-[#3d3a33] bg-transparent px-7 text-[13px] font-bold tracking-[2px] text-[#c5bfaf] uppercase transition-[border-color,color] hover:border-[#d6ae55] hover:text-[#d6ae55] focus-visible:ring-2 focus-visible:ring-[#d6ae55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090908] focus-visible:outline-none"
                        >
                            <svg
                                aria-hidden="true"
                                width="15"
                                height="15"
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
                            className="flex min-h-15 items-center justify-center gap-3 border border-[#25D366]/20 bg-transparent px-7 text-[13px] font-bold tracking-[2px] text-[#25D366] uppercase transition-[border-color] hover:border-[#25D366]/50 focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090908] focus-visible:outline-none"
                        >
                            <svg
                                aria-hidden="true"
                                width="18"
                                height="18"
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
                    </div>

                    {/* Urbanesta branding note */}
                    <p className="mt-10 text-[12px] leading-[1.7] text-zinc-400">
                        Presented by{" "}
                        <a
                            href="https://urbanesta.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-zinc-300 underline underline-offset-2 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090908] focus-visible:outline-none"
                        >
                            Urbanesta
                        </a>{" "}
                        - India&apos;s Best Real Estate Advisor. Your privacy is protected.
                    </p>
                </div>

                {/* Right: Form card */}
                <div className="relative border border-[#2a2826] bg-zinc-50 px-7 py-8 sm:px-9 sm:py-10">
                    <LeadForm
                        title="Book a Private Site Visit"
                        subtitle="We'll arrange an exclusive preview at your preferred time."
                    />
                </div>
            </div>
        </section>
    )
}
