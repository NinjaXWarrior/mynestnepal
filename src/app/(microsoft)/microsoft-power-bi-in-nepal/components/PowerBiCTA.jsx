import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import { Arrow } from "@radix-ui/react-dropdown-menu";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function PowerBiCTA() {
  return (
    <section className="bg-[linear-gradient(0deg,rgba(255,175,15,0)_-0.75%,rgba(255,118,5,0.24)_92.53%)]">
      <div className="container flex flex-col items-center justify-center py-12">
        <div className="pb-4">
          <Image
            src={"/revamp/microsoft-powerbi/PowerBi.webp"}
            alt="Transform Data"
            width={100}
            height={100}
          />
        </div>
        <h2
          className={
            "font-bold! text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center"
          }
        >
          Begin Your Data Analytics Journey With Nest Nepal
        </h2>
        <p
          className={
            "font-normal text-[14px] md:text-xl leading-[140%] text-[#202020] max-w-6xl mx-auto py-4 text-center"
          }
        >
          Unlock smarter business decisions with Power BI in Nepal. From
          interactive dashboards to real-time analytics, get enterprise-grade
          data insights with local licensing & support. Transform how your team
          works with data with Power BI today!
        </p>
        <div className="flex flex-row gap-6">
          <Button
            href="#plans"
            className="bg-linear-to-r from-[#FFAA00] to-[#F56F00] text-white"
          >
            Start Now
          </Button>
          <Button
            href="#plans"
            aria-label="Click to request pricing information for Power BI"
            className=""
            variant="outline"
          >
            Request Pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
