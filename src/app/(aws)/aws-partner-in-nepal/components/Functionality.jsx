"use client";
import Image from "next/image";

const benefitsData = {
  header: {
    title: "Benefits of AWS Cloud Services",
    subtitle: "One source of truth for your entire team. No more version fights.",
  },
  "topRow": [
    {
      "id": "bento-01",
      "title": "World’s Largest Cloud Community",
      "description": "Tap into a global network of customers, partners, and experts to accelerate your success",
      "imageSrc": "/images/optimized/aws/grid1.png",
      "altText": "Cloud Community Illustration"
    },
    //  {
    //   "id": "bento-01",
    //   "title": "World’s Largest Cloud Community",
    //   "description": "Tap into a global network of customers, partners, and experts to accelerate your success",
    //   "imageSrc": "/images/optimized/aws/grid4.png",
    //   "altText": "Cloud Community Illustration"
    // },
    {
      "id": "bento-02",
      "title": "Expertise You Can Count On",
      "description": "With unmatched operational expertise and a proven track record, we ensure your business runs smoothly, reliably, and at scale.",
      "imageSrc": "/images/optimized/aws/grid2.png",
      "altText": "Enterprise-Grade Security Illustration"
    },
    {
      "id": "bento-03",
      "title": "Drive Transformation & Innovation",
      "description": "Leverage cutting-edge solutions to accelerate your business growth and stay ahead of the competition.",
      "imageSrc": "/images/optimized/aws/grid3.png",
      "altText": "Global Infrastructure Illustration"
    }
  ],
  "bottomRow": [
    {
      "id": "bento-04",
      "title": "Built-In Security You Can Rely On",
      "description": "Protect your data with industry-leading security, trusted by the world’s most sensitive organizations.",
      "imageSrc": "/images/optimized/aws/grid4.png",
      "altText": "Pay-as-You-Go Pricing Illustration"
    },
    {
      "id": "bento-05",
      "title": "Unmatched Cloud Capabilities",
      "description": "Access the widest range of services to build, scale, optimize your applications and turn your ideas into reality.",
      "imageSrc": "/images/optimized/aws/grid6.png",
      "altText": "Unmatched Service Selection Illustration"
    }
  ]
};

const Functionality = () => {
  // Shared design configurations using Tailwind classes
  const cardStyle = "bg-white p-6 sm:p-10 rounded-[32px] flex flex-col items-start shadow-sm border border-gray-100 transition-all hover:shadow-md h-full w-full";
  const titleStyle = "font-bold text-xl md:text-2xl text-[#131619] mb-4 lg:mt-6 leading-tight text-left";
  const descStyle = "text-[#4F5054] text-base leading-relaxed text-left";

  return (
    <section className="bg-[#FFF1E7] py-6 md:pb-16 md:pt-8 px-4">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#131619] mb-4">
            {benefitsData.header.title}
          </h2>
          <p className="text-[#393939] text-lg opacity-80 max-w-2xl mx-auto">
            {benefitsData.header.subtitle}
          </p>
        </div>

        {/* Bento Grid Layout Wrapper */}
        <div className="flex flex-col gap-6 md:gap-8">

          {/* Top Row: 
              - 1 column on mobile (<768px)
              - 2 columns on tablet (md to lg)
              - 3 columns on desktop (>=lg)
          */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {benefitsData.topRow.map((card, index) => (
              <div 
                key={card.id} 
                /* If it's the 3rd card (index 2), make it span both columns 
                  ONLY when screen size is between md (768px) and lg (1024px)
                */
                className={`${cardStyle} ${index === 2 ? 'md:max-lg:col-span-2' : ''}`}
              >
                <div className="hidden lg:block relative w-full aspect-[4/3] max-h-[200px]">
                  <Image 
                    src={card.imageSrc} 
                    alt={card.altText} 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>
                {/* Wrapped layout content to cap line widths nicely on a full-width spanned tablet card */}
                <div className={index === 2 ? 'md:max-lg:max-w-2xl' : 'w-full'}>
                  <h3 className={titleStyle}>{card.title}</h3>
                  <p className={descStyle}>{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row: Remains 2 columns on tablet and desktop, naturally stacking down cleanly on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {benefitsData.bottomRow.map((card) => (
              <div key={card.id} className={cardStyle}>
                <div className="hidden lg:block relative w-full h-[240px]">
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