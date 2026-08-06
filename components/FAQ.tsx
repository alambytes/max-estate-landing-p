type FAQ = {
    id: number
    question: string
    answer: string
}

const faqData: FAQ[] = [
    {
        id: 1,
        question: "What is Max Estate 361?",
        answer: "Max Estate 361 is a premium residential development by Max Estates in Sector 36A, Gurugram. The project has been planned as a forest-inspired community where spacious homes, landscaped greens, wellness spaces and everyday conveniences come together within one integrated development.",
    },
    {
        id: 2,
        question: "Where is Max Estate 361 located?",
        answer: "Max Estate 361 is located in Sector 36A, Gurugram, close to Dwarka Expressway. The location provides convenient connectivity to major business districts, healthcare facilities, schools, shopping destinations, Delhi and the Indira Gandhi International Airport.",
    },
    {
        id: 3,
        question: "What types of homes are available at Max Estate 361?",
        answer: "The project offers thoughtfully designed 3-bedroom and 4-bedroom residences along with spacious double-storey penthouses. The homes are planned for families looking for larger living spaces, privacy and premium lifestyle features.",
    },
    {
        id: 4,
        question: "Is Max Estate 361 RERA registered?",
        answer: "Yes, Max Estate 361 is registered with Haryana RERA. Its registration number is RC/REP/HARERA/GGM/1012/744/2025/115. Buyers should review the official RERA documents, approved plans and agreement terms before completing a booking.",
    },

    {
        id:5,
        question:"What is the expected possession date of Max Estate 361?",
        answer:"According to the Haryana RERA registration certificate, the registered completion date of the project phase is 30 September 2033. The possession timeline for an individual apartment should also be confirmed through the allotment letter and agreement for sale.",
    },
    {
        id:6,
        question:"What makes Max Estate 361 different from other projects on Dwarka Expressway?",
        answer:"One of the main highlights of Max Estate 361 is its forest-led design. The project includes more than 2,50,000 sq. ft. of landscaped greens, including a central forest with native plants and multiple species selected for Gurugram’s climate. It combines nature, wellness, sports and community living rather than focusing only on residential towers.",
    }

]

function FAQSection() {
    return (
        <section
            id="faqs"
            className="w-full bg-[#eee5d2] px-5 py-16 text-[#1c1915] sm:px-8 md:py-20 lg:px-11 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1220px]">
                {/* Heading */}
                <div className="text-center">
                    <p className="text-[11px] font-bold tracking-[4px] text-[#b27f17] uppercase sm:text-[12px]">
                        FAQs
                    </p>

                    <h2 className="mt-4 font-serif text-[28px] leading-[1.15] font-normal tracking-[-0.5px] text-pretty text-[#1c1915] sm:text-[34px] lg:text-[40px]">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* Questions */}
                <div className="mt-10 lg:mt-12">
                    {faqData.map((faq, index) => (
                        <details
                            key={faq.id}
                            name="krisumi-faq"
                            open={index === 0}
                            className="group border-b border-[#d4cbb9]"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-left focus-visible:ring-2 focus-visible:ring-[#d10d2e] focus-visible:ring-offset-4 focus-visible:outline-none sm:py-8 lg:py-9 [&::-webkit-details-marker]:hidden">
                                <span className="text-[18px] font-semibold text-[#15130f] sm:text-[20px] lg:text-[22px]">
                                    {faq.question}
                                </span>

                                {/* Plus / Cross icon */}
                                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center text-[#d10d2e]">
                                    <span className="absolute h-[3px] w-4 bg-current" />

                                    <span className="absolute h-4 w-[3px] bg-current transition-transform duration-300 group-open:rotate-90 motion-reduce:transition-none" />
                                </span>
                            </summary>

                            <p className="max-w-[1100px] pr-8 pb-8 text-[16px] leading-[1.9] font-light text-[#696259] sm:text-[18px] lg:pb-10 lg:text-[20px]">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FAQSection
