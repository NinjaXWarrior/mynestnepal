"use client";

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";



export default function ReusableGridFAQ({
    title,
    desc,
    data,
    titleClassName,
    buttonClick,
    buttonText,
    buttonClassName,
    faqTitleClassName

}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef([]);

    const faqData = data.map((feature) => ({
        question: feature.headline,
        answer: feature.description
    }));

    return (
        <section className="w-full bg-white text-zinc-900 py-8 md:py-24  sm:px-8 lg:px-16 selection:bg-blue-50">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                    <div className="space-y-6 lg:sticky lg:top-0 ">

                        <h2 className={cn(titleClassName)}>
                            {title}
                        </h2>
                        <p className="text-zinc-600 text-sm md:text-base leading-relaxed max-w-xl">
                            {desc}
                        </p>
                        {buttonText && 
                        <button
                         onClick={buttonClick} className={
                                cn("inline-flex items-center justify-center rounded-md bg-[#1A73E8] px-6 py-3 text-sm md:text-base font-semibold text-white transition-colors duration-200 hover:bg-[#1558b5]",
                                     buttonClassName)}>
                                        {buttonText}
                                        </button>
                        }
                    </div>

                    <div className="w-full ">
                        
                        <GsapFaq
                            py="py-2"
                            pr="pr-0"
                            data={faqData}
                            contentRefs={contentRefs}
                            activeIndex={activeIndex}
                            setActiveIndex={setActiveIndex}
                            titleClassName={cn("text-[#1A73E8]", faqTitleClassName)}

                        />
                    </div>
                </div>
            </div>
        </section>
    );
}