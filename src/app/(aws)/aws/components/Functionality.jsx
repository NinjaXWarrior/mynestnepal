"use client";
import Image from "next/image";

// 1. Centralized content data structure
const benefitsData = {
  header: {
    title: "Benefits of AWS Cloud Services",
    subtitle: "One source of truth for your entire team. No more infrastructure guesswork.",
  },
topRow: [
  {
    id: "bento-01",
    title: "World's Largest Cloud Community",
    description: "Tap into a global network of millions of customers, thousands of partners, and certified experts to accelerate your cloud journey.",
    imageSrc: "/images/optimized/aws/grid4.png",
    altText: "Cloud Community Illustration",
  },
  {
    id: "bento-02",
    title: "Enterprise-Grade Security",
    description: "Protect your data with 300+ security services and compliance certifications trusted by governments, banks, and enterprises worldwide.",
    imageSrc: "/images/optimized/aws/grid2.png",
    altText: "Enterprise-Grade Security Illustration",
  },
  {
    id: "bento-03",
    title: "Global Infrastructure",
    description: "Deploy applications across 30+ regions and 90+ availability zones. Your users get low latency and high performance anywhere.",
    imageSrc: "/images/optimized/aws/grid3.png",
    altText: "Global Infrastructure Illustration",
  },
],
bottomRow: [
  {
    id: "bento-04",
    title: "Pay-as-You-Go Pricing",
    description: "No upfront hardware costs. No long-term contracts. Scale up or down instantly. Pay only for what you actually use.",
    imageSrc: "/images/optimized/aws/grid1.png",
    altText: "Pay-as-You-Go Pricing Illustration",
  },
  {
    id: "bento-05",
    title: "Unmatched Service Selection",
    description: "Access 200+ cloud services including compute, storage, databases, analytics, machine learning, and IoT.",
    imageSrc: "/images/optimized/aws/grid6.png",
    altText: "Unmatched Service Selection Illustration",
  },
],
};

const Functionality = () => {
  // Shared design configurations using Tailwind classes
  const cardStyle = "bg-white p-10 rounded-[32px] flex flex-col items-start shadow-sm border border-gray-100 transition-all hover:shadow-md h-full";
  const titleStyle = "font-bold text-xl md:text-2xl text-[#131619] mb-4 mt-6 leading-tight text-left";
  const descStyle = "text-[#4F5054] text-base leading-relaxed text-left";

  return (
    <section className="bg-[#FFF1E7] py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#131619] mb-4">
            {benefitsData.header.title}
          </h2>
          <p className="text-[#393939] text-lg opacity-80 max-w-2xl mx-auto">
            {benefitsData.header.subtitle}
          </p>
        </div>

        {/* Bento Grid Layout Wrapper */}
        <div className="flex flex-col gap-8">

          {/* Top Row: Dynamic 3-Column Mapping Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefitsData.topRow.map((card) => (
              <div key={card.id} className={cardStyle}>
                <div className="relative w-full aspect-[4/3] max-h-[200px]">
                  <Image 
                    src={card.imageSrc} 
                    alt={card.altText} 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>
                <h3 className={titleStyle}>{card.title}</h3>
                <p className={descStyle}>{card.description}</p>
              </div>
            ))}
          </div>

          {/* Bottom Row: Dynamic 2-Column Mapping Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefitsData.bottomRow.map((card) => (
              <div key={card.id} className={cardStyle}>
                <div className="relative w-full h-[240px]">
                  <Image 
                    src={card.imageSrc} 
                    alt={card.altText} 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>
                <div className="max-w-md"> 
                  <h3 className={titleStyle}>{card.title}</h3>
                  <p className={descStyle}>{card.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Functionality;