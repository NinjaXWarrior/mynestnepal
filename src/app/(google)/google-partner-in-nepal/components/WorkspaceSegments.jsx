import React from "react";

const featureCards = [
  {
    id: 1,
    title: "For Enterprise",
    description:
      "Large organizations get scalable, secure systems with flawless communication, collaboration, and strong security controls for efficient operations. ",
    imgSrc: "/revamp/google/img3.webp",
    // Tells the browser to focus on the left-most third of the composite image
    imgPositionClass: "object-left",
  },
  {
    id: 2,
    title: "For Small Business",
    description:
      "Small businesses benefit from simple, unified email, file sharing, and collaboration tools that improve organization and productivity. ",
    imgSrc: "/revamp/google/img2.webp",
    // Tells the browser to focus on the center third of the composite image
    imgPositionClass: "object-center",
  },
  {
    id: 3,
    title: "For Startups",
    description:
      "Startups get professional email, shared storage, and collaboration tools to build credibility and work efficiently from beginning.",
    imgSrc: "/revamp/google/img1.webp",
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
          Google Workspace improves teamwork and performance for businesses of
          all sizes.
        </p>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {featureCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col items-center text-center"
            >
              {/* Responsive HTML Image Container */}
              <div className="w-full aspect-[16/10] bg-gray-50 rounded-[24px] overflow-hidden mb-8">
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
