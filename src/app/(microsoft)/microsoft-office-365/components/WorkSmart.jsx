"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import Modal from "@/components/reusables/Modal";
import HoverButton from '@/components/ui/HoverButton';

export default function MicrosoftFeatures() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("default");

    // Array matching the SVG files visible in your directory structure
    const appIcons = [
        { name: "Copilot", src: "/revamp/microsoft-365/copilot.svg" },
        { name: "Excel", src: "/revamp/microsoft-365/excel.svg" },
        { name: "PowerPoint", src: "/revamp/microsoft-365/powerpoint.svg" },
        { name: "Outlook", src: "/revamp/microsoft-365/outlook.svg" },
        { name: "OneNote", src: "/revamp/microsoft-365/onenote.svg" },
        { name: "Defender", src: "/revamp/microsoft-365/defender.svg" },
        { name: "OneDrive", src: "/revamp/microsoft-365/onedrive.svg" },
        { name: "Clipchamp", src: "/revamp/microsoft-365/clipchamp.svg" },
        { name: "Designer", src: "/revamp/microsoft-365/designer.svg" },
        { name: "Planner", src: "/revamp/microsoft-365/planner.svg" },
        { name: "Teams", src: "/revamp/microsoft-365/teams.svg" },
        { name: "Word", src: "/revamp/microsoft-365/word.svg" }
    ];

    const features = [
        {
            title: "Project Management",
            description: "Organize tasks, coordinate team collaboration, and manage project timelines seamlessly with Microsoft Planner and To Do.",
            image: "/revamp/microsoft/create.webp"
        },
        {
            title: "Create Business Documents",
            description: "Write proposals, reports, and business documents with Microsoft Word while keeping everything organized and easy to access.",
            image: "/revamp/microsoft/files.webp"
        },
        {
            title: "Fast Slide Creation",
            description: "Turn notes, ideas, and meeting summaries into professional PowerPoint presentations in just a few clicks.",
            image: "/revamp/microsoft/Slides.webp"
        },
        {
            title: "Smart Data Analysis",
            description: "Organize financial records, track sales performance, and transform complex data into clear insights with powerful Excel tools.",
            image: "/revamp/microsoft/Brainstorm.webp"
        }
    ];

    return (
        <>
            <Modal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            <section className=" min-h-screen py-12 px-4 sm:px-6 lg:px-8 ">
                <div className="container mx-auto text-center">

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
                        Get the Full Microsoft 365 Experience
                    </h2>
                    <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                        Bring together productivity, collaboration, communication, and AI-powered capabilities in one powerful platform.
                    </p>

                    {/* Dynamically Rendered App Icon Row */}
                    <div className="mt-10 mb-6 flex flex-wrap justify-center items-center gap-6 lg:gap-8 mx-auto">
                        {appIcons.map((icon, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-center min-w-[65px]">
                                <div className="relative w-10 h-10 transition-transform duration-200 hover:scale-110">
                                    <Image
                                        src={icon.src}
                                        alt={`${icon.name} icon`}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <span className="text-xs text-slate-600 mt-2 font-medium">
                                    {icon.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-3 md:gap-4 items-center justify-center mx-auto mb-5 mt-4 md:mb-6 lg:mb-8">
                        <HoverButton
                            href="/microsoft-partner-in-nepal"
                            className={`inline-flex items-center justify-center font-medium text-xs sm:text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded bg-[#0067b8]`}
                        >
                            Learn More
                        </HoverButton>

                        {/* 3. Button triggers the local state directly */}
                        <HoverButton
                            type="button"
                            variant="outline"
                            onClick={() => setIsModalOpen(true)}
                            className={`inline-flex items-center justify-center font-medium text-xs sm:text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded  border border-slate-300 transition-colors}`}
                        >
                            <span className="flex items-center gap-2">
                                Request Pricing
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
                                >
                                    <path d="M13 5H19V11" />
                                    <path d="M19 5L5 19" />
                                </svg>
                            </span>
                        </HoverButton>
                    </div>

                    <div className=" mt-8 lg:mt-16 mb-8">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
                            Simplify everyday workflows
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col overflow-hidden"
                            >
                                <div className="w-full overflow-hidden">
                                    <Image
                                        src={feature.image}
                                        alt={feature.title}
                                        width={400}
                                        height={300}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-xl font-semibold  mb-2">
                                            {feature.title}
                                        </h4>
                                        <p className="text-base leading-relaxed font-normal wrap-break-word">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}