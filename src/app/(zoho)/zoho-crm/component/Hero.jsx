import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import { features } from "node:process";

const Hero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    // ── Badge Pill ────────────────────────────────────────────
    badge: {
      show: true,
      text: "Zoho CRM in Nepal",
      className: "bg-[#0067FF29] text-[#1C1C1C] font-medium",
    },

    // ── Main Heading (H1) ─────────────────────────────────────
    // Updated from string to structured array for breaking and highlighting
    h1: [
 
      { text: "Zoho CRM ", className: "text-[#0067FF]" }, // Matching your badge color / image accent
      { text: "  in Nepal: Build Strong Customer Relationships" },
    ],
    h1Color: "text-gray-900",
    h1Size: "",

    // ── Description Paragraph ─────────────────────────────────
    description:
      "Simplify your sales operations in Nepal with automated lead tracking, pipeline management, and sales automation solutions.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "Automated sales Pipelines",
      "Smart Lead Management",
      "Real-Time Visuals Reports",
    ],
    featureIconColor: "#0067FF",

    // ── Primary Call-to-Action Button ─────────────────────────
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[#0067FF] text-white hover:bg-[#0067FF] active:scale-95 rounded-lg",
    },

    // ── Secondary Call-to-Action Button ───────────────────────
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border border-[#202020] text-[#202020]  active:scale-95 rounded-lg ",
    },
  };

  return (
    <section
      className="bg-cover bg-center xl:min-h-[85vh] flex justify-center items-center bg-no-repeat rounded-b-4xl"
 
    >
      <div className="container mx-auto grid grid-cols-1 items-center lg:grid-cols-5 gap-6   md:py-4 xl:py-8">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
        </div>

        {/* Right Image Column */}
        <div className="relative h-fit w-full items-start lg:col-span-3 mb-4 sm:mb-6 lg:mb-0">
          <div className="w-full max-w-md mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-none">
            <Image
              src="/revamp/zoho/zoho-crm-hero.webp"
              width={1400}
              height={745}
              alt="Zoho CRM Hero Illustration"
              priority
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
