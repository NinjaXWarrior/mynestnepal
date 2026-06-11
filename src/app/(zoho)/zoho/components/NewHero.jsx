import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";


const NewHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill
    badge: {
      show: true,
      text: "Zoho Workplace in nepal",
      className: "bg-[#E4252721] text-[#1C1C1C]",
    },

    // Main Heading (H1)
    h1: [
      //   { text: "Zoho Workplace in Nepal:" },
      //   { br: <br className="hidden lg:block" /> },
      //   {
      //     text: "Secure & Optimized",
      //   },
      //   { br: <br className="hidden lg:block" /> },
      //   { text: "Team Operations" },
      { text: "Secure Team Operations with " },
      { br: <br className="hidden lg:block" /> },
      {
        text: "Zoho Workplace ",
        className: "text-[#DC2022]",
      },
      { text: "in Nepal" },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Configure, operate, and manage your daily business communications in Nepal through a secure, unified office productivity platform with 24/7 local support.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Secure Enterprise Email",
      "Collaborative Office Suite",
      "Centralized File Management",
    ],
    featureIconColor: "#DC2022",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[#DC2022] text-white hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-black text-black hover:border-[#DC2022] hover:text-[#DC2022] active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  return (
    <section className="relative bg-cover bg-center bg-no-repeat">
      <div className="container mx-autop grid grid-cols-1 items-center lg:grid-cols-5 pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2 z-20">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0 z-20">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/zoho/zohohero.webp"
              width={1400}
              height={745}
              alt="Microsoft 365 Hero Illustration"
              priority
              className="h-full w-full object-contain scale-90"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[50vh] z-0 pointer-events-none">
          <Image
            src="/revamp/zoho/bgzoho2.svg"
            alt="Zoho section background graphic"
            fill
            className="object-cover object-bottom"
          />
        </div>
      </div>
    </section>
  );
};

export default NewHero;
