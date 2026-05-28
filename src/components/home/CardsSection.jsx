import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const HostingCards = () => {
  const plans = [
    {
      title: "Cloud Hosting",
      price: "150",
      url: "cloud-hosting#plans",
      bg: "/images/optimized/home/card1.png",
    },
    {
      title: "Wordpress Hosting",
      price: "120",
      url: "wordpress-hosting-in-nepal#plans",
      bg: "/images/optimized/home/card2.png",
    },
    {
      title: "VPS Hosting",
      price: "849",
      url: "vps-hosting#plans",
      bg: "/images/optimized/home/card3.png",
    },
    {
      title: "Reseller Hosting",
      price: "1260",
      url: "reseller-hosting#plans",
      bg: "/images/optimized/home/card4.png",
    },
  ];

  return (
    <section className="px-6! container">
    <div className="relative container py-6   rounded-2xl overflow-hidden">
        <div className="absolute  inset-0">
            <div className="h-full w-full relative">
                <Image src="/revamp/home/cards.webp" alt="card_bg" fill className="object-cover"/>
            </div>
        </div>
      <div className="grid grid-cols-1 md:divide-x divide-gray-500/20! divide-y lg:divide-y-0 md:grid-cols-2 lg:grid-cols-4  lg:gap-6 mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={cn(
              "relative text-white! p-6  flex flex-col justify-between bg-center bg-cover overflow-hidden",
              index === 1 ? "md:border-r-0 lg:border-r-1" : index === 2 ? "md:border-b-0" : ""
            )}
            style={{
              backgroundImage: `url(${plan.bg})`,
            }}
          >
            {/* content */}
            <div className="relative z-10">
              <h3 className="text-lg md:text-[18.9px] font-bold mb-1 whitespace-nowrap">
                {plan.title}
              </h3>

              <p className="text-base md:text-xl font-normal opacity-80 mb-3 md:mb-4">
                Starting at
              </p>

              <div className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">
                Rs {plan.price}
                <span className="text-sm md:text-lg font-normal">/mo</span>
              </div>

              <Link
                href={plan.url}
                className="text-sm md:text-base font-normal flex items-center hover:underline transition-all group cursor-pointer"
              >
                Find out more&nbsp;
                <ArrowRight
                  size={20}
                  strokeWidth={1.5}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default HostingCards;
