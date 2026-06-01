import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";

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

const MainHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill 
    badge: {
      show: true,
      text: "Managed Copilot in Nepal",
      className:
        "bg-gradient-to-r from-[#0078D4]/12 to-[#BD75FD]/12 text-[#1C1C1C]",
    },

    // Main Heading (H1)
    h1: [
      { text: "Microsoft Azure",
        className:
          "text-[#0078D4]",
       },
       {text: " in Nepal-"},
      { br: <br className="hidden lg:block" /> },
      { text: "Scalable Cloud Solutions " },
      { br: <br className="hidden lg:block" /> },
      {
        text: "for Every Business"
      },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Access Microsoft Azure cloud services in Nepal. Boost productivity, secure your business data, and scale easily with Nest Nepal, Nepal’s trusted cloud platform.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Data Protection",
      "Fast Performance",
      "Reliable Support",
    ],
    featureIconColor: "#0067FF",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "Check Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[linear-gradient(253.87deg,_#8176F0_1.73%,_#0078D4_64.45%)] text-white hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a quotation",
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
        backgroundImage: `url('/revamp/microsoft-azure/microsoft-azure-hero-bg.png')`,
      }}
    >
      <div className="container mx-auto grid grid-cols-1 items-center lg:grid-cols-5 md:py-4 xl:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl">
            <Image
              src="/revamp/microsoft-azure/hero.png"
              width={1400}
              height={1000}
              alt="Microsoft 365 Hero Illustration"
              priority
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainHero;
