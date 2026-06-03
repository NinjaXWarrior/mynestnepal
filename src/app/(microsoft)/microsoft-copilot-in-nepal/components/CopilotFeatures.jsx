import Image from 'next/image';
import React from 'react';

export default function CopilotFeaturesDark() {
    const features = [
        {
            title: "Think deeper",
            bgColor: "bg-[#D9D2EC]", // Soft lavender/purple
            element: "/revamp/microsoft/quickresponse.webp",
            desc: "Get intelligent answers, deeper insights, and contextual explanations to make faster and more informed business decisions."
        },
        {
            title: "Rich Visual Responses",
            bgColor: "bg-[#E6E4D9]", // Warm concrete gray
            element: "/revamp/microsoft/visualresponse.webp",
            desc: "Receive visually enhanced answers with images, summaries, charts, and real-time web information for better understanding."

        },
        {
            title: "Upload and Analyze Files",
            bgColor: "bg-[#C4D6C6]", // Sage muted green
            element: "/revamp/microsoft/upload.webp",
            desc: "Upload PDFs, spreadsheets, and documents to quickly summarize, analyze, and extract important information. "

        },
        {
            title: "AI-Powered Content Summaries ",
            bgColor: "bg-[#E6CEB8]", // Earthy tan
            element: "/revamp/microsoft/topicintopodcast.webp",
            desc: "Generate AI-powered podcast-style summaries from documents, topics, and business content in minutes."

        },
        {
            title: "Get your Copilot Daily",
            bgColor: "bg-[#BDC5BC]", // Steel green mix
            element: "/revamp/microsoft/copilotdaily.webp",
            desc: "Stay informed with daily summaries, business insights, news updates, and task recommendations tailored to your workflow. "

        },
        {
            title: "Connect Your Apps",
            bgColor: "bg-[#E6E3DB]", // Soft off-white linen
            element: "/revamp/microsoft/connect.webp",
            desc: "Integrate Microsoft Copilot with OneDrive, Outlook, Google Drive, Gmail, and more for seamless productivity."

        }
    ];

    return (
        <section className="bg-[#F7FBFC] py-20 px-6 sm:px-12 w-full ">
            <div className="container mx-auto">

                {/* Centered Top Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-300">
                        Smarter Productivity with Microsoft Copilot
                    </h2>
                </div>

                {/* 3-Column Grid (Responsive layout) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 lg:gap-x-10">
                    {features.map((item, index) => (
                        <div key={index} className="flex flex-col group cursor-pointer">

                            {/* Asset Container Box */}
                            <div className={`w-full rounded-4xl overflow-hidden aspect-video relative`}>
                                <Image
                                    src={item.element}
                                    alt={item.title}
                                    height={900}
                                    width={800}
                                    className="h-full select-none w-full object-cover"
                                />
                            </div>

                            {/* Text Label Below Card */}
                            <div className="mt-5">
                                <h3 className="text-xl font-semibold text-[#42413C]  transition-colors duration-200">
                                    {item.title}
                                </h3>

                                <p className="text-lg">
                                    {item.desc}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}