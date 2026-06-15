import Image from "next/image";
import React from "react";

export default function CopilotFeaturesDark() {
  const features = [
    {
      title: "AI-Powered Content Summaries ",
      bgColor: "bg-[#E6CEB8]", // Earthy tan
      element: "/revamp/microsoft/topicintopodcast.webp",
      desc: "Generate AI-powered, podcast-style audio summaries from your documents and business topics in minutes.",
    },
    {
      title: "Think deeper",
      bgColor: "bg-[#D9D2EC]", // Soft lavender/purple
      element: "/revamp/microsoft/quickresponse.webp",
      desc: "Get detailed, thoughtful explanations that analyze multiple angles to help you solve complex problems.",
    },
    {
      title: "Get your Copilot Daily",
      bgColor: "bg-[#BDC5BC]", // Steel green mix
      element: "/revamp/microsoft/copilotdaily.webp",
      desc: "Stay ahead with daily personalized summaries, important news updates, and custom task recommendations.",
    },

    {
      title: "Connect Your Apps",
      bgColor: "bg-[#E6E3DB]", // Soft off-white linen
      element: "/revamp/microsoft/connect.webp",
      desc: "Integrate Microsoft Copilot with OneDrive and Outlook to search, analyze, and manage your files easily.",
    },
    {
      title: "Rich Visual Responses",
      bgColor: "bg-[#E6E4D9]", // Warm concrete gray
      element: "/revamp/microsoft/visualresponse.webp",
      desc: "Receive visually rich answers with live charts, custom graphics, and real-time insights from the web.",
    },
    {
      title: "Upload and Analyze Files",
      bgColor: "bg-[#C4D6C6]", // Sage muted green
      element: "/revamp/microsoft/upload.webp",
      desc: "Upload spreadsheets, PDFs, and text files to instantly extract key data and write detailed summaries.",
    },
  ];

  return (
    <section className="bg-[#F7FBFC] py-12 sm:py-20 sm:px-6 lg:px-12 w-full ">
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
              <div
                className={`w-full rounded-4xl overflow-hidden aspect-video relative`}
              >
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

                <p className="text-lg">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
