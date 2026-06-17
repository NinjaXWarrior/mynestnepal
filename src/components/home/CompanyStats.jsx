import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
// import Image from "../CloudflareImage";
import React from "react";
import { dmsansfont } from "../font/dmsans";
import Button from "../reusables/Button";

const CompanyStats = () => {
  return (
    <div
      className={cn(
        "bg-linear-to-r from-[#1818B3] to-[#1818B3] mt-12 relative overflow-hidden ",
        dmsansfont
      )}
    >
      <div className="container p-10 flex flex-col gap-2 items-center justify-center">
        <div className="text-lg sm:text-2xl text-white font-normal">
          Best Hosting in Nepal
        </div>
        <div className="text-[22px] sm:text-3xl font-bold text-white">
          15,000+ Clients
        </div>
        <div className="text-[22px] sm:text-3xl font-bold text-white">
          10,000+ Websites
        </div>
        <div className="text-sm sm:text-base font-normal text-white">
          We’re only missing yours!
        </div>
        <div className="bg-linear-to-r from-transparent via-[#fff] to-transparent min-h-[1px] w-full max-w-[200px] mt-2"></div>

        <Button
          href="tel:+977-9815-1111-99"
          className="bg-white text-[#1818B3] mt-2 z-[1] flex justify-center items-center gap-1 "
        >
          <MessageCircle size={18} />
          Talk to an expert
        </Button>
      </div>
      <div className="absolute bottom-0 right-0 invisible md:visible">
        <Image loading="lazy"
          src={"/images/optimized/other/brl.png"}
          width={150}
          height={150}
          alt=""
        />
      </div>
      <div className="absolute top-0 left-0 rotate-180 invisible md:visible">
        <Image loading="lazy"
          src={"/images/optimized/other/brl.png"}
          width={150}
          height={150}
          alt=""
        />
      </div>
      <div className="absolute top-0 left-[50%] right-0 translate-x-[35%] invisible md:visible">
        <Image loading="lazy"
          src={"/images/optimized/other/par.png"}
          width={200}
          height={200}
          alt=""
        />
      </div>
      <div className="absolute bottom-0 right-[50%] left-0 translate-x-[35%] invisible md:visible">
        <Image loading="lazy"
          src={"/images/optimized/other/par.png"}
          width={200}
          height={200}
          alt=""
        />
      </div>
    </div>
  );
};

export default CompanyStats;
