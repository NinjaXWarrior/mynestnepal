

import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import "./Zoho.css";
import LightRays from "@/components/reusables/LightRays";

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
        "bg-white/10 text-white",
    },

    // Main Heading (H1)
    h1: [
      { text: "Transform Your Business With Zoho CRM Solutions " },
      { br: <br className="hidden lg:block" /> },
      // {
      //   text: "Microsoft 365",
      //   className:
      //     "bg-gradient-to-r from-[#0078D4] to-[#BD75FD] bg-clip-text text-transparent",
      // },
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
        "bg-white text-black hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quote",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-white text-white hover:border-blue-500 hover:text-blue-500 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };


  return (
    <section
      className="zoho-hero-gradient relative "
    >
      <div className="absolute inset-0 ">
        <LightRays
          raysOrigin="top-left"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={ 0.1}
          className="custom-rays"
          pulsating={false}
          fadeDistance={0.5}
          saturation={1}
        />
      </div>
      <div className="container mx-autop grid grid-cols-1 items-center lg:grid-cols-5 pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/microsoft/microsoft356-Hero.png"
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

export default NewHero;
