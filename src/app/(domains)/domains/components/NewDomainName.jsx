"use client";

import Button from "@/components/reusables/Button";
import Image from "next/image";

// Dataset separated to match the exact visual groups in the image
const recommendedDomains = [
  {
    key: "com",
    price: "2500",
    image: "/images/optimized/domains/com.svg",
  },
  {
    key: "org",
    price: "2500",
    image: "/images/optimized/domains/org.webp",
  },
  {
    key: "net",
    price: "2500",
    image: "/images/optimized/domains/net.png",
  },
];

const regularDomains = [
  {
    key: "xyz",
    price: "2500",
    image: "/images/optimized/domains/xyz.png",
  },
  {
    key: "info",
    price: "2500",
    image: "/images/optimized/domains/info.avif",
  },
  {
    key: "online",
    price: "2500",
    image: "/images/optimized/domains/online.png",
  },
  {
    key: "io",
    price: "2500",
    image: "/images/optimized/domains/io.png",
  },
];

function NewDomainNames() {
  return (
    <div
      className="my-12 py-16"
      style={{
        background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), radial-gradient(189.9% 89.62% at 56.54% 50%, #045DC3 17.31%, #1A326D 100%)",
        backgroundColor: "#251951",
      }}
    >
      <div id="domain" className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="flex mb-16 flex-col justify-center items-center text-center text-white">
          <h2 className="text-3xl md:text-[40px] font-semibold tracking-tight mb-3 text-white!">
           Choose The Most Popular Domain Extension
           </h2>
          <p className="font-light text-base md:text-lg opacity-90 max-w-2xl">
Whether you’re starting something new or expanding your brand, the right extension sets expectations and builds trust.
          </p>
        </div>

        {/* Top Row: 3 Recommended Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8  mx-auto mb-8">
          {recommendedDomains.map((domain) => (
            <div
              key={domain.key}
              className="relative bg-white flex flex-col justify-between items-center text-center rounded-2xl p-8 pt-10 shadow-md min-h-[340px] w-full"
            >
              {/* Pinned Top-Center Recommended Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#A2C7FF]  text-xs font-semibold px-4 py-1 rounded-md shadow-sm">
                Recommended
              </div>

              {/* Logo */}
              <div className="h-14 flex items-center justify-center mt-2">
                <Image
                  src={domain.image}
                  alt={`${domain.key} domain`}
                  width={110}
                  height={50}
                  className="object-contain"
                />
              </div>

              {/* Pricing Content */}
              <div className="w-full flex flex-col items-center">
                <p className="text-[28px] font-bold text-[#1E1E1E] tracking-tight mb-5">
                  रु.{domain.price}/yr
                </p>

                <Button
                  href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                  aria-label={`Check availability for ${domain.key} domain`}
                  variant="pricing"
                  className=" bg-[#1A4391] hover:bg-[#123475] text-white py-3 rounded-lg font-medium text-sm transition-colors text-center block mb-4"
                >
                  Get Now 
                </Button>

                {/* Inline Renewal & Saving Footer */}
                <div className="flex items-center justify-center gap-2 text-[#707070] text-[13px]">
                  <span>Renews at Rs.{domain.price}/year</span>
                  <span className="bg-[#E3F7EA] text-[#24A15A] text-xs font-medium px-2 py-0.5 rounded">
                    70% Saving
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: 4 Regular Domain Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {regularDomains.map((domain) => (
            <div
              key={domain.key}
              className="relative bg-white flex flex-col justify-between items-center text-center rounded-2xl p-7 pt-12 shadow-md min-h-[320px] w-full"
            >
              {/* Pinned Top-Right Savings Badge */}
              <div className="absolute top-4 right-4 bg-[#E3F7EA] text-[#24A15A] text-xs font-medium px-2 py-0.5 rounded">
                70% Saving
              </div>

              {/* Logo */}
              <div className="h-12 flex items-center justify-center mt-2">
                <Image
                  src={domain.image}
                  alt={`${domain.key} domain`}
                  width={90}
                  height={45}
                  className="object-contain"
                />
              </div>

              {/* Pricing Content */}
              <div className="w-full flex flex-col items-center">
                <p className="text-[26px] font-bold text-[#1E1E1E] tracking-tight mb-5">
                  रु.{domain.price}/yr
                </p>

                <Button
                  href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                  aria-label={`Check availability for ${domain.key} domain`}
                  variant="pricing"
                  className="w-full bg-[#1A4391] hover:bg-[#123475] text-white py-3 rounded-lg font-medium text-sm transition-colors text-center block mb-4"
                >
                 Get Now 
                </Button>

                <p className="text-[#707070] text-[13px]">
                  Renews at <span className="font-medium">Rs.{domain.price}/year</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewDomainNames;