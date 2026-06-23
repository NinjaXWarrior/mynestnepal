"use client"
import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";
import "./hero.css";

const FloatingIcon = ({ src, alt = "Icon", config, className = "" }) => (
  <div className={`absolute z-30 flex items-center justify-center rounded-full ${config.position} ${config.size} ${className}`}>
    <div className="relative w-[60%] h-[60%]">
      <Image src={src} alt={alt} fill className="object-contain" />
    </div>
  </div>
);

const NewHero = () => {
  const HERO_LEFT_CONTENT_PROPS = {
    badge: { show: true, text: "Zoho Mail in Nepal", className: "bg-[#FFE999]" },
    h1: [
      { text: "Zoho Mail in Nepal: Secure &" },
      { br: <br className="hidden lg:block" /> },
      { text: "Professional Business Email" },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",
    description: " Build stronger brand credibility with professional, ad-free business email hosting. Collaborate seamlessly with shared calendars and task boards, backed by advanced security.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "100% Ad-Free Communication",
      "Custom Business Email",
      "Smooth Team Collaboration",
    ],
    featureIconColor: "#0067FF",
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      className: "bg-[linear-gradient(253.87deg,_#8176F0_1.73%,_#0078D4_64.45%)] text-white  active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      className: "border border-[#202020] text-[#202020] active:scale-95 rounded-lg text-sm sm:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  return (
    <section className="relative  overflow-hidden flex items-center">

      {/* Background Gradient Blurs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[50%] left-[-10%] w-[40%] h-[20%] rounded-full bg-[#d9aa00] opacity-40 blur-[120px]" />
        
        <div className="absolute bottom-[50%] right-[-5%] w-[45%] h-[20%] rounded-full bg-[#9ba3e7] opacity-50 blur-[100px]" />

      </div>



      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12 gap-2 lg:gap-12">

          {/* Left Column */}
          <div className="lg:col-span-5">
            <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
          </div>

          {/* Right Column (UI Preview) */}
          <div className="relative lg:col-span-7 flex items-center justify-center lg:justify-end">
            <div className="relative w-full flex items-center justify-center">

              {/* Floating Icons */}
              <FloatingIcon
                src="/revamp/zoho-mail/mail.svg"
                className="animate-float-slow hidden lg:flex"
                config={{
                  position: "top-[15%] left-[5%] md:top-[14%] md:left-6 shadow-2xl bg-white",
                  size: "w-12 h-12 md:w-20 md:h-20"
                }}
              />

              <FloatingIcon
                src="/revamp/zoho-mail/star.svg"
                className="animate-twinkle hidden lg:flex"
                config={{
                  position: "top-[45%] -left-4 md:left-9",
                  size: "w-10 h-10 md:w-16 md:h-16"
                }}
              />

              <FloatingIcon
                src="/revamp/zoho-mail/zoho.svg"
                className="animate-zoom hidden lg:flex"
                config={{
                  position: "top-[10%] right-[-2%] md:-right-10 md:top-10 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.25)]",
                  size: "w-12 h-12 md:w-20 md:h-20"
                }}
              />

              {/* Main UI Image Wrapper */}
              <div className="relative z-20 w-full">
                <Image
                  src="/revamp/zoho-mail/zoho-hero.png"
                  width={1200}
                  height={745}
                  alt="Zoho Mail Dashboard"
                  priority
                  quality={100}
                  className="w-full h-auto object-cover hidden lg:block lg:scale-125"
                  style={{ imageRendering: 'auto' }}
                />


                 <Image
                  src="/revamp/zoho-mail/hero.webp"
                  width={1200}
                  height={745}
                  alt="Zoho Mail Dashboard"
                  priority
                  quality={100}
                  className="w-full h-auto object-cover block lg:hidden"
                  style={{ imageRendering: 'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;