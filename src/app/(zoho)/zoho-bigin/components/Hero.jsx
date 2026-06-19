

import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import "./Zoho.css";
import LightRays from "@/components/reusables/LightRays";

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
        "bg-white/10 text-white",
    },

    // Main Heading (H1)
    h1: [
      { text: "Transform Your Business With Zoho CRM Solutions " },
      { br: <br className="hidden lg:block" /> },
    ],
    h1Color: "text-white!",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",
    featureTextColor: "text-white",
    // Description Paragraph
    description:
      "Enhance your business operations in Nepal with secure email, cloud storage, collaboration tools, and AI-powered applications built for flexible and efficient remote work.",
    descColor: "text-white",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "AI-Powered Workflows & Productivity",
      "Business Email & Team Collaboration",
      "Advanced Security & Compliance",
      "Secure Cloud Storage & File Access",
    ],
    featureIconColor: "#fff",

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
      text: "Get a Quote",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-white text-white  active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };


  return (
    <section
      className=" relative "
    >

      <div className="container mx-autop grid grid-cols-1 xl:gap-10 items-center lg:grid-cols-5 pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <svg className="absolute -left-10 animate-pulse -top-7" width="39" height="38" viewBox="0 0 39 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="mask0_21_36896" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="39" height="38">
              <g clip-path="url(#clip0_21_36896)">
                <path d="M0.73999 22.5951C9.17699 20.7321 11.693 18.2151 13.557 9.77809C13.653 9.34609 14.038 9.03809 14.481 9.03809C14.924 9.03809 15.31 9.34509 15.405 9.77809C17.268 18.2151 19.785 20.7311 28.222 22.5951C28.654 22.6911 28.962 23.0761 28.962 23.5191C28.962 23.9621 28.655 24.3481 28.222 24.4431C19.785 26.3061 17.269 28.8231 15.405 37.2601C15.309 37.6921 14.924 38.0001 14.481 38.0001C14.038 38.0001 13.652 37.6931 13.557 37.2601C11.694 28.8231 9.17699 26.3071 0.73999 24.4431C0.30799 24.3471 0 23.9621 0 23.5191C0 23.0761 0.30699 22.6901 0.73999 22.5951Z" fill="#141414" />
                <path d="M23.3682 7.605C28.1012 6.559 29.5132 5.148 30.5582 0.415C30.6122 0.172 30.8282 0 31.0762 0C31.3242 0 31.5411 0.172 31.5941 0.415C32.6401 5.148 34.0511 6.56 38.7841 7.605C39.0271 7.659 39.1992 7.875 39.1992 8.123C39.1992 8.371 39.0271 8.588 38.7841 8.641C34.0511 9.687 32.6391 11.098 31.5941 15.831C31.5401 16.074 31.3242 16.246 31.0762 16.246C30.8282 16.246 30.6112 16.074 30.5582 15.831C29.5122 11.098 28.1012 9.686 23.3682 8.641C23.1252 8.587 22.9531 8.371 22.9531 8.123C22.9531 7.875 23.1252 7.658 23.3682 7.605Z" fill="#141414" />
              </g>
            </mask>
            <g mask="url(#mask0_21_36896)">
              <rect width="39" height="38" fill="url(#paint0_linear_21_36896)" />
            </g>
            <defs>
              <linearGradient id="paint0_linear_21_36896" x1="0.25" y1="38.25" x2="38.75" y2="-0.25" gradientUnits="userSpaceOnUse">
                <stop stop-color="white" />
                <stop offset="1" stop-color="white" stop-opacity="0" />
              </linearGradient>
              <clipPath id="clip0_21_36896">
                <rect width="39" height="38" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/zoho/zoho-bigin.png"
              width={1400}
              height={745}
              alt="Zoho Bigin Hero Illustration"
              priority
              className="h-full w-full object-contain scale-110 lg:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
