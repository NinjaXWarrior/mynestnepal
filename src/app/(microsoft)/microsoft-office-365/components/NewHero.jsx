// "use client";

// import Image from "next/image";
// import "@/components/css/main.css";
// import { useState } from "react";
// import Modal from "@/components/reusables/Modal";
// import Button from "@/components/reusables/Button";
// import { MoveUpRight } from "lucide-react";
// import { Check } from "lucide-react";

// function NewHero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("microsoft");

//   const checkItems = [
//     "Effortless Website Operations",
//     "Flexible Storage for Growth",
//     "Blazing Fast Content Deliverys",
//   ];

//   return (
//     <>
//       <Modal
//         isModalOpen={isModalOpen}
//         setIsModalOpen={setIsModalOpen}
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//       />
//       <div className="bg-[#FFFFFF] w-full">
//         <div className="container my-2">
//           <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 pb-10">
//             <div className="flex flex-col justify-center h-full w-full">
//               <h1 className="font-bold sm:font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[56px] sm:leading-11 md:leading-tight max-w-2xl ms-office-365-text-gradient">
//                 Collaborate, Create <br className="hidden lg:block" /> &  Connect With <br className="hidden lg:block" /> Microsoft 365
//               </h1>
//               <p className="text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-4 sm:pt-4.5 lg:max-w-xl ">
//                 Seamless Integration, Robust Security, 24/7 Support: Elevate
//                 Productivity with Tailored Microsoft 365 Hosting Solutions
//                 Today.
//               </p>
//               <ul className="space-y-2 pt-4">
//                 {checkItems.map((item, index) => (
//                   <li
//                     key={index}
//                     className="flex gap-x-3 items-center  text-[16px]  "
//                   >
//                     <button className=" bg-[#0078D4] rounded-full text-white  p-1 ">
//                       <Check className="size-[11px] stroke-3" />
//                     </button>

//                     <span className=" ">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//               <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-4 pt-4">
//                 <Button
//                   className="bg-linear-to-r from-[#1F43ED] to-[#4969FF] text-white font-semibold"
//                   aria-label="Check our available plans"
//                   href="#plans"
//                 >
//                   Check Plans
//                 </Button>

//                 <Button
//                   aria-label="Get a quotation"
//                   className="border-blue-500 text-blue-500 font-semibold"
//                   variant="outline"
//                   onClick={() => setIsModalOpen(true)}
//                 >
//                   Get a quotation
//                 </Button>
//               </div>
//             </div>
//             <div className="grid grid-rows-[1fr_auto] gap-4 h-full">
//               <div className="hidden xl:flex relative items-center justify-center  rounded-md">
//                 <Image
//                   src="/images/optimized/microsoft-office/ms365office.png"
//                   alt="Microsoft Office 365"
//                   height={1000}
//                   width={1000}
//                   className="object-cover object-center"
//                   priority
//                 />
//                 {/* <div className="aspect-[753/350] w-full"></div> */}
//               </div>

//               <div className="grid rounded-md md:grid-cols-2 gap-4">
//                 <div className="bg-[#F1F5FF] p-6 rounded-md flex justify-between items-center">
//                   <div className="flex flex-col items-start justify-center">
//                     <h2 className="font-semibold text-lg leading-tight">
//                       Book an{" "}
//                       <span className="block font-bold text-2xl">
//                         Appointment
//                       </span>
//                     </h2>
//                     <p className="text-sm text-[#393939] py-3 font-medium leading-snug max-w-[180px]">
//                       Speak with our experts about your goals
//                     </p>
//                     <Button
//                       onClick={() => setIsModalOpen(true)}
//                       className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
//                       size="sm"
//                     >
//                       Schedule Call
//                     </Button>
//                   </div>
//                   <div className="hidden lg:block relative w-24 h-24">
//                     <Image
//                       fill
//                       src="/images/optimized/microsoft-office/consu.svg"
//                       alt="consultation"
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>

//                 <div className="bg-[url(/images/optimized/microsoft-office/background.svg)] bg-cover bg-center text-center p-6 flex flex-col items-center justify-center rounded-md border border-white/20">
//                   <p className="font-medium text-xs text-slate-600 mb-1">
//                     1-year purchase required.
//                   </p>
//                   <h2 className="font-bold text-black text-2xl leading-tight mb-4 max-w-[180px]">
//                     Starting at only Rs. 420 /mo
//                   </h2>
//                   <Button
//                     href="#plans"
//                     variant="whitebg"
//                     size="md"
//                     className="shadow-md"
//                   >
//                     Host Website
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default NewHero;


// "use client";

// "use client";

import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";

// ── Reusable Floating Icon Component ───────────────────────────
const FloatingIcon = ({
  src,
  alt = "Microsoft Icon",
  config,
  hoverScale = "hover:scale-110",
  shadow = "drop-shadow-lg",
}) => (
  <div
    className={`absolute transition-transform duration-300 ${config.position} ${config.size} ${hoverScale} ${shadow}`}
  >
    <Image src={src} alt={alt} fill className="object-contain" />
  </div>
);

const NewHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill 
    badge: {
      show: true,
      text: "Managed Microsoft 365",
      className:
        "bg-gradient-to-r from-[#0078D4]/12 to-[#BD75FD]/12 text-[#1C1C1C]",
    },

    // Main Heading (H1)
    h1: [
      { text: "Boost productivity with " },
      { br: <br className="hidden lg:block" /> },
      {
        text: "Microsoft 365",
        className:
          "bg-gradient-to-r from-[#0078D4] to-[#BD75FD] bg-clip-text text-transparent",
      },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Enhance your business operations in Nepal with secure email, cloud storage, collaboration tools, and AI-powered applications built for flexible and efficient remote work.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "AI-Powered Workflows & Productivity",
      "Business Email & Team Collaboration",
      "Advanced Security & Compliance",
      "Secure Cloud Storage & File Access",
    ],
    featureIconColor: "#0067FF",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[linear-gradient(253.87deg,_#8176F0_1.73%,_#0078D4_64.45%)] text-white hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quote",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-gray-600 text-gray-600 hover:border-blue-500 hover:text-blue-500 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  // Centralized Configurations for Floating Badges 
  const iconConfigs = {
    powerpoint: {
      position: "-top-4 -left-4 sm:-top-6 sm:-left-6 md:-top-6 md:-left-6 xl:-top-6 xl:-left-8",
      size: "w-8 h-8 sm:w-16 sm:h-16 md:w-12 md:h-12 xl:w-14 xl:h-14",
    },
    word: {
      position: "top-1/2 -left-6 sm:-left-8 md:-left-10 xl:-left-8 -translate-y-1/6",
      size: "w-12 h-12 sm:w-16 sm:h-16 md:w-16 md:h-16 xl:w-18 xl:h-18",
    },
    excel: {
      position: "-bottom-3 right-4 sm:-bottom-6 sm:right-6 md:-bottom-8 md:right-8 xl:-bottom-10 xl:right-12",
      size: "w-14 h-14 sm:w-[70px] sm:h-[70px] md:w-22 md:h-22 xl:w-26 xl:h-26",
    },
    groupPill: {
      position: "-top-4 -right-2 sm:-top-6 sm:right-0 md:-right-4 md:-top-8 xl:-top-6 xl:right-4",
      size: "w-26 h-10 sm:w-36 sm:h-12 md:w-30 md:h-14 xl:w-[160px] xl:h-[60px]",
    },
  };

  return (
    <section
      className="bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/revamp/zoho/zoho-crm-hero-bg.webp')",
      }}
    >
      <div className="container mx-autop grid grid-cols-1 items-center lg:grid-cols-5 md:py-4 xl:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/microsoft/microsoft365-hero.webp"
              width={1400}
              height={745}
              alt="Microsoft 365 Hero Illustration"
              priority
              className="h-full w-full object-contain"
            />

            {/* Floating Badges / Icons */}
            <FloatingIcon
              src="/revamp/microsoft/powerpointbadge.webp"
              alt="PowerPoint"
              config={iconConfigs.powerpoint}
            />

            <FloatingIcon
              src="/revamp/microsoft/wordbadge.webp"
              alt="Word"
              config={iconConfigs.word}
            />

            <FloatingIcon
              src="/revamp/microsoft/excelbadge.webp"
              alt="Excel"
              config={iconConfigs.excel}
            />

            <FloatingIcon
              src="/revamp/microsoft/msbadge.webp"
              alt="Microsoft Apps"
              config={iconConfigs.groupPill}
              hoverScale="hover:scale-105"
              shadow="drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
