// "use client";

import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import { features } from "node:process";

// import "@/components/css/main.css";
// import { poppinsfont } from "@/components/font/poppins";
// import Button from "@/components/reusables/Button";
// import Modal from "@/components/reusables/Modal";
// import Image from "next/image";
// import { useState } from "react";
// import "./Hero.css";

// function NewHero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("gsuite");

//   return (
//     <>
//       <Modal
//         isModalOpen={isModalOpen}
//         setIsModalOpen={setIsModalOpen}
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//       />
//       <div className="grid grid-cols-1 xl:grid-cols-10 gap-6 items-center container my-8">
//         <div className="xl:col-span-5">
//           <div className="flex flex-col justify-center w-full h-full">
//             <p className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}>
//               <span className="bg-[#4385F324] px-3 py-2 rounded-full">
//                 <span className="text-[#393939]">
//                   Zoho CRM in Nepal
//                 </span>
//               </span>
//             </p>
//             <h1
//               className={
//                 "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-5xl sm:leading-[44px] md:leading-[50px] max-w-xl "
//               }
//             >
//               Transform Your Business With Zoho CRM Solutions
//             </h1>
//             <p
//               className={
//                 "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-lg pt-[10px] sm:pt-[18px] lg:max-w-xl "
//               }
//             >
//               Take control with Zoho CRM and Nest Nepal: track performance, automate tasks, engage customers, and make data-driven decisions effortlessly.
//             </p>
//             <ul
//               className={
//                 "flex flex-col gap-4 text-[16px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl "
//               }
//             >
//               <>
//                 <li className="flex gap-x-1.5 items-center">
//                   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z" fill="#4285F4" />
//                   </svg>
//                   Easy Website Control
//                 </li>
//                 <li className="flex gap-x-1.5 items-center">
//                   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z" fill="#4285F4" />
//                   </svg>
//                  Seamless Integration
//                 </li>
//               </>
//               < >
//                 <li className="flex gap-x-1.5 items-center">
//                   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z" fill="#4285F4" />
//                   </svg>
//                   Multi Channel Communication
//                 </li>

//               </>
//             </ul>
//             <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">

//               <Button
//                 aria-label="Call now at +977-9815-1111-99"
//                 href="#plans"
//                 className="bg-[#2C77F4] text-white"
//               >
//                 Check Plans
//               </Button>

//               <Button
//                 aria-label="Get a quotation"
//                 variant="outline"
//                 className=""
//                 onClick={() => setIsModalOpen(true)}
//               >
//                 Get a quotation
//               </Button>
//             </div>
//           </div>
//         </div>
//         <div className="hidden h-fit w-fit xl:flex items-start col-span-5 relative">
//           <div className="absolute -translate-y-1/2 -translate-x-1/2 size-14 flex justify-center items-center bg-[#ffffff] shadow rounded-full">
//                    <Image
//               src="/revamp/zoho/pin.webp"
//               width={1390}
//               height={745}
//               alt="consultation"
//             />
//           </div>

//           <div className={""}>
//             <Image
//               src="/revamp/zoho/crm-hero.webp"
//               width={1390}
//               height={745}
//               alt="consultation"
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default NewHero;

const Hero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // ── Badge Pill ────────────────────────────────────────────
    badge: {
      show: true,
      text: "Zoho CRM in Nepal",
      className: "bg-[#0067FF29] text-[#1C1C1C]",
    },

    // ── Main Heading (H1) ─────────────────────────────────────
    // Updated from string to structured array for breaking and highlighting
    h1: [
      { text: "Transform Your Business", br: true },
      { text: "With " },
      { text: "Zoho CRM ", className: "text-[#0067FF]" }, // Matching your badge color / image accent
      { text: "Solutions" },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // ── Description Paragraph ─────────────────────────────────
    description:
      "Take control with Zoho CRM and Nest Nepal: track performance, automate tasks, engage customers, and make data-driven decisions effortlessly.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Easy Setup & Customization",
      "Seamless Integration",
      "Multi Channel Communication",
      "Private and Secured",
    ],
    featureIconColor: "#0067FF",

    // ── Primary Call-to-Action Button ─────────────────────────
    primaryBtn: {
      show: true,
      text: "Check Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // ── Secondary Call-to-Action Button ───────────────────────
    secondaryBtn: {
      show: true,
      text: "Get a quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-gray-600 text-gray-600 hover:border-blue-500 hover:text-blue-500 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  return (
    <section
      className="bg-cover bg-center bg-no-repeat rounded-b-4xl"
      style={{
        backgroundImage: "url('/revamp/zoho/zoho-crm-hero-bg.webp')",
      }}
    >
      <div className="container mx-auto grid grid-cols-1 items-center lg:grid-cols-5 md:py-4 xl:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/zoho/zoho-crm-hero.webp"
              width={1400}
              height={745}
              alt="Zoho CRM Hero Illustration"
              priority
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
