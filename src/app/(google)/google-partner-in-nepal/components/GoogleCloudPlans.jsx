import React from "react";
import "../index.css";

const GoogleCloudPlans = () => {
  const cards = [
    {
      title: "Unmatched Security and Reliability",
      description:
        "High-quality infrastructure designed to protect critical workloads with high availability, security controls, and dependable performance.",
      imageSrc: "/revamp/google/gimg1.webp",
      alt: "Security and Reliability Illustration",
    },
    {
      title: "Custom Cloud Solutions",
      description:
        "Cloud environments customized to specific business needs, ensuring flexibility, scalability, and alignment with organizational goals.",
      imageSrc: "/revamp/google/gimg2.webp",
      alt: "Custom Cloud Solutions Illustration",
    },
    {
      title: "Drive Digital Transformation",
      description:
        "Modern Cloud Solutions Helping Businesses Improve Operations, Accelerate Digital Transformation and Scale with Confidence.",
      imageSrc: "/revamp/google/gimg3.webp",
      alt: "Digital Transformation Illustration",
    },
    {
      title: "Innovation & Business Growth",
      description:
        "Advanced cloud capabilities that enable innovation, increase flexibility, and support sustainable business growth in a competitive market.",
      imageSrc: "/revamp/google/gimg4.webp",
      alt: "Innovation and Growth Illustration",
    },
    {
      title: "Cost Optimization",
      description:
        "Efficient cloud resource management to reduce operational costs while maintaining performance, scalability, and reliability.",
      imageSrc: "/revamp/google/gimg5.webp",
      alt: "Cost Optimization Illustration",
    },
    {
      title: "Expert Support & Strategic Guidance",
      description:
        "Access to experienced cloud professionals who provide guidance across planning, deployment, optimization, and long-term strategy.",
      imageSrc: "/revamp/google/gimghighlight.webp",
      alt: "Expert Support Illustration",
      hasSpecialBg: true, 
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          What’s So Great about our Google Cloud plans?
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between rounded-3xl transition-all duration-300 relative overflow-hidden ${
              card.hasSpecialBg
                ? "shadow-sm border border-blue-100/50 gradient-bg-gsuite min-h-[450px]"
                : "bg-white border border-gray-100 shadow-sm hover:shadow-md"
            }`}
          >
            {/* Top Text Content */}
            <div className="p-8 z-10">
              <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                {card.title}
              </h3>
              <p className={`text-sm leading-relaxed ${card.hasSpecialBg ? 'text-gray-700 w-40' : 'text-gray-500'}`}>
                {card.description}
              </p>
            </div>

            {/* Conditional Image Container */}
            {card.hasSpecialBg ? (
              /* Special layout: absolutely positioned at the bottom, no extra paddings */
              <div className="absolute bottom-0 left-10 w-full h-full overflow-hidden flex items-end justify-center">
                <img
                  src={card.imageSrc}
                  alt={card.alt}
                  className="w-full h-[60vh] object-contain object-bottom"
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