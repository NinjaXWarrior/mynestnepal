"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./NewHero.css";
function NewHero() {
  return (
    <div className="container">
      <div className="grid xl:grid-cols-10 relative">
        <div className="grid w-full xl:col-span-5  justify-center">
          <div className="flex flex-col justify-center ">
            <div className="py-4">
              <span
                className={
                  "text-sm leading-5 font-[500] bg-[#ECFFE6CC] text-[#728F68] px-2 py-1 rounded-md " +
                  poppinsfont
                }
              >
                NodeJS Hosting in Nepal
              </span>
            </div>
            <h1
              className={
                "font-bold text-4xl md:text-5xl py-2 md:leading-[52px] " +
                montserratfont
              }
            >
              Enhance your{" "} <span className="text-[#9ABD57]"> NodeJS </span> 
              Hosting Experience
            </h1>
            <p
              className={
                "text-[#242424] leading-7 text-base pt-[12px] lg:max-w-xl " +
                dmsansfont
              }
            >
            Optimized for Node.js, scalable resources, advanced security, and seamless npm, Git, and monitoring integration.
            </p>
            <ul
              className={
                "flex gap-x-8 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-6">
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/email.svg"
                    alt="Email Archiving"
                  />
                  Email Archiving
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/effortless.svg"
                    alt="Effortless Migration"
                  />
                  Effortless Migration
                </li>
              </div>
              <div className="flex flex-col gap-6">
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/fort.svg"
                    alt="Fortified"
                  />
                  Fortified
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/brand.svg"
                    alt="Branded Email"
                  />
                  Branded Email
                </li>
              </div>
            </ul>

            <div className="flex mt-3 gap-6">
              <button
                className={
                  "bg-black text-white text-nowrap font-medium text-[14.5] py-3 rounded-lg px-6  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </button>
              <div className="flex">
                <button
                  className={
                    "text-[14.5] text-[#242424] tracking-wider text-nowrap ml-2  flex items-center md:mr-2 gap-4  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>

            <div
              className={"md:flex items-center gap-2 py-5 rounded-lg " + dmsansfont}
            >
              <div className="text-left md:text-center">
                <p className="text-4xl font-bold py-2 ext-center flex-col flex gap-3 pr-8 md:border-r-2 t border-black">
                  10k+
                  
                </p>
                <span className="text-sm  pr-8 text-[#242424]">Clients Served</span>
                
              </div>
              <div className="text-left sm:text-center">
                <p className="text-4xl font-bold py-2 sm:px-8 md:border-r-2 border-black">
                  30k+
                </p>
                <span className="text-sm text-[#242424]">Websites Hosted</span>
              </div>
              <div className="text-left sm:text-center">
                <p className="text-4xl font-bold py-2 sm:px-8">390</p>
                <span className="text-sm text-[#242424]">Resources</span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 relative xl:flex hidden">
          <div className="xl:flex hidden justify-start h-full w-full">
            <Image
              width={750}
              height={600}
              src={"/images/nodejs/nodegirl.svg"}
              alt="hero girl"
              className=""
            />
          </div>
          <div className="absolute left-[7%] top-[68%] bg-[#F8FFF8B2] rounded-lg p-6 hidden xl:flex items-center space-x-3 max-w-[310px] gradient-border">
        <div className="">
          <div className="object-contain px-1">
            <Image
              width={73}
              height={73}
              src="/images/nodejs/greencall.svg"
              alt="phone"
            />
          </div>
        </div>

        <div className={"flex-1 " + dmsansfont}>
          <h2 className="text-sm font-bold">Book appointment</h2>
          <p className="text-[10.7px] font-medium my-2 text-[#393939]">
            Speak with our experts about your goals
          </p>
          <button className="bg-[#749D76] text-white font-semibold px-4 py-2 rounded-sm text-xs hover:scale-[1.03] transition-all duration-300 ease-in-out">
            Schedule Now
          </button>
        </div>
      </div>
<div className="absolute -top-[70px] -left-12">
  <Image src="/images/nodejs/js.svg" alt="js" width={125} height={125}/>
</div>

        </div>
   
      </div>

   
    </div>
  );
}

export default NewHero;





// "use client";
// import { MoveUpRight, X } from "lucide-react";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";

// const Hero = () => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const hasExited = localStorage.getItem("exit");
//     if (!hasExited) {
//       const handleMouseLeave = (e) => {
//         if (e.clientY <= 0) {
//           setIsVisible(true);
//           localStorage.setItem("exit", "true");
//         }
//       };
//       document.addEventListener("mouseleave", handleMouseLeave);
//       return () => document.removeEventListener("mouseleave", handleMouseLeave);
//     }
//   }, [isVisible]);
//   const features = [
//     { icon: "/office1.png", text: "Email Archiving" },
//     { icon: "/office2.png", text: "Fortified" },
//     {
//       icon: "/office3.png",
//       text: "Effortless Migration",
//     },
//     { icon: "/office4.png", text: "Branded Email" },
//   ];
//   const stats = [
//     { value: "10k+", label: "Clients Served" },
//     { value: "30k+", label: "Websites Hosted" },
//     { value: "390", label: "Resources" },
//   ];
//   return (
//     <div className="container">
//       <div className="pt-4 grid ">
//         <div className="flex flex-col lg:flex-row justify-end">
//           <div className=" mt-[22px] flex flex-col justify-center">
//             <div>
//               <span className="font-poppins font-[500] text-sm leading-5 py-1 px-2 rounded-lg text-[#728F68] bg-[#ECFFE6CC]">
//                 NodeJS Hosting in Nepal
//               </span>
//             </div>
//             <p className="font-montserrat font-[700] text-4xl sm:text-5xl leading-[42px] sm:leading-[52px] max-w-[588px] pt-4 pb-2">
//               Enhance your <span className="text-[#9ABD57]">Node JS</span>{" "}
//               Hosting Experience
//             </p>
//             <div className="">
//               <p className="font-dmsans font-[400] text-sm leading-6 tracking-wide py-4 max-w-[505px]">
//                 Optimized for Node.js, scalable resources, advanced security,
//                 and seamless npm, Git, and monitoring integration.
//               </p>
//               <div className="max-w-[380px]">
//                 <ul className="space-y-4 grid grid-cols-1 md:grid-cols-2">
//                   {features.map((feature, index) => (
//                     <li key={index} className="flex items-center space-x-3">
//                       <Image
//                         src={feature.icon}
//                         alt={`${feature.text} Icon`}
//                         height={18}
//                         width={18}
//                       />
//                       <span className="font-dmsans font-[400] text-sm leading-5">
//                         {feature.text}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//             <div>
//               <div className="flex flex-col sm:flex-row mt-[27.49px] mb-4 gap-4 font-dmsans font-[500] text-sm leading-5 text-center">
//                 <button className="bg-[#0E0E0F] px-6 py-3 text-white rounded-xl">
//                   Check Plans
//                 </button>
//                 <Dialog open={isVisible} onOpenChange={setIsVisible}>
//                   {/* <DialogTrigger asChild>
//                     <button className="bg-[#0E0E0F] h-[38.33px] w-full sm:w-[120.66px] text-white">
//                       Check Plans
//                     </button>
//                   </DialogTrigger> */}
//                   <DialogContent className="p-0 max-w-[700px] shadow-[#D4D4FF]">
//                     <div className="relative ">
//                       <div className="relative max-h-[530px]">
//                         <Image
//                           src="/popup1.png"
//                           height={700}
//                           width={700}
//                           alt="Popup Background"
//                           className="object-cover w-full h-[530px] hidden sm:flex"
//                         />
//                         <Image
//                           src="/respop.png"
//                           height={700}
//                           width={700}
//                           alt="Popup Background"
//                           className="object-cover w-full h-[530px] flex sm:hidden"
//                         />
//                         <div className="absolute inset-0 flex flex-col justify-evenly sm:justify-between items-start space-y-6 py-1 sm:py-8 px-0 sm:px-8 text-center">
//                           <DialogTitle className="sr-only">
//                             Are You Sure You’re Leaving?
//                           </DialogTitle>

//                           <div className="pt-0 sm:pt-8 max-w-[405px]">
//                             <p className="font-poppins font-[700] text-4xl leading-[48px] max-w-[355px]">
//                               Are You Sure{" "}
//                               <span className="text-gradient-card">
//                                 You’re Leaving
//                               </span>{" "}
//                               ?
//                             </p>
//                             <p className="font-dmsans font-[400] text-xl leading-6 text-[#6E6B6B] max-w-[385px] py-2">
//                               We’ve got great deals and support waiting for you!
//                             </p>
//                             <button className="bg-gradient-to-r from-[#1818B3] to-[#3A3AEA] text-white font-dmsans font-[600] text-xs leading-6 px-8 py-1 mt-6 rounded-xl hover:scale-105 transition-all ease-in-out">
//                               View Deals
//                             </button>
//                           </div>
//                           <div className="hidden md:flex absolute left-96 bottom-0">
//                             <Image
//                               src="/kti.svg"
//                               height={560}
//                               width={315}
//                               alt=""
//                             />
//                           </div>

//                           <div className="text-white flex flex-col justify-center items-start pl-10 sm:pl-40 space-y-3 sm:space-y-0">
//                             <p className="font-dmsans font-[600] text-lg sm:text-xs leading-6">
//                               Nest Nepal Business Solution Pvt. Ltd.
//                             </p>
//                             <p className="font-dmsans font-[300] text-lg sm:text-xs leading-6">
//                               Dhobighat, Lalitpur, Nepal
//                             </p>
//                             <p className="font-dmsans font-[600] text-lg sm:text-xs leading-6">
//                               01-5917627 , 01-5917927
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </DialogContent>
//                 </Dialog>

//                 <button className="flex items-center justify-center gap-1 px-10 w-full sm:w-auto text-center">
//                   Get Quotation <MoveUpRight className="h-4 w-6" />
//                 </button>
//               </div>
//             </div>
//             <div className="grid grid-cols-3 divide-x-2 divide-[#231F20] pt-7">
//               {stats.map((stat, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col justify-center items-center"
//                 >
//                   <h1 className="font-dmsans font-[700] text-4xl leading-10 text-black pb-2">
//                     {stat.value}
//                   </h1>
//                   <p className="font-dmsans font-[400] text-sm leading-5 tracking-wide text-center text-[#242424]">
//                     {stat.label}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

          // <div className="hidden lg:flex justify-center items-center">
          //   <div className=" relative flex ">
          //     <div className="flex gap-4 px-1 py-3 flex-row justify-center items-center mx-auto rounded-lg  space-y-1 absolute z-10 left-[14rem] top-[12.5rem] transform -translate-x-1/2 -translate-y-1/2 !bg-[#f8fff8b3] border-[0.9px] gradient-border backdrop-blur-lg min-w-[260px]">
          //       <div>
          //         <Image src="/nodejscall.svg" height={50} width={50} alt="" />
          //       </div>
          //       <div className="flex flex-col">
          //         <p className="font-dmsans font-[700] text-xs leading-4 text-[#393939]">
          //           Book Appointment
          //         </p>
          //         <p className="max-w-[160px] font-dmsans font-[500] text-[10px] leading-3 text-[#6D6969] py-1 mt-1">
          //           Speak with our experts about your goals
          //         </p>
          //         <div className="mt-2">
          //           <button className="bg-[#749D76] font-dmsans font-[600] text-[10px] leading-3 text-[#FFFFFF] px-4 py-2 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
          //             Schedule Now
          //           </button>
          //         </div>
          //       </div>
          //     </div>
          //   </div>
          //   <Image
          //     height={700}
          //     width={700}
          //     src="/nodefull.svg"
          //     alt="Node JS Hosting"
          //   />
          // </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;

