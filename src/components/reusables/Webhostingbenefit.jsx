// import { dmsansfont } from "@/components/font/dmsans";
// import { montserratfont } from "@/components/font/montserrat";
// import { poppinsfont } from "@/components/font/poppins";
// import { Check } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const WebHostingBenefit = ({ title }) => {
//   return (
//     <div className="container my-14">
//       <div className="text-center">
//         <h2
//           className={
//             "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[48.76px] tracking-wide items-center mt-8 " +
//             montserratfont
//           }
//         >
//           {title}
//         </h2>
//         <h3
//           className={
//             "sm:leading-[24px] items-center text-sm sm:text-base md:text-lg text-[#707070] sm:mt-[20px] mt-3 lg:px-36 " +
//             poppinsfont
//           }
//         >
//           Maximize your website's efficiency, security, and flexibility with our
//           innovative cloud hosting solutions. Designed for optimal performance
//           and reliability, tailored to your specific needs.
//         </h3>
//       </div>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 rounded-lg mt-12">
//         <div className="bg-[#F5E6FF] p-10 rounded-lg min-h-auto flex flex-col items-start justify-center">
//           <Image
//             src="/images/optimized/webhosting/infinity.svg"
//             height={30}
//             width={60}
//             className="pb-3"
//             alt="Infinity Icon"
//           />
//           <p
//             className={
//               "text-[#3A0A5A] font-medium tracking-wide text-[18px] sm:text-[20px] " +
//               dmsansfont
//             }
//           >
//             Focus on growing business
//           </p>
//         </div>
//         <div className="relative rounded-lg overflow-hidden">
//           <div className="bg-[url('/images/optimized/webhosting/tree.png')] w-full h-[400px] bg-cover bg-center">
//             <div className="absolute top-[50px] sm:top-[80px] w-full h-full flex justify-center ">
//               <p
//                 className={
//                   "text-[18px] sm:text-[20px] text-[#2F4F2F] font-[500] " +
//                   dmsansfont
//                 }
//               >
//                 Cost-Effective Efficiency
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-[#FFF9E6] rounded-lg h-full overflow-hidden min-h-auto">
//           <div
//             className={
//               "font-[500] text-[18px] sm:text-[20px] leading-[25px] tracking-wide text-[#5A4B00] p-10 text-center " +
//               dmsansfont
//             }
//           >
//             Enhanced Security and Protection
//           </div>
//           <div className="bg-white ml-6 sm:ml-12 text-start rounded-3xl h-full w-full pl-16 pt-14 flex relative">
//             <div className="absolute -left-8 top-7">
//               <Image
//                 src="/images/optimized/webhosting/security.svg"
//                 width={83}
//                 height={83}
//                 alt="Security Icon"
//               />
//             </div>
//             <div className={"flex flex-col justify-start " + poppinsfont}>
//               <p className="font-medium leading-4 sm:leading-5">
//                 Secure your e-commerce
//               </p>
//               <Link
//                 href={"/ecommerce-hosting-in-nepal"}
//                 className="bg-[#0D0D0D] text-[#FFFFFF] font-[500] leading-4 sm:leading-5 items-center text-center px-6 py-3 text-sm rounded-lg my-5"
//               >
//                 Activate Now
//               </Link>
//               <p className="leading-4 sm:leading-5 font-[500]">Our Services:</p>
//               <div className="py-3 leading-4 sm:leading-5">
//                 <p className="py-1 flex items-center justify-start gap-1 text-sm">
//                   <Check size={18} />
//                   SSL Certificate
//                 </p>
//                 <p className="py-1 flex items-center justify-start gap-1 text-sm">
//                   <Check size={18} />
//                   Firewall
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="relative rounded-lg overflow-hidden">
//           <div className="w-full h-[400px] bg-[url('/images/optimized/webhosting/laptop.svg')] bg-cover bg-center rounded-lg">
//             <div className="absolute top-[50px] sm:top-[41px] w-full h-full flex justify-center items-start gap-2 ">
//               <div>
//                 <Image
//                   src="/images/optimized/webhosting/sett.svg"
//                   height={32}
//                   width={32}
//                   alt="Settings Icon"
//                 />
//               </div>
//               <div
//                 className={
//                   "text-[#2F4F2F] font-medium text-[18px] sm:text-[20px] sm:leading-6 items-center tracking-wide " +
//                   dmsansfont
//                 }
//               >
//                 <span>Optimized </span>
//                 <span className="text-[#DD5931]">Performance</span>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="col-span-1 sm:col-span-2 bg-gradient-to-r from-[#B4CCE7] to-[#E4F1FF] grid grid-cols-1 sm:grid-cols-2 rounded-lg">
//           <div
//             className={
//               "text-[#000076] font-semibold sm:text-xl leading-5 sm:leading-6 tracking-wide flex justify-center items-center px-10 sm:px-20 py-6 lg:max-w-7" +
//               dmsansfont
//             }
//           >
//             Reliable Uptime. Guarantee.**
//           </div>
//           <div className="relative flex items-center justify-end">
//             <Image
//               className="absolute h-[95px] w-[98px] top-28 -left-0 bg-white rounded-lg overflow-hidden hidden sm:block"
//               src="/images/optimized/webhosting/clock.svg"
//               alt="Clock Icon"
//               width={81}
//               height={85}
//             />
//             <Image
//               src="/images/optimized/webhosting/magnolia.png"
//               alt="Magnolia Icon"
//               width={447}
//               height={321}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WebHostingBenefit;

import React from 'react'

const WebHostingBenefit = () => {
  return (
    <div>WebHostingBenefit</div>
  )
}

export default WebHostingBenefit