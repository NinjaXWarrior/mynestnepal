import React from "react";
import Image from "next/image";

const steps = [
    {
        number: "1",
        title: "Sign up for free",
        description:
            'Click "Join Now", log in or sign up, and fill out the form to apply.',
        image: "/images/optimized/affiliates/first.png",
    },
    {
        number: "2",
        title: "Wait for approval",
        description:
            "We'll review your application and notify you when you're approved.",
        image: "/images/optimized/affiliates/second.png",
    },
    {
        number: "3",
        title: "Start selling and earn cash",
        description:
            "Access your dashboard and begin earning and promoting instantly.",
        image: "/images/optimized/affiliates/third.png",
    },
];

const StepsSection = () => {
    return (
        <section className="consistent px-6 py-12 md:py-16">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                    So, How Do I Get Started?
                </h2>
                <p className="text-gray-700 text-sm md:text-base font-medium max-w-xs mx-auto leading-relaxed">
                    It only takes 3 steps to start earning with the hosting.com affiliate
                    program.
                </p>
            </div>

            {/* Steps Container */}
            <div className="flex flex-col gap-6 ">
                {steps.map((step, index) => {
                    const isEven = index % 2 !== 0;
                    return (
                        <div
                            key={step.number}
                            className={`flex flex-col md:items-center gap-4 md:gap-10 rounded-xl bg-[#1A326D1A] sm:bg-white p-4 ${isEven ? "md:flex-row-reverse" : "md:flex-row"
                                }`}
                        >
                            {/* Image Container - Centered on mobile, sized for desktop */}
                            <div className="flex w-full md:w-1/2 justify-center hidden md:flex">
                                <Image
                                    quality={90}
                                    src={step.image}
                                    alt={step.title}
                                    width={400}
                                    height={400}
                                    className={`h-auto w-full max-w-[280px] ${isEven ? "md:max-w-[650px]" : "md:max-w-[450px]"} object-contain`}
                                />
                            </div>

                            {/* Text Container */}
                            <div className="flex flex-col md:flex-row items-start justify-center gap-4 md:w-1/2">
                                {/* Number Badge */}
                                <div className="flex-shrink-0 bg-[#F2F9FF] rounded-2xl md:rounded-full w-12 h-12 md:w-[3rem] md:h-[3rem] lg:size-[74px] flex items-center justify-center">
                                    <span className="text-2xl md:text-4xl lg:text-[40px] font-bold text-blue-500">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="text-left">
                                    <h3 className="text-xl md:text-3xl font-semibold text-gray-900 mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm md:text-base lg:text-md font-normal leading-relaxed max-w-sm">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default StepsSection;
