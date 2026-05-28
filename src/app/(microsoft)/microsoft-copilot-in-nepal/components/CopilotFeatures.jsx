import Image from 'next/image';
import React from 'react';

export default function CopilotFeaturesDark() {
    const features = [
        {
            title: "Think deeper",
            bgColor: "bg-[#D9D2EC]", // Soft lavender/purple
            element: "/revamp/microsoft/quickresponse.webp",
            desc: "Get thoughtful explanations that consider different perspectives, add valuable context, and deliver a deeper understanding of the topic."
        },
        {
            title: "Get visual responses",
            bgColor: "bg-[#E6E4D9]", // Warm concrete gray
            element: "/revamp/microsoft/visualresponse.webp",
            desc: "Copilot delivers visually rich answers with images and videos from the web and gives you answer cards for sports, dining, weather, and more."

        },
        {
            title: "Upload your files to Copilot",
            bgColor: "bg-[#C4D6C6]", // Sage muted green
            element: "/revamp/microsoft/upload.webp",
            desc: "Now you can drop in a PDF, Word doc, or a spreadsheet and let Copilot explain what’s inside."

        },
        {
            title: "Turn topics into podcasts",
            bgColor: "bg-[#E6CEB8]", // Earthy tan
            element: "/revamp/microsoft/topicintopodcast.webp",
            desc: "Copilot can generate a podcast in minutes about topics that interest you. From mindfulness to Michelangelo, and so much in between."

        },
        {
            title: "Get your Copilot Daily",
            bgColor: "bg-[#BDC5BC]", // Steel green mix
            element: "/revamp/microsoft/copilotdaily.webp",
            desc: "Start your day with a summary of news and the updates you need to hit the ground running."

        },
        {
            title: "Connect your apps",
            bgColor: "bg-[#E6E3DB]", // Soft off-white linen
            element: "/revamp/microsoft/connect.webp",
            desc: "Copilot connects OneDrive, Outlook, GoogleDrive, Gmail and more to help you find and act on your content."

        }
    ];

    return (
        <section className="bg-[#F7FBFC] py-20 px-6 sm:px-12 w-full ">
            <div className="container mx-auto">

                {/* Centered Top Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-300">
                        More of what Copilot can do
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