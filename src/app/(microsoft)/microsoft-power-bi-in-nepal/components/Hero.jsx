import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";

const NewHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill
    badge: {
      show: true,
      text: "Microsoft Power BI in Nepal",
      className:
        "bg-gradient-to-r from-[#FFAF0F]/30 to-[#FF7605]/30 text-[#1C1C1C]",
    },

    // Main Heading (H1)
    h1: [
      {
        text: "Microsoft Power BI",
        className:
          "bg-gradient-to-r from-[#FFAF0F] to-[#FF7605] bg-clip-text text-transparent lg:leading-[55px]!",
      },
      {
        text: " in Nepal :  Smarter Data-Driven Decisions",
      },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Turn everyday business information into measurable results with advanced reporting, interactive dashboards, real-time analytics, and performance tracking that support smarter decision-making.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Real-time business analytics data",
      "KPI performance tracking systems",
      "Automated reporting system tools"
    ],
    featureIconColor: "#f98c33ff",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-gradient-to-r from-[#FFAF0F] to-[#FF7605] text-white  active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-gray-600 text-gray-600 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  return (
    <section className="w-full overflow-hidden">
      {/* CHANGED: Adjusted grid layout to allow right element to flush right.
        Added "pr-0" on desktop (lg:pr-0) to align the image with the rightmost boundary edge.
      */}
      <div className="container mx-auto grid grid-cols-1 items-center lg:grid-cols-5 pt-4 lg:py-8 lg:pr-0">
        
        {/* Left Content Column */}
        <div className="lg:col-span-2 px-4 sm:px-6 lg:px-0">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        {/* CHANGED: Replaced inner mx-auto rules with ml-auto to pull layout flush against the right hand container boundary */}
        <div className="relative h-fit w-full flex justify-end lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md ml-auto sm:max-w-xl md:max-w-2xl lg:max-w-full flex justify-end">
            <Image
              src="/revamp/microsoft-powerbi/powerbi.webp"
              width={1400}
              height={745}
              alt="Microsoft 365 Hero Illustration"
              priority
              // CHANGED: object-right forces the image asset itself to sit flush against the right margin
              className="h-full w-full object-contain object-right scale-105 lg:scale-100 origin-right"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default NewHero;