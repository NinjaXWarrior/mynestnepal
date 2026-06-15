import React from "react";

const featureCards = [
  {
    id: 1,
    title: "For Startups",
    description:
      "Startups build instant credibility using custom business emails, secure cloud file sharing, and lightweight team collaboration tools with no heavy upfront hardware costs.",
    imgSrc: "/revamp/microsoft-partner/service1.webp",
    // Tells the browser to focus on the left-most third of the composite image
    imgPositionClass: "object-left",
  },
  {
    id: 2,
    title: "For New Business",
    description:
      "New businesses can improve daily processes, coordinate team schedules, and manage files securely using unified cloud communication tools built to scale on demand fast.",
    imgSrc: "/revamp/microsoft-partner/service2.webp",
    // Tells the browser to focus on the center third of the composite image
    imgPositionClass: "object-center",
  },
  {
    id: 3,
    title: "For Enterprise",
    description:
      "Enterprises get scalable, highly secure systems featuring advanced user governance, compliant document storage, and stable unified networks to protect critical data fast.",
    imgSrc: "/revamp/microsoft-partner/service3.webp",
    // Tells the browser to focus on the right-most third of the composite image
    imgPositionClass: "object-right",
  },
];

export default function MicrosoftSegments() {
  return (
    <section className="py-16 container">
      <div className=" mx-auto text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 tracking-tight mb-4">
          Microsoft Solutions for Every Stage of Your Business
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-600 font-normal max-w-2xl mx-auto mb-16">
          No matter your business size, Microsoft solutions meet all your operational needs.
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
