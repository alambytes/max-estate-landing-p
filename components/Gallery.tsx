import Image from "next/image"

type GalleryImage = {
    id: number
    src: string
    alt: string
}

const galleryImages: GalleryImage[] = [
    {
        id: 1,
        src: "/krisumi/gallery1.jpg",
        alt: "Krisumi The Forest Reserve project view in Sector 36A, Gurgaon",
    },
    {
        id: 2,
        src: "/krisumi/gallery2.jpg",
        alt: "Luxury residence at Krisumi The Forest Reserve",
    },
    {
        id: 3,
        src: "/krisumi/gallery3.jpg",
        alt: "Landscaped surroundings at Krisumi The Forest Reserve",
    },
    {
        id: 4,
        src: "/krisumi/gallery4.jpg",
        alt: "Amenities at Krisumi The Forest Reserve",
    },
    {
        id: 5,
        src: "/krisumi/gallery5.jpg",
        alt: "Indo-Japanese-inspired architecture at Krisumi The Forest Reserve",
    },
]

function GallerySection() {
    return (
        <section
            id="gallery"
            className="w-full bg-[#F37A21] px-5 py-16 text-white sm:px-8 md:py-20 lg:px-11 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1850px]">
                {/* Heading content */}
                <div className="mb-12 lg:mb-16">
                    <p className="text-[13px] font-semibold tracking-[5px] uppercase sm:text-[15px] lg:text-[17px]">
                        Gallery
                    </p>

                    <h2 className="mt-6 font-serif text-[42px] leading-[1.08] font-normal tracking-[-1px] sm:text-[54px] md:text-[64px] lg:text-[72px]">
                        Life at The Forest Reserve
                    </h2>
                </div>

                {/* Gallery layout */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:[grid-auto-rows:280px] lg:grid-cols-4 xl:[grid-auto-rows:320px]">
                    {galleryImages.map((image, index) => (
                        <div
                            key={image.id}
                            className={`group relative overflow-hidden bg-black/10 ${
                                index === 0
                                    ? "min-h-[420px] md:col-span-2 md:min-h-[520px] lg:row-span-2 lg:min-h-0"
                                    : "min-h-[280px] md:min-h-[320px] lg:min-h-0"
                            }`}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                loading="lazy"
                                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                            />

                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default GallerySection
