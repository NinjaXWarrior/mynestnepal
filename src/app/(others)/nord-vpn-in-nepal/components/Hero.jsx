// "use client";

// import Button from "@/components/reusables/Button";
// import Modal from "@/components/reusables/Modal";
// import { CheckIcon } from "@/icons/CheckIcon";
// import "./Hero.css";
// import Image from "next/image";
// import { useState } from "react";

// function Hero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("aws");

//   return (
//     <section className="relative flex flex-1 justify-center items-center">
//       <Modal
//         isModalOpen={isModalOpen}
//         setIsModalOpen={setIsModalOpen}
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//       />
//       <div className="container mt-3">
//         <div className=" bg-cover grid lg:grid-cols-2 relative rounded-md items-center ">
//           <div className="grid w-full px-0 p-6">
//             <div className="flex flex-col justify-center">
//               <p className={"pb-5 font-medium text-xs leading-4 "}>
//                 <span className="text-white! aws-badge-gradient px-3 py-2 rounded-md text-[14px] font-medium">
//                   Partners
//                 </span>
//               </p>
//               <h1
//                 className={
//                   "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-[40px]! sm:leading-[44px] md:leading-[50px] max-w-xl text-white!"}
//               >
//                 Nepal's Trusted NordVPN Partner - Secure, Fast & Private Internet Access
//               </h1>

//               <p
//                 className={
//                   "text-white leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl "
//                 }
//               >
//                 Tired of blocked websites and online tracking? NordVPN gives you back control of your internet. Nest Nepal is your local partner for secure, fast, and private browsing across all your devices.
//               </p>

//               <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
//                 <Button
//                   onClick={() => setIsModalOpen(true)}
//                   aria-label="Navigate to plans section"
//                   className="bg-[#E02F1F] text-white"
//                 >
//                   Talk to an Expert
//                 </Button>

//                 <Button
//                   href="#plans"
//                   className="text-white border border-white"
//                   aria-label="Open quotation request modal"
//                   variant="outline"
//                 >
//                   View Plans
//                 </Button>
//               </div>
//             </div>
//           </div>

//           <div className="relative lg:block hidden">
//             <div className="flex items-end  relative justify-evenly h-full w-full">
//               <Image
//                 width={890}
//                 height={850}
//                 src="/revamp/nord-vpn/new-hero.webp"
//                 alt="hero girl"
//                 className="object-contain"
//               />
//             </div>

//           </div>
//         </div>
//       </div>

//     </section>
//   );
// }

// export default Hero;

import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";

const Hero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill 
    badge: {
      show: true,
      text: "Best VPN in World",
      className:
        "bg-[#FFFFFF24] text-white",
    },

    // Main Heading (H1)
    h1: [
      {
        text: "Nord VPN Partner in Nepal for",
        className: "text-white",
      },
      {
        text: "Business Communication & Collaboration",
        className: "text-white",

      }
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Nest Nepal is a certified Microsoft Partner based in Kathmandu, Nepal. We simplify the entire licensing and onboarding process so you can focus on growth along with genuine Microsoft products.",
    descColor: "text-white",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Custom Admin Controls",
      "Seamless Team Collaboration",
      "High-Definition Virtual Meetings",
    ],
    featureTextColor: "text-white",
    featureIconColor: "#ffffff",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "Check Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[#E02F1F] text-white active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-white text-white active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };


  return (
    <section
      className=""
    >
      <div className="container mx-autop grid grid-cols-1 items-center lg:grid-cols-5 pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/nord-vpn/hero.webp"
              width={1400}
              height={745}
              alt="Microsoft 365 Hero Illustration"
              priority
              className="h-full w-full object-contain scale-110 lg:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;






