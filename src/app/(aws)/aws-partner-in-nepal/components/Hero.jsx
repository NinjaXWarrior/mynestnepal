import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import AWSAnimatedRadar from "./AWSAnimatedRadar";

const Hero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // Badge Pill
    badge: {
      show: true,
      text: "AWS Partner",
      className: "bg-[#F18C46]/23 text-[#1C1C1C]",
    },

    // Main Heading (H1)
    h1: [
      {
        text: "Nepal's Most Reliable AWS Partner - Scalable and Secure Cloud Solutions",
      },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",

    // Description Paragraph
    description:
      "Nest Nepal is an official AWS Partner in Nepal helping businesses migrate to the cloud, manage AWS services, and reduce infrastructure costs. Local support included.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",

    // Primary Call-to-Action Button
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[#F18C46] text-white hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border-2 border-gray-600 text-gray-600 hover:border-blue-500 hover:text-blue-500 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },

    stackedAvatars: {
      show: true,
      label: "All of our AWS Products",
      items: [
        { imageSrc: "/revamp/aws/icon1.webp", alt: "AWS products" },
        { imageSrc: "/revamp/aws/icon2.webp", alt: "AWS products" },
        { imageSrc: "/revamp/aws/icon3.webp", alt: "AWS products" },
        { imageSrc: "/revamp/aws/icon4.webp", alt: "AWS products" },
        { imageSrc: "/revamp/aws/icon5.webp", alt: "AWS products" },
      ],
    },
  };

  return (
    <section className="bg-cover bg-center bg-no-repeat">
      {/* circular gradient in the background */}
      <div className="absolute left-box translate-y-[30%] -z-10"></div>
      <div className="absolute left-box right-0 translate-y-[30%] -z-10"></div>

      <div className="container mx-auto grid grid-cols-1 items-center lg:grid-cols-5 pt-4 lg:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative max-h-[100vh] w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0 overflow-visible!">
          <AWSAnimatedRadar />
        </div>
      </div>
    </section>
  );
};

export default Hero;
