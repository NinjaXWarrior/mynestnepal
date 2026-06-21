// import HeroContentLeft from "@/components/reusables/HeroContentLeft";
// import Image from "next/image";

// const Hero = () => {
//   const HERO_LEFT_CONTENT_PROPS = {

//     badge: {
//       show: true,
//       text: "NordVPN in Nepal",
//       className:
//         "bg-[#FFFFFF24] text-white",
//     },

//     h1: [
//       {
//         text: "NordVPN in Nepal -",
//         className: "text-white",
//       },
//       {
//         text: "Secure, Private & Unrestricted Internet Access",
//         className: "text-white",

//       }
//     ],
//     h1Color: "text-gray-900",
//     h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

//     // Description Paragraph
//     description:
//       "Protect your privacy and secure your online activities with NordVPN. Nest Nepal provides genuine NordVPN subscriptions in Nepal with local support, making setup and account management simple and hassle-free.",
//     descColor: "text-white",
//     descSize: "text-sm md:text-base xl:text-lg",
//     features: [
//       "Genuine NordVPN subscriptions",
//       "Local support from Nepal-based experts",
//       "Secure browsing and online privacy",
//     ],
//     featureTextColor: "text-white",
//     featureIconColor: "#ffffff",

//     primaryBtn: {
//       show: true,
//       text: "View Plans",
//       href: "#plans",
//       ariaLabel: "View available web hosting plans",
//       className:
//         "bg-[#E02F1F] text-white active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
//     },

//     secondaryBtn: {
//       show: true,
//       text: "Get a Quotation",
//       href: "#contact",
//       ariaLabel: "Get a service quotation",
//       className:
//         "border-2 border-white text-white active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
//     },
//   };


//   return (
//     <section
//       className=""
//     >
//       <div className="container mx-autop grid grid-cols-1 items-center lg:grid-cols-2 pt-4 lg:py-8">
//         <div className="lg:col-span-1">
//           <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
//         </div>

//         <div className="relative h-fit w-full items-start lg:col-span-1 mb-4 sm:mb-6 lg:mb-0">
//           <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
//             <Image
//               src="/revamp/nord-vpn/hero.webp"
//               width={890}
//               height={850}
//               alt="Microsoft 365 Hero Illustration"
//               priority
//               className="h-full w-full object-contain "
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { CheckIcon } from "@/icons/CheckIcon";
import "./Hero.css";
import Image from "next/image";
import { useState } from "react";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";

const features = [
  "Genuine NordVPN subscriptions",
  "Local support from Nepal-based experts",
  "Secure browsing and online privacy",
];

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("aws");

  return (
    <section className="relative flex flex-1 justify-center items-center">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container sm:mt-3">
        <div className=" bg-cover grid lg:grid-cols-2 relative rounded-md items-center ">
          <div className="grid w-full px-0 p-6">
            <div className="flex flex-col justify-center">
              <p className={"pb-5 font-medium text-xs leading-4 "}>
                <span className="text-white! aws-badge-gradient px-3 py-2 rounded-md text-[14px] font-medium">
                  NordVPN  Partner
                </span>
              </p>
              <h1
                className={
                  "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-[40px]! sm:leading-[44px] lg:leading-[120%]! max-w-2xl text-white!"}
              >
                Nest Nepal - Authorized NordVPN Partner for Secure and Private Internet Access
              </h1>

              <p
                className={
                  "text-white leading-6 sm:leading-7 text-sm md:text-lg pt-[10px] sm:pt-[18px] lg:max-w-xl "
                }
              >
                Nest Nepal offers secure, encrypted internet access that protects your business data from online tracking, malware, and cyber threats, backed by  24/7 local support
              </p>


              {features.length > 0 && (
                <ul className="flex flex-col gap-2 md:gap-2 my-4">
                  {features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-1.5 md:gap-2 text-sm md:text-base text-gray-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="w-6 h-6 shrink-0"
                        style={{ color: "#ffffff" }}
                      >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18m-.232-5.36l5-6l-1.536-1.28l-4.3 5.159l-2.225-2.226l-1.414 1.414l3 3l.774.774z"
                        />
                      </svg>
                      <span className="text-white">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-3 md:gap-4 items-center mb-5 mt-4 md:mb-6 lg:mb-8">
                <HoverButton
                  href="#plans"
                  className={`inline-flex bg-[#E02F1F] items-center justify-center font-medium text-xs sm:text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md`}
                >
                  View plans
                </HoverButton>

                <HoverButton
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  className={`inline-flex items-center justify-center font-medium text-xs sm:text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md border-white text-white`}
                >
                  <span className="flex items-center gap-2">
                    Get a Quotation
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </HoverButton>
              </div>

            </div>
          </div>

          <div className="relative pb-5">
            <div className="flex items-end  relative justify-evenly h-full w-full">
              <Image
                width={890}
                height={850}
                src="/revamp/nord-vpn/new-hero.webp"
                alt="hero girl"
                className="object-contain"
              />
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;





