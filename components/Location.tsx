import Image from "next/image"

const locationItems = [
    { place: "Dwarka Expressway", distance: "Direct Access" },
    { place: "Upcoming Global City", distance: "2.3 km" },
    { place: "Genesis Hospital", distance: "3 km" },
    { place: "N.S.P School", distance: "4 km" },
    { place: "Aarvy Healthcare Super Speciality Hospital", distance: "5 km" },
    { place: "Hero Honda Chowk", distance: "7 km" },
    { place: "Rajiv Chowk", distance: "9 km" },
    { place: "Medanta – The Medicity", distance: "10-12 km" },
    { place: "Sector 55–56 Metro Station", distance: "14 km" },
    { place: "Udyog Vihar", distance: "16 km" },
    { place: "DLF Cyber City", distance: "20 km" },
    { place: "Ambience Mall", distance: "20 km" },
    {place: "IGI Airport", distance: "24 km" },
]

export default function LocationSection() {
    return (
        <section
            id="location"
            className="w-full bg-[#f5f0e7] px-5 py-14 text-[#201d18] sm:px-9 md:py-18 lg:py-20"
        >
            <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
                {/* ── Left ─────────────────────────────────────── */}
                <div className="flex flex-col">
                    <p className="text-[11px] font-bold tracking-[4px] text-[#F37A21] uppercase sm:text-[12px]">
                        Location Advantages
                    </p>

                    <h2 className="mt-4 font-serif text-[30px] leading-[1.15] font-normal tracking-[-0.5px] text-[#1d1a16] sm:text-[36px] lg:text-[42px]">
                        Minutes From Everywhere in Gurgaon
                    </h2>

                    <p className="mt-4 max-w-[560px] text-[14px] leading-[1.85] text-[#625d55] sm:text-[15px]">
                       Max Estate 361 is strategically located in Sector 36A, directly connected to Dwarka Expressway and close to the upcoming Global City — offering convenient access to Gurugram’s leading healthcare, education, business and lifestyle destinations.
                    </p>

                    {/* Location list — 2 col grid */}
                    <ul className="mt-8 grid grid-cols-2 gap-x-8">
                        {locationItems.map((item) => (
                            <li
                                key={item.place}
                                className="flex items-center justify-between gap-2 border-b border-[#d9d1c2] py-3"
                            >
                                <span className="text-[13px] font-medium text-[#181612] sm:text-[14px]">
                                    {item.place}
                                </span>
                                <span className="shrink-0 text-[13px] font-bold text-[#d71924] sm:text-[14px]">
                                    {item.distance}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ── Right: Map ───────────────────────────────── */}
                <div className="relative min-h-[340px] w-full overflow-hidden rounded-sm bg-white shadow-[0_12px_40px_rgba(38,31,20,0.12)] sm:min-h-[420px] lg:min-h-[520px]">
                    <Image
                        src="/maxEstate/locationmaxestate361.png"
                        alt="Max Estate 361 location map"
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-contain p-4"
                    />
                </div>
            </div>
        </section>
    )
}
