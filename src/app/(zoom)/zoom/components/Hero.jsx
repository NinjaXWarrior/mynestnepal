// import Link from 'next/link';
// import React from 'react';


// export default function HeroSection() {
//   return (
//     <section className="min-h-[80vh] flex items-center">
//       <div
//         className="relative w-full h-full flex items-center overflow-hidden  pt-8 pb-4  text-white">
//         <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
//           <div className="lg:col-span-6 flex flex-col items-start space-y-6">
//             <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/10 tracking-wide">
//               Partners
//             </span>

//             <h1 className=" tracking-tight ">
//               Zoom Partner in Nepal for Modern Communication & Collaboration
//             </h1>

//             <p className="text-slate-200  text-base md:text-lg leading-relaxed max-w-xl">
//               Make business communication easier with Zoom in Nepal. From virtual meetings, webinars, and team collaboration to cloud communication, Nest Nepal provides complete Zoom deployment and support according to your business needs.
//             </p>

//             <div className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto">
//               <a href="https://wa.me/+9779815111199" target="_blank" rel="noopener noreferrer">
//                 <button className="bg-white text-[#132864] font-semibold px-6 py-3 rounded-xl transition duration-300 hover:bg-opacity-90 shadow-lg text-center w-full sm:w-auto">
//                   Check Plans
//                 </button>
//               </a>
//               <Link href={"/zoom/#plans"}>
//                 <button className="bg-transparent border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 hover:bg-white/10 hover:border-white text-center w-full sm:w-auto">
//                   Get a quotation
//                 </button>
//               </Link>
//             </div>
//           </div>

//           <div className="lg:col-span-6 relative w-full  select-none flex flex-col gap-12">

//             <div className='mb-5'>
//               <img src="/revamp/zoom/ai-companion.png" alt="" className="w-60" />

//             </div>
//             <div>
//               <img src="/revamp/zoom/hero.webp" alt="" className="scale-120" />

//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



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

const HeroSection = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill 
    badge: {
      show: true,
      text: "Zoom in Nepal",
      className:
        "bg-[#FFFFFF24] text-white",
    },

    // Main Heading (H1)
    h1: [
      {
        text: "Zoom Partner in Nepal for Collaboration ",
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
      "Host private video meetings and improve team communication using unified collaboration tools.",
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
        "bg-white text-black  active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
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
              src="/revamp/zoom/hero.webp"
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

export default HeroSection;
