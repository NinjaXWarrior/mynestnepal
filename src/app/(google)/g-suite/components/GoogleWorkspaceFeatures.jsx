"use client"
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

export default function GoogleWorkspaceFeatures() {
    // State to track the currently active feature
    const [activeIndex, setActiveIndex] = useState(0);
    // State to track the progress bar percentage (0 to 100)
    const [progress, setProgress] = useState(0);
    // State to track if user manually clicked (to skip the first auto-advance)
    const [isManualClick, setIsManualClick] = useState(false);

    const features = [
        {
            id: 0,
            title: "Custom business email",
            description: "Build a polished look with professional email addresses at your domain, like priya@yourcompany or sales@yourcompany.",
            image: "/images/optimized/g-suite/gsuite.webp",
            email: "lidia@cymbalstore.com",
            name: "Lidia",
            domainSuggestion: "Cymbalstore.com"},
        {
            id: 1,
            title: "Personalize your marketing emails with mail merge",
            description: "Reach your audience at scale with customized fields. Easily send mass emails that still feel personal and tailored to every recipient.",
            image: "/images/optimized/g-suite/gsuite.webp",

            email: "marketing@cymbalstore.com",
            name: "Alex",
            domainSuggestion: "Cymbalgrowth.com"},
        {
            id: 2,
            title: "Create custom email templates",
            description: "Save time and maintain brand consistency. Design beautiful, reusable layouts for newsletters, announcements, and updates.",
            image: "/images/optimized/g-suite/gsuite.webp",

            email: "design@cymbalstore.com",
            name: "Sarah",
            domainSuggestion: "Cymbaldesign.com"}
    ];

    // Total duration for each slide in milliseconds
    const duration = 5000;
    // How often the progress bar updates (every 50ms for smooth rendering)
    const intervalTime = 50;

    useEffect(() => {
        // Reset progress only when starting or after manual click
        setProgress(0);

        const progressInterval = setInterval(() => {
            setProgress((prevProgress) => {
                if (prevProgress >= 100) {
                    // Time's up! Move to the next feature index
                    setActiveIndex((prevIndex) => (prevIndex + 1) % features.length);
                    return 0;
                }
                return prevProgress + (intervalTime / duration) * 100;
            });
        }, intervalTime);

        return () => clearInterval(progressInterval);
    }, []);

    const handleFeatureClick = (index) => {
        setActiveIndex(index);
        setProgress(0);
        setIsManualClick(true);
    };

    const activeFeature = features[activeIndex];

    return (
        <div className=" flex flex-col items-center justify-center p-6 pt-10 sm:pt-12 lg:pt-16 text-gray-800">

            {/* Header */}
            <h2 className="mb-12 max-w-2xl text-center mx-auto">
                What's So Great About Our Google Workspace Plans?
            </h2>

            {/* Main Container */}
            <div className="w-full max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Left Side: Dynamic Mockup Presentation */}
                <div className="lg:col-span-7 flex justify-center relative min-h">

                    <Image
                        height={1200}
                        width={1200}
                        src={activeFeature.image}
                        alt="Workspace presentation"
                        className="w-full h-80 2xl:h-100 object-contain object-center"
                    />


                </div>

                {/* Right Side: Interactive Dropdown / Accordion Menu */}
                <div className="lg:col-span-5 space-y-4">
                    {features.map((item, index) => {
                        const isSelected = activeIndex === index;
                        return (
                            <div
                                key={item.id}
                                onClick={() => handleFeatureClick(index)}
                                className={`flex items-center gap-4  relative rounded-2xl cursor-pointer  transition-all duration-300 select-none `}
                            >
                                {/* Progress Indicator Sidebar Line */}
                                <div className={`
                    relative w-1  bg-gray-50  rounded-full overflow-hidden mt-1 shrink-0 ${isSelected ? "h-30!" : "h-8"}`}>
                                    {isSelected && (
                                        <div
                                            className="absolute top-0 left-0 w-full bg-blue-600 transition-all ease-linear rounded-full"
                                            style={{ height: `${progress}%` }}
                                        />
                                    )}
                                </div>

                                {/* Text Block Content */}
                                <div className="flex-1">
                                    <h3 className={`text-xl font-medium transition-colors duration-300 ${isSelected ? '' : ''
                                        }`}>
                                        {item.title}
                                    </h3>

                                    {/* Collapsible description with smooth scale transition effect */}
                                    <div className={`grid ${isSelected ? 'grid-rows-[1fr] opacity-100 mt-2 transition-all duration-500 linear' : 'grid-rows-[0fr] opacity-0 overflow-hidden'
                                        }`}>
                                        <p className="text-lg leading-relaxed text-[#5F6368] overflow-hidden">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}