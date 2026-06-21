// import Image from 'next/image';
// import React from 'react';

// export default function WhyChoose() {
//   const FEATURES_DATA = [
//     {
//       imgSrc: "/images/optimized/microsoft-partner/point1.png",
//       alt: "Microsoft-Certified Expertise Logo",
//       title: "Microsoft Licensing & Solutions",
//       description:
//         "Access genuine Microsoft 365, Azure, Copilot, Power BI, and enterprise licensing solutions tailored to your business needs, budget, and future growth plans.",
//       width: 37,
//       height: 37,
//       className: "size-[32px]",
//     },
//     {
//       imgSrc: "/revamp/icons/localSupport.svg",

//       alt: "Microsoft Licensing & Solutions",
//       title: "Expert Setup & Local Support",
//       description:
//         "Receive expert assistance for deployment, migration, user management, and ongoing optimization with reliable 24/7 local support whenever you need help.",
//       width: 20,
//       height: 20,
//       className: "size-[37px]",
//     },
//     {
//       imgSrc: "/images/optimized/microsoft-partner/logo.png",
//       alt: "Local Support Logo",
//       title: "Secure & Future-Ready Technology",
//       description:
//         "Boost your business with secure cloud, productivity, and collaboration tools designed to improve efficiency, scalability, and long-term growth.",
//       width: 37,
//       height: 37,
//       className: "size-[30px]",
//     },
//   ];

//   return (
//     <section
//       className="py-10 lg:py-20 bg-cover bg-center bg-no-repeat"

//     >
//       <div className="container flex flex-col-reverse lg:flex-row gap-12 xl:gap-18 2xl:gap-20 items-center">

//         <div className="relative aspect-square w-full max-w-125 mx-auto lg:mx-0 bg-[#F3F3F3] rounded-2xl flex items-center justify-center group cursor-pointer border border-gray-100 shadow-sm transition hover:shadow-md">
//           <div className="w-20 h-20 bg-transparent flex items-center justify-center transition transform group-hover:scale-110">
//             <svg
//               className="w-16 h-16 text-[#CCCCCC] group-hover:text-gray-400 transition-colors"
//               fill="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path d="M8 5v14l11-7z" />
//             </svg>
//           </div>
//         </div>

//         <div className="space-y-8">
//           <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-[1.2] tracking-tight">
//             Why Choose <span className="text-[#1D4ED8]">Nest Nepal</span> as Your Microsoft Partner?
//           </h2>

//           <div className="space-y-6 pt-2 max-w-2xl">
//             {FEATURES_DATA.map((feature, index) => (
//               <div key={index} className="flex items-start space-x-4">
//                 <div className="shrink-0 mt-1">
//                   <Image
//                     src={feature.imgSrc}
//                     alt={feature.alt}
//                     width={feature.width}
//                     height={feature.height}
//                     className={feature.className}
//                   />
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-bold text-gray-900 mb-1">{feature.title}</h3>
//                   <p className="text-gray-600 text-sm md:text-base leading-relaxed">
//                     {feature.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }


"use client";

const AWS_FEATURES = [
  {
    question: "Certified Zoom Expertise ",
    answer: "Nest Nepal guides your team in choosing and setting up the right Zoom features to modernize your daily workflow and keep your hybrid team connected.  "
  },
  {
    question: " Genuine Zoom Licence",
    answer: "As an official Zoom partner, Nest Nepal provides genuine Zoom licenses, ensuring security, compliance, and access to the latest features and updates. "
  },
  {
    question: "Flexible Local Payments",
    answer: "Nest Nepal supports local payment methods such as eSewa, Khalti, Fonepay, and bank transfer & also manages Zoom subscriptions with local billing."
  }, {
    question: "24/7 Nepali Support",
    answer: "Get 24/7 local support with fast, responsive assistance for technical issues, account management, platform optimization, and ongoing business needs. "
  }
]

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose <span className="text-[#0067B8]">Nest Nepal</span> for <br className="hidden  lg:block" /> Your Zoom Services ? </>}
      data={AWS_FEATURES}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[46px] bg-white z-[99] "
      faqTitleClassName="text-[#F18C46]"
      buttonText="Learn More"
      buttonClassName={"bg-[#F18C46] hover:bg-[#F18C46]"}
    />
  );
};

export default AWSFeatures;




function ReusableGridFAQ({
  title,
  data,
  titleClassName,

  faqTitleClassName,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  const faqData = data.map((feature) => ({
    question: feature.headline,
    answer: feature.description,
  }));

  return (
    <section className="w-full max-w-screen overflow-hidden  text-zinc-900 py-8 md:py-12  sm:px-8 lg:px-16 relative ">

      <div className="size-50 2xl:size-90 absolute -left-[10%] top-1/2"
        style={{
          borderRadius: "648px",
          background: "linear-gradient(148deg, rgba(109, 112, 210, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)",
          filter: " blur(100px)"
        }}
      ></div>

            <div className="size-50 2xl:size-90 absolute -right-[10%] top-[10%]"
        style={{
          borderRadius: "648px",
          background: "linear-gradient(148deg, rgba(109, 112, 210, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)",
          filter: " blur(100px)"
        }}
      ></div>


      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 lg:sticky lg:top-0 w-full h-full ">
            <div className="w-full h-full bg-gray-100 shadow max-w-xl flex justify-center items-center min-w-lg rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="79" height="91" viewBox="0 0 79 91" fill="none">
                <path d="M78.1655 45.128L-0.000118691 90.257L-0.000114746 -0.000953276L78.1655 45.128Z" fill="#D9D9D9" />
              </svg>
            </div>
          </div>

          <div className="w-full space-y-8">
            <h2 className={cn(titleClassName, "bg-transparent!")}>{title}</h2>
            <GsapFaq
              py="py-2"
              pr="pr-0"
              data={data}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName={cn(" text-[#1C1C1C]! ", faqTitleClassName)}
            />
          </div>


        </div>
      </div>
    </section>
  );
}
