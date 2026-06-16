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






