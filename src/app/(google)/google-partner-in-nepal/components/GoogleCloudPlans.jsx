import React from "react";
import "../index.css";

const GoogleCloudPlans = () => {
  const cards = [
    {
      title: "Unmatched Security and Reliability",
      description:
        "Secure critical business workloads with high-availability infrastructure and dependable, enterprise-grade safety standards.",
      imageSrc: "/revamp/google/gimg1.webp",
      alt: "Unmatched Security and Reliability",
    },
    {
      title: "Pooled Storage Resources",
      description:
        "Maximize efficiency across your applications with flexible storage pools that dynamically allocate space based on workloads.",
      imageSrc: "/revamp/google/gimg2.webp",
      alt: "Pooled Storage Resources",
    },
    {
      title: "Accelerated Cloud Adoption",
      description:
        "Accelerate your digital transformation by adopting modern, scalable cloud solutions that simplify daily operations.",
      imageSrc: "/revamp/google/gimg3.webp",
      alt: "Accelerated Cloud Adoption",
    },
    {
      title: "Innovation & Business Growth",
      description:
        "Drive innovation, increase organizational flexibility, and scale your cloud resource footprint to fuel sustainable growth.",
      imageSrc: "/revamp/google/gimg4.webp",
      alt: "Innovation & Business Growth",
    },
    {
      title: "Efficient Cost Optimization",
      description:
        "Efficient cloud resource management to reduce operational costs while maintaining performance, scalability, and reliability.",
      imageSrc: "/revamp/google/gimg5.webp",
      alt: "Efficient Cost Optimization",
    },
    {
      title: "Expert Support & Guidance",
      description:
        "Get help from certified local technicians at Nest Nepal who guide you through setup and long-term planning.",
      imageSrc: "/revamp/google/gimghighlight.webp",
      alt: "Expert Support & Guidance",
      hasSpecialBg: true,
    },
  ];

  return (
    <section className="bg-white py-6 md:py-10 lg:py-16 px-4 sm:px-6 lg:px-8 container mx-auto relative overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-10 lg:mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          What’s So Great About Our Google Plans?
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between rounded-3xl relative overflow-hidden border hover:scale-102 transition-transform duration-300 ${
              card.hasSpecialBg
                ? "border-blue-200 gradient-bg-gsuite min-h-[450px]"
                : "bg-white border-gray-200"
            }`}
          >
            {/* Top Text Content */}
            <div className="p-8 z-10">
              <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                {card.title}
              </h3>
              <p
                className={`text-sm leading-normal wrap-break-word ${card.hasSpecialBg ? "text-gray-700 w-50" : "text-gray-500"}`}
              >
                {card.description}
              </p>
            </div>

            {/* Conditional Image Container */}
            {card.hasSpecialBg ? (
              /* Special layout: absolutely positioned at the bottom, no extra paddings */
              <div className="absolute -bottom-40 md:-bottom-20 left-10 w-full h-full overflow-hidden flex items-end justify-center">
                <img
                  src={card.imageSrc}
                  alt={card.alt}
                  className="w-full h-full md:h-[60vh] object-contain object-bottom"
                  loading="lazy"
                />
              </div>
            ) : (
              /* Normal layout: standard square frame */
              <div className="w-full mx-auto aspect-square overflow-hidden flex items-center justify-center py-4">
                <img
                  src={card.imageSrc}
                  alt={card.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default GoogleCloudPlans;