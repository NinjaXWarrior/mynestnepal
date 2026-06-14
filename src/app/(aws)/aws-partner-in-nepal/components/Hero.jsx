import HeroContentLeft from "@/components/reusables/HeroContentLeft";
import AWSAnimatedRadar from "./AWSAnimatedRadar";
import Link from "next/link";
import Image from "next/image";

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
      text: "Get Started",
      href: "/aws",
      ariaLabel: "View available web hosting plans",
      className:
        "bg-[#F18C46]! text-white active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-4 py-2 md:px-6 md:py-3 shadow-sm",
    },

    // Secondary Call-to-Action Button
    secondaryBtn: {
      show: true,
      text: "Get a Quotation",
      href: "#contact",
      ariaLabel: "Get a service quotation",
      className:
        "border border-[#202020]! text-[#202020]! active:scale-95 rounded-lg text-xs sm:text-sm md:text-base px-3 py-2 md:px-4 md:py-3 hover:bg-transparent",
    },
  };

  // Clean up: Inline paths directly into the data array
  const AWS_PRODUCTS = [
    {
      name: "Aws product",
      icon: "/revamp/aws/icon1.webp",
      link: "/microsoft-office-ltsc/",
    },
    {
      name: "Aws product",
      icon: "/revamp/aws/icon2.webp",
      link: "/microsoft-office-ltsc/",
    },
    {
      name: "Aws product",
      icon: "/revamp/aws/icon3.webp",
      link: "/microsoft-office-ltsc/",
    },
    {
      name: "Aws product",
      icon: "/revamp/aws/icon4.webp",
      link: "/microsoft-office-ltsc/",
    },
    {
      name: "Aws product",
      icon: "/revamp/aws/icon5.webp",
      link: "/microsoft-office-ltsc/",
    },
  ];

  return (
    <section className="container">
      <div className="grid grid-cols-1 items-center lg:grid-cols-5">
        {/* Left Content Column */}
        <div className="lg:col-span-2">
          <HeroContentLeft {...HERO_LEFT_CONTENT_PROPS} />

          {/* Bottom Products Row */}
          <div className="space-y-3 w-full">
            <p className="uppercase font-bold tracking-wider text-gray-700 text-sm">
              All of our AWS Products
            </p>

            {/* THE FIX: Using Tailwind's negative tracking stack */}
            <div className="flex items-center -space-x-5">
              {AWS_PRODUCTS.map((product, idx) => (
                <Link
                  href={product.link}
                  key={idx}
                  className="relative hover:z-10 transition"
                >
                  <div className="size-14 md:size-16 overflow-hidden rounded-full bg-white flex items-center justify-center hover:scale-110 transition shadow-md border-2 border-white">
                    <Image
                      src={product.icon}
                      alt={product.name}
                      width={61}
                      height={61}
                      className="object-contain"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

       {/* Right Adaptive Visual Column */}
        <div className="relative w-full lg:col-span-3 flex justify-center items-center mb-4 sm:mb-6 lg:mb-0">
          
          {/* DESKTOP VIEW: Live interactive radar animation layout */}
          <div className="hidden lg:block w-full">
            <AWSAnimatedRadar />
          </div>

          {/* MOBILE/TABLET VIEW: Crisp static image replacement */}
          <div className="block lg:hidden w-full max-w-md md:max-w-lg aspect-[4/3] relative">
            <Image
              src="/revamp/aws/hero.webp" 
              alt="AWS Cloud Solutions"
              fill
              priority
              className="object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
