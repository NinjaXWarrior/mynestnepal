"use client";
import Image from "next/image";

// 1. Centralized content data structure with layout span configurations
const benefitsData = {
  header: {
    title: "Benefits of AWS Cloud Services",
    subtitle: "One source of truth for your entire team. No more infrastructure guesswork.",
  },
  items: [
    {
      id: "bento-01",
      title: "World's Largest Cloud Community",
      description: "Tap into a global network of millions of customers, thousands of partners, and certified experts to accelerate your cloud journey.",
      imageSrc: "/images/optimized/aws/grid4.png",
      altText: "Cloud Community Illustration",
      gridSpan: "col-span-1 md:col-span-3 lg:col-span-2",
      isLargeImage: false,
    },
    {
      id: "bento-02",
      title: "Enterprise-Grade Security",
      description: "Protect your data with 300+ security services and compliance certifications trusted by governments, banks, and enterprises worldwide.",
      imageSrc: "/images/optimized/aws/grid2.png",
      altText: "Enterprise-Grade Security Illustration",
      gridSpan: "col-span-1 md:col-span-3 lg:col-span-2",
      isLargeImage: false,
    },
    {
      id: "bento-03",
      title: "Global Cloud Infrastructure",
      description: "Run complex applications across 30+ physical regions and 90+ separate availability zones. Ensure your global users experience minimal latency and maximum performance.",
      imageSrc: "/images/optimized/aws/grid3.png",
      altText: "Global Infrastructure Illustration",
      gridSpan: "col-span-1 md:col-span-3 lg:col-span-2",
      isLargeImage: false,
    },
    {
      id: "bento-04",
      title: "Pay-as-You-Go Billing",
      description: "Eliminate heavy upfront hardware investments and long-term contracts. Scale your resources up or down instantly, paying strictly for the capacity you use.",
      imageSrc: "/images/optimized/aws/grid1.png",
      altText: "Pay-as-You-Go Pricing Illustration",
      gridSpan: "col-span-1 md:col-span-3 lg:col-span-3",
      isLargeImage: true,
    },
    {
      id: "bento-05",
      title: "Complete Cloud Solutions",
      description: "Utilize over 200 distinct cloud services, including virtual compute, secure storage, relational databases, data analytics, machine learning, and IoT tools.",
      imageSrc: "/images/optimized/aws/grid6.png",
      altText: "Unmatched Service Selection Illustration",
      gridSpan: "col-span-1 md:col-span-6 lg:col-span-3", // Takes the full width on md screens
      isLargeImage: true,
    },
  ],
};

const Functionality = () => {
  // Shared design configurations using Tailwind classes
  const cardStyle = "bg-white p-10 rounded-[32px] flex flex-col items-start shadow-sm border border-gray-100 transition-all hover:shadow-md h-full";
  const titleStyle = "font-bold text-xl md:text-2xl text-[#131619] mb-4 mt-6 leading-tight text-left";
  const descStyle = "text-[#4F5054] text-base leading-relaxed text-left";

  return (
    <section className="py-5 px-4">
      <div className="container mx-auto max-w-7xl">

        {/* Dynamic Responsive Bento Grid Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          {benefitsData.items.map((card) => (
            <div key={card.id} className={`${cardStyle} ${cardSpanClass(card.id)}`}>
              
              {/* Conditional Image Container sizes matching original specifications */}
              {!card.isLargeImage ? (
                <div className="relative w-full aspect-[4/3] max-h-[200px]">
                  <Image 
                    src={card.imageSrc} 
                    alt={card.altText} 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>
              ) : (
                <div className="relative w-full h-[240px]">
                  <Image 
                    src={card.imageSrc} 
                    alt={card.altText} 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>
              )}

              {/* Text Area layout wrapper */}
              {!card.isLargeImage ? (
                <>
                  <h3 className={titleStyle}>{card.title}</h3>
                  <p className={descStyle}>{card.description}</p>
                </>
              ) : (
                <div className="max-w-md"> 
                  <h3 className={titleStyle}>{card.title}</h3>
                  <p className={descStyle}>{card.description}</p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// Helper function to dynamically output layout spanning classes safely without template breaks
const cardSpanClass = (id) => {
  switch (id) {
    case "bento-01":
    case "bento-02":
    case "bento-03":
      return "col-span-1 md:col-span-3 lg:col-span-2";
    case "bento-04":
      return "col-span-1 md:col-span-3 lg:col-span-3";
    case "bento-05":
      return "col-span-1 md:col-span-6 lg:col-span-3";
    default:
      return "col-span-1";
  }
};

export default Functionality;