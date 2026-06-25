import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import ZohoAppShowcase from "./ZohoAppShowcase";

const NewHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    badge: {
      show: true,
      text: "Zoho Workplace in nepal",
      className: "bg-[#E4252721] text-sm! font-medium! text-[#1C1C1C]",
    },
    h1: [
      { text: "Secure Team Operations with " },
      { text: "Zoho Workplace ", className: "text-[#DC2022]" },
      { br: <br className="hidden lg:block" /> },

      { text: "in Nepal" },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",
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
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className: "bg-[#DC2022] text-white active:scale-95 rounded-lg",
    },
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className: "text-black bg-white active:scale-95 rounded-lg border-none",
    },
  };

  return (
    <section className="min-h-[70vh] relative bg-cover bg-center bg-no-repeat overflow-hidden">
      {/* Background SVG — behind everything */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] z-0 pointer-events-none">
        <Image
          src="/revamp/zoho/bgzoho2.svg"
          alt=""
          fill
          aria-hidden="true"
          className="object-cover object-bottom"
        />
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-5 min-h-[70vh] gap-10">

        {/* Left — vertically centred in the full section height */}
        <div className="lg:col-span-2 z-20 flex items-center py-12 lg:py-0">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right — showcase anchored to bottom of section */}
        <div className="lg:col-span-3 z-10 flex items-center self-center">
          <ZohoAppShowcase />
        </div>

      </div>
    </section>
  );
};

export default NewHero;