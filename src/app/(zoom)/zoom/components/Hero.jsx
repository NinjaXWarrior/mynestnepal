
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
    badge: {
      show: true,
      text: "Zoom in Nepal",
      className:
        "bg-[#FFFFFF24] text-white",
    },
    h1: [
      {
        text: "Enhance Business Communication with Zoom in Nepal  ",
        className: "text-white",
      },
 
    ],
    h1Color: "text-gray-900",
    h1Size: "",
    description:
      "Host private video meetings securely and improve your daily team communication using unified collaboration tools with 24/7 local support from Nest Nepal.",
    descColor: "text-white",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "High-Definition Virtual Meetings",
            "Customized Admin Control",
      "Seamless Team Collaboration",

      
    ],
    featureTextColor: "text-white",
    featureIconColor: "#ffffff",
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-white text-black  active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },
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
      <div className="container mx-autop grid grid-cols-1 pb-6 lg:pb-0 items-center lg:grid-cols-5  pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative mt-6 lg:mt-0 h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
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
