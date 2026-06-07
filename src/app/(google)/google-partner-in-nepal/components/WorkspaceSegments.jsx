import React from "react";

const featureCards = [
  {
    id: 1,
    title: "For Enterprise",
    description:
      "Large teams get scalable mail systems, advanced user controls, and high-level file security to keep daily operations safe and well-organized.",
    imgSrc: "/revamp/google/whychoose1.webp",
    // Tells the browser to focus on the left-most third of the composite image
    imgPositionClass: "object-left",
  },
  {
    id: 2,
    title: "For Small Business",
    description:
      "Small businesses get matching professional emails, simple file sharing, and shared team calendars to help everyone work efficiently together.",
    imgSrc: "/revamp/google/whychoose2.webp",
    // Tells the browser to focus on the center third of the composite image
    imgPositionClass: "object-center",
  },
  {
    id: 3,
    title: "For Startups",
    description:
      "Startups get custom business email, shared storage, and collaboration tools to build credibility and work efficiently from the beginning.",
    imgSrc: "/revamp/google/whychoose3.webp",
    // Tells the browser to focus on the right-most third of the composite image
    imgPositionClass: "object-right",
  },
];

export default function WorkspaceSegments() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 tracking-tight mb-4">
          Google Workspace for Every Stage of Your Business
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-600 font-normal max-w-2xl mx-auto mb-16">
          No matter the size of your business, Google Workspace meets all your
          needs.
        </p>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {featureCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col items-center text-center"
            >
              {/* Responsive HTML Image Container */}
              <div className="w-full aspect-[16/10] bg-gray-50 rounded-[24px] overflow-hidden mb-8 border-2 border-gray-200 hover:scale-102 transition-transform duration-300 ease-in-out">
                <img
                  src={card.imgSrc}
                  alt={`Visual feature showing ${card.title}`}
                  className={`w-full h-full object-cover ${card.imgPositionClass}`}
                  loading="lazy"
                />
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-medium text-gray-900 mb-4">
                {card.title}
              </h3>

              <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-sm">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
