// import { dmsansfont } from "@/components/font/dmsans";
// import { montserratfont } from "@/components/font/montserrat";
// import { poppinsfont } from "@/components/font/poppins";
// import Image from "next/image";
// import React from "react";

// const WhyChooseUs = () => {
//   return (
//     <div className="container py-8 md:py-12">
//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
//         <div className="hidden xl:flex justify-center items-center">
//           <Image
//             src={"/images/optimized/microsoft-partner/why.png"}
//             alt="Nest Logo"
//             width={610}
//             height={610}
//           />{" "}
//         </div>
//         <div className="flex flex-col justify-center">
//           <h2
//             className={
//               "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:!leading-[130%] text-[#12141D] " +
//               montserratfont
//             }
//           >
//             Why Choose <span className="text-[#0067B8]"> Nest Nepal </span>as
//             Your Microsoft Partner in Nepal?
//           </h2>
//           <div className="flex gap-4 mt-10">
//             <div>
//               {" "}
//               <Image
//                 src={"/images/optimized/microsoft-partner/point1.png"}
//                 alt="Microsoft-Certified Expertise Logo"
//                 width={37}
//                 height={37}
//               />
//             </div>
//             <div className="flex flex-col">
//               <h3
//                 className={
//                   "font-semibold text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] "
//                 }
//               >
//                 Microsoft-Certified Expertise
//               </h3>
//               <p
//                 className={
//                   "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 "
//                 }
//               >
//                 Team of Microsoft-certified professionals with expertise across
//                 Microsoft 365, Defender, Copilot, and Power BI
//               </p>
//             </div>
//           </div>
//           <div className="flex gap-4 mt-6">
//             <div>
//               {" "}
//               <Image
//                 src={"/images/optimized/microsoft-partner/logo.png"}
//                 alt="Microsoft Solutions Logo"
//                 width={37}
//                 height={37}
//               />
//             </div>
//             <div className="flex flex-col">
//               <h3
//                 className={
//                   "font-semibold text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] "
//                 }
//               >
//                 Complete Microsoft Solutions{" "}
//               </h3>
//               <p
//                 className={
//                   "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 "
//                 }
//               >
//                 End-to-end deployment from setup to licensing, including
//                 tailored solutions for businesses, startups, and IT teams.
//               </p>
//             </div>
//           </div>
//           <div className="flex gap-4 mt-6">
//             <div>
//               {" "}
//               <Image
//                 src={"/images/optimized/microsoft-partner/point3.png"}
//                 alt="Local Support Logo"
//                 width={37}
//                 height={37}
//               />
//             </div>
//             <div className="flex flex-col">
//               <h3
//                 className={
//                   "font-semibold text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] "
//                 }
//               >
//                 Local Support, Microsoft Standards{" "}
//               </h3>
//               <p
//                 className={
//                   "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 "
//                 }
//               >
//                 Nepal-based priority support with quick response times and
//                 genuine Microsoft licensing
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;


import Image from 'next/image';
import React from 'react';

export default function WhyChoose() {
  return (
    <section className="bg-white py-10 px-6 md:px-16 lg:px-24">
      <div className="container mx-auto flex flex-wrap lg:flex-nowrap gap-12 xl:gap-18 2xl:gap-20 items-center">

        {/* Left Column: Video Placeholder */}
        <div className="relative aspect-square w-full max-w-125 mx-auto lg:mx-0 bg-[#F3F3F3] rounded-2xl flex items-center justify-center group cursor-pointer border border-gray-100 shadow-sm transition hover:shadow-md">
          {/* Play Button */}
          <div className="w-20 h-20 bg-transparent flex items-center justify-center transition transform group-hover:scale-110">
            <svg
              className="w-16 h-16 text-[#CCCCCC] group-hover:text-gray-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Right Column: Features Content */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-[1.2] tracking-tight">
            Why Choose <span className="text-[#1D4ED8]">Nest Nepal</span> as Your Zoom Partner in Nepal?
          </h2>

          <div className="space-y-6 pt-2 max-w-2xl">
            {/* Feature 1 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#1D4ED8]">
                {/* Badge/Expertise Icon */}
                <Image
                  src={"/images/optimized/microsoft-partner/point1.png"}
                  alt="Microsoft-Certified Expertise Logo"
                  width={37}
                  height={37}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Zoom-Certified Expertise</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Team of Microsoft-certified professionals with expertise across Microsoft 365, Defender, Copilot, and Power BI.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#2563EB]">
                <Image
                  src={"/images/optimized/microsoft-partner/logo.png"}
                  alt="Microsoft Solutions Logo"
                  width={37}
                  height={37}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Complete Zoom Solutions</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  End-to-end deployment from setup to licensing, including tailored solutions for businesses, startups, and IT teams.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#EA580C]">
                {/* Location/Map Pin Icon */}
                <Image
                  src={"/images/optimized/microsoft-partner/point3.png"}
                  alt="Local Support Logo"
                  width={37}
                  height={37}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Local Support, Zoom Standards</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Nepal-based priority support with quick response times and genuine Microsoft licensing.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}