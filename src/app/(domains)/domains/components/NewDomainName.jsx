"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Image from "next/image";

const domainPricing = {
  xyz: {
    original: 3000,
    discounted: 500,
    image: "/images/optimized/domains/xyz.png",
  },
  net: {
    original: 3299,
    discounted: 3000,
    image: "/images/optimized/domains/net.png",
  },
  com: {
    original: 3000,
    discounted: 2500,
    image: "/images/optimized/domains/com.svg",
  },
  in: {
    original: 1600,
    discounted: 1500,
    image: "/images/optimized/domains/in.svg",
  },
  biz: {
    original: 1500,
    discounted: 1299,
    image: "/images/optimized/domains/biz.svg",
  },
  org: {
    original: 3200,
    discounted: 3000,
    image: "/images/optimized/domains/org.webp",
  },
  info: {
    original: 999,
    discounted: 799,
    image: "/images/optimized/domains/info.avif",
  },
  me: {
    original: 3600,
    discounted: 3500,
    image: "/images/optimized/domains/me.avif",
  },
};

const calculateSavings = (original, discounted) => {
  const savings = original - discounted;
  const percentage = Math.round((savings / original) * 100);
  return percentage;
};

function NewDomainNames() {
  return (
    <div
      className="my-12 py-16"
      style={{
        background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), radial-gradient(189.9% 89.62% at 56.54% 50%, #045DC3 17.31%, #1A326D 100%), #251951;",
      }}
    >
      <div id="domain" className="container mx-auto px-4">
        {/* Header Section from your reference design */}
        <div className="flex mb-12 flex-col justify-center items-center text-center text-white">
          <h2
            className={
              "text-3xl md:text-[40px] text-white! font-semibold tracking-tight mb-4 " +
              montserratfont
            }
          >
            Choose from the most popular domains
          </h2>
          <h3 className="font-light text-base md:text-lg opacity-90 max-w-2xl">
            Start Your Website & Flourish Your Business Online with the Best Domain Registrar in Nepal
          </h3>
        </div>

        {/* Uniform 4-Column Card Grid (matches file image_bf082b.png) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 container mx-auto">
          {Object.entries(domainPricing).map(([key, domain]) => (
            <div
              key={key}
              className="bg-white flex flex-col justify-between rounded-2xl p-7 shadow-md  transition-all ease-in-out duration-300 w-full min-h-[360px]"
            >
              {/* Top Section: Domain Identity */}
              <div>
                <div className="h-12 flex items-center mb-3">
                  <Image
                    src={domain.image}
                    alt={`${key} domain`}
                    width={80}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <p className="text-base text-[#505050] leading-relaxed mt-4 mb-6">
                  Build your digital footprint with a reliable, professional global website identifier.
                </p>
              </div>

              {/* Bottom Section: Original Prices, Savings, and Check Action */}
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm line-through text-[#9B9B9B]">
                    Rs. {domain.original}
                  </p>
                  <p className={`text-[14px] bg-[#E6F2FF] text-[#1A50B2] px-1.5 py-0.5 rounded font-medium ${montserratfont}`}>
                    Save {calculateSavings(domain.original, domain.discounted)}%
                  </p>
                </div>

                <div className="flex items-baseline mt-2 mb-6">
                  <span className="font-bold text-lg text-black mr-0.5">&#x930;&#x941;.</span>
                  <span className={`text-[24px] font-bold text-black tracking-tight leading-none ${dmsansfont}`}>
                    {domain.discounted}
                  </span>
                  <span className="text-xs text-[#505050] ml-1">/1st yr</span>
                </div>

                <Button
                  href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                  aria-label={`Check availability for ${key} domain`}
                  variant="pricing"
                  className="w-full bg-[#1546A0] hover:bg-[#0F3782] text-white py-3 rounded-xl font-medium text-sm transition-colors text-center block"
                >
                  Check availability
                </Button>

                <p className="text-center text-[#888888] font-normal text-[14px] mt-3">
                  Renews at <span className="font-semibold">Rs. {domain.original}/yr</span>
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