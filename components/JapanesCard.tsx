import Image from "next/image"

const amenities = [
    {
        image: "/maxEstate/1st.png",
        title: "Pool Bar",
        description:
            "Unwind at Max Estate elegant pool bar with refreshing drinks and serene vibes.",
    },
    {
        image: "/maxEstate/2nd.png",
        title: "Outdoor Gazebo",
        description: "Relax at the outdoor gazebo with serene surroundings and peaceful vibes.",
    },
    {
        image: "/maxEstate/waterscap.png",
        title: "Waterscape",
        description: "Enjoy the calming waterscape with serene views and relaxing ambiance.",
    },
    {
        image: "/maxEstate/hall.png",
        title: "Multipurpose Hall",
        description:
            "Host gatherings in the multipurpose hall with modern amenities and flexible space.",
    },
    {
        image: "/maxEstate/ampheria.png",
        title: "Amphitheatre",
        description: "Host gatherings and events in a versatile, well-designed open-air space.",
    },
    {
        image: "/maxEstate/maxkidswater.png",
        title: "Kid's Water Park",
        description: "Have fun at the kid's water park with safe and playful water features.",
    },
    {
        image: "/maxEstate/bg.png",
        title: "Mist Pond",
        description: "Relax by the mist pond with a calm and refreshing natural ambiance.",
    },
    {
        image: "/maxEstate/source.png",
        title: "Source Fountain",
        description: "Enjoy the source fountain with soothing water flow and serene vibes.",
    },
]

export default function ProjectAmenities() {
    return (
        <section
            id="amenities"
            className="w-full bg-[#f9f7f3] px-5 py-16 sm:px-9 md:py-20 lg:py-24"
        >
            {/* Heading */}
            <div className="mb-12 flex flex-col items-center text-center lg:mb-16">
                {/* Decorative arch */}
                <svg
                    aria-hidden="true"
                    width="32"
                    height="18"
                    viewBox="0 0 32 18"
                    fill="none"
                    className="mb-3 text-[#F37A21]"
                >
                    <path
                        d="M1 17C1 8.163 7.163 1 16 1s15 7.163 15 16"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>

                <p className="text-[11px] font-bold tracking-[4px] text-[#F37A21] uppercase sm:text-[12px]">
                    Project Amenities
                </p>

                <h2 className="mt-4 font-serif text-[34px] leading-[1.15] font-normal tracking-[-0.5px] text-[#1a1714] sm:text-[42px] lg:text-[50px]">
                    Indulge in a Life of Curated Luxury
                </h2>

                <p className="mt-4 max-w-[700px] text-[15px] leading-[1.8] text-[#6b655d] sm:text-[16px]">
                    Every corner of The Forest Reserve is designed to elevate everyday living — from
                    tranquil water features to vibrant social spaces.
                </p>
            </div>

            {/* Cards grid */}
            <div className="mx-auto max-w-[1400px] border border-[#e2ddd6]">
                <div className="grid grid-cols-2 divide-x divide-y divide-[#e2ddd6] lg:grid-cols-4">
                    {amenities.map((amenity) => (
                        <div
                            key={amenity.title}
                            className="flex flex-col items-center px-5 py-10 text-center sm:px-8 sm:py-12"
                        >
                            {/* Circular icon image */}
                            <div className="relative h-[90px] w-[90px] overflow-hidden rounded-full sm:h-[100px] sm:w-[100px]">
                                <Image
                                    src={amenity.image}
                                    alt={amenity.title}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 1024px) 100px, 90px"
                                    className="object-cover"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="mt-5 text-[12px] font-bold tracking-[2.5px] text-[#F37A21] uppercase sm:text-[13px]">
                                {amenity.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 max-w-[220px] text-[13px] leading-[1.75] text-[#7a7268] sm:text-[14px]">
                                {amenity.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
