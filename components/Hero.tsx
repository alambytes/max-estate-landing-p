import Image from "next/image"
import LeadForm from "./LeadForm"

const LP_TEL = "tel:+918886589000"

const USP_BULLETS = [
    "Indo-Japanese luxury by Krishna Group & Sumitomo Corporation",
    "Designed by Nikken Sekkei — Japan's No.1 architectural firm",
    "Premium 3LDK & 4LDK residences with Japanese-inspired planning",
    "HARERA registered · Dwarka Expressway, Sector 36A",
]

export default function Hero() {
    return (
        <section id="overview" className="relative w-full overflow-hidden bg-[#161513]">
            <Image
                src="/maxEstate/maxcover1.png"
                alt="maxEstate"
                fill
                preload
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Overlays */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-r from-black/50 via-black/35 to-black/15"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/10" />

            {/* Content grid */}
            <div className="relative z-10 mx-auto grid min-h-[calc(100vh-128px)] max-w-462.5 grid-cols-1 items-center gap-8 px-5 py-14 sm:px-9 lg:grid-cols-[1fr_420px] lg:gap-14 lg:py-16 xl:grid-cols-[1fr_460px]">
                {/* ── Left: Headline & info ──────────────────────── */}
                <div className="flex flex-col">
                    {/* Location badge */}
                    <div className="mb-7 inline-flex w-fit border border-zinc-200/60 px-4 py-2.5 text-[11px] font-semibold tracking-[3px] text-zinc-200 uppercase sm:text-[12px]">
                        Max Estates  · Sector 36A, Gurgaon
                    </div>

                    {/* Headline */}
                    <h1 className="font-serif text-[48px] leading-[0.95] font-normal tracking-[-2px] text-pretty text-white sm:text-[68px] md:text-[82px] lg:text-[96px] xl:text-[108px]">
                        Max Estates
                    </h1>

                    {/* USP list */}
                    <ul className="mt-8 flex flex-col gap-3" aria-label="Key highlights">
                        {USP_BULLETS.map((bullet) => (
                            <li
                                key={bullet}
                                className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#e8e0d0] sm:text-[15px]"
                            >
                                <span aria-hidden="true" className="mt-1 shrink-0 text-zinc-200">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M5 12l5 5L19 7"
                                            stroke="#16a34a"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </span>
                                {bullet}
                            </li>
                        ))}
                    </ul>

                    {/* Price & Payment strip */}
                    <div className="mt-8 inline-flex w-fit divide-x divide-white/20 overflow-hidden border border-white/20 backdrop-blur-sm">
                        <div className="flex flex-col px-5 py-3">
                            <span className="text-[9px] font-semibold tracking-[2px] text-white/60 uppercase">
                                Starting From
                            </span>
                            <span className="mt-0.5 text-[22px] leading-none font-bold tracking-tight text-white sm:text-[26px]">
                                ₹3.34 Cr<sup className="text-[13px] font-normal">*</sup>
                            </span>
                            <span className="mt-0.5 text-[9px] font-semibold tracking-[2px] text-white/60 uppercase">
                                Onwards
                            </span>
                        </div>
                        <div className="flex flex-col px-5 py-3">
                            <span className="text-[9px] font-semibold tracking-[2px] text-white/60 uppercase">
                                Payment Plan
                            </span>
                            <span className="mt-0.5 text-[22px] leading-none font-bold tracking-tight text-white sm:text-[26px]">
                                8.7 
                            </span>
                            <span className="mt-0.5 text-[9px] font-semibold tracking-[2px] text-white/60 uppercase">
                                &nbsp;
                            </span>
                        </div>
                    </div>
                </div>

                {/* ── Right: Lead form card ──────────────────────── */}
                <div className="relative bg-white px-7 py-8 shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:px-9 sm:py-10">
                    <LeadForm
                        title="Get Price List & Floor Plans"
                        subtitle="Exclusive details shared within 30 minutes. No spam, ever."
                    />

                    {/* Separator */}
                    <div className="my-6 flex items-center gap-3">
                        <div className="h-px flex-1 bg-gray-200" />
                        <span className="text-[11px] text-gray-400">or</span>
                        <div className="h-px flex-1 bg-gray-200" />
                    </div>

                    {/* Quick contact alternatives */}
                    <div className="flex flex-col gap-3">
                        <a
                            href={LP_TEL}
                            className="flex min-h-12 items-center justify-center gap-2.5 border border-gray-200 bg-transparent text-[13px] font-semibold tracking-[1.5px] text-gray-700 uppercase transition-[border-color,color] hover:border-gray-900 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:outline-none"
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
                            Call +91 888-658-9000
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
