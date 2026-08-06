import Image from "next/image"

const floorPlans = [
    {
        image: "/maxEstate/3bhk.png",
        title: "3 BHK Premium Residences",
        tag: "3 BHK",
    },
    {
        image: "/maxEstate/primium3.png",
        title: "3 BHK + Study Premium Residences",
        tag: "3 BHK+S",
    },
    {
        image: "/maxEstate/4.png",
        title: "4 BHK + Study Premium Penthouse",
        tag: "4 BHK+S",
    },
]

export default function FloorPlanSection() {
    return (
        <section
            id="floor-plan"
            className="w-full bg-[#eee5d2] px-5 py-14 sm:px-9 md:py-18 lg:py-20"
        >
            <div className="mx-auto w-full max-w-[1400px]">
                {/* Heading */}
                <div className="mx-auto max-w-[680px] text-center">
                    <p className="text-[11px] font-bold tracking-[4px] text-[#F37A21] uppercase sm:text-[12px]">
                        Floor Plan &amp; Payment Plan
                    </p>
                    <h2 className="mt-4 font-serif text-[28px] leading-[1.15] font-normal tracking-[-0.5px] text-[#191612] sm:text-[34px] lg:text-[40px]">
                        Thoughtfully Planned Homes,{" "}
                        <span className="block">Flexible Payment Options</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-[1.8] text-[#6b655d] sm:text-[15px]">
                        Configurations designed around light, ventilation and Japanese spatial
                        planning — with a payment plan built for simple ownership.
                    </p>
                </div>

                {/* Cards */}
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-7">
                    {floorPlans.map((plan) => (
                        <article
                            key={plan.tag}
                            className="flex flex-col rounded-lg bg-white shadow-[0_8px_32px_rgba(53,42,22,0.10)]"
                        >
                            {/* Image */}
                            <div className="relative h-[260px] w-full overflow-hidden rounded-t-lg border-b border-[#ececec] bg-white p-4 sm:h-[220px] lg:h-[260px]">
                                <Image
                                    src={plan.image}
                                    alt={plan.title}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 33vw, 100vw"
                                    className="object-contain p-2"
                                />
                            </div>

                            {/* Body */}
                            <div className="flex flex-1 flex-col p-5">
                                <span className="text-[11px] font-bold tracking-[2px] text-[#b27f17] uppercase">
                                    {plan.tag}
                                </span>
                                <h3 className="mt-1.5 text-[17px] leading-snug font-semibold text-[#1a1714] sm:text-[16px] lg:text-[18px]">
                                    {plan.title}
                                </h3>

                                {/* Buttons */}
                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <a
                                        href="#contact"
                                        className="flex min-h-[44px] items-center justify-center bg-[#F37A21] px-3 text-center text-[12px] font-bold tracking-[1.5px] text-white uppercase transition-colors hover:bg-[#F37A21] focus-visible:ring-2 focus-visible:ring-[#F37A21] focus-visible:ring-offset-2 focus-visible:outline-none"
                                    >
                                        Request Plan
                                    </a>
                                    <a
                                        href="#contact"
                                        className="flex min-h-[44px] items-center justify-center border border-[#F37A21] px-3 text-center text-[12px] font-bold tracking-[1.5px] text-[#F37A21] uppercase transition-[background-color,color] hover:bg-[#F37A21] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F37A21] focus-visible:ring-offset-2 focus-visible:outline-none"
                                    >
                                        Get Price List
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mx-auto mt-8 max-w-[700px] text-center text-[12px] leading-6 text-[#756f66]">
                    *Final unit sizes, pricing and payment schedule as per the latest cost sheet
                    approved by HARERA. Share your details to receive the current version.
                </p>
            </div>
        </section>
    )
}
