"use client"
import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import Image from "next/image";

// ── Reusable Floating Icon Component 
const FloatingIcon = ({ src, alt = "Icon", config }) => (
  <div className={`absolute z-30 flex items-center justify-center rounded-full ${config.position} ${config.size}`}>
    <div className="relative w-full h-full drop-shadow-xl">
      <Image src={src} alt={alt} fill className="object-contain" />
    </div>
  </div>
);

const NewHero = () => {
  // LEFT CONTENT PROPS (UNTOUCHED as requested)
  const HERO_LEFT_CONTENT_PROPS = {
    badge: {
      show: true,
      text: "Managed Microsoft 365",
      className: "bg-gradient-to-r from-[#0078D4]/12 to-[#BD75FD]/12 text-[#1C1C1C]",
    },
    h1: [
      { text: "Effortless Email Handling " },
      { br: <br className="hidden lg:block" /> },
      { text: "for Business Success.", },
    ],
    h1Color: "text-gray-900",
    h1Size: "text-xl sm:text-2xl md:text-3xl! xl:text-[40px]!",
    description: "Fast, secure, and reliable email solutions designed to streamline your business communication effortlessly.",
    descColor: "text-gray-800",
    descSize: "text-sm md:text-base xl:text-lg",
    features: [
      "AI-Powered Workflows & Productivity",
      "Business Email & Team Collaboration",
      "Advanced Security & Compliance",
    ],
    featureIconColor: "#0067FF",
    primaryBtn: {
      show: true,
      text: "View Plans",
      href: "#plans",
      className: "bg-[linear-gradient(253.87deg,_#8176F0_1.73%,_#0078D4_64.45%)] text-white hover:opacity-70 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm transition-all duration-200",
    },
    secondaryBtn: {
      show: true,
      text: "Get a Quote",
      href: "#contact",
      className: "border-2 border-gray-600 text-gray-600 hover:border-blue-500 hover:text-blue-500 active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 transition-all duration-200",
    },
  };

  return (
    <section
      className="relative overflow-hidden bg-transparent py-12 lg:py-24 flex items-center min-h-[600px]"
      style={{
        backgroundImage: "url('/revamp/zoho-mail/hero-bg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* ── TOP RIGHT GRADIENT GLOW ── */}
      <div 
        className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] rounded-full bg-[#FFF9E5] opacity-60 blur-[120px] pointer-events-none z-0" 
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12 gap-12">

          {/* Left Column */}
          <div className="lg:col-span-5">
            <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />
          </div>

          {/* Right Column (UI Preview) */}
          <div className="relative lg:col-span-7 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[700px]">
              
              {/* Floating Icons */}
              <FloatingIcon
                src="/revamp/zoho-mail/star.svg"
                config={{ position: "top-[45%] -left-4 md:-left-10", size: "w-8 h-8 md:w-12 md:h-12" }}
              />
              <FloatingIcon
                src="/revamp/zoho-mail/mail.svg"
                config={{ position: "-top-12 -left-6 md:-left-30", size: "w-16 h-16 md:w-24 md:h-24" }}
              />
              <FloatingIcon
                src="/revamp/zoho-mail/zoho.svg"
                config={{ position: "-top-10 -right-4 md:-right-8", size: "w-16 h-16 md:w-24 md:h-24" }}
              />

              {/* Main UI Image with bottom mask */}
              <div className="relative z-10 [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]">
                <Image
                  src="/revamp/zoho-mail/hero.png"
                  width={1200}
                  height={745}
                  alt="Zoho Mail Dashboard"
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
                />
              </div>

              {/* Decorative Background Lines */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 -z-10">
                <Image
                  src="/revamp/zoho-mail/outer-line.svg"
                  width={1000}
                  height={1000}
                  alt="bg-lines"
                  className="w-full h-full object-contain scale-[1.8] rotate-12"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── WHITE FADE OVERLAY (BOTTOM) ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-20" />
    </section>
  );
};

export default NewHero;