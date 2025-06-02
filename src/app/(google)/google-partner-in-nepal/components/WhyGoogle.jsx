"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";

const WhyGoogle = () => {
  return (
    <div className="container text-center pt-12">
      <h2
        className={
          "text-[22px] sm:text-3xl lg:text-4xl leading-[50px] text-[#242424] font-[700] " +
          montserratfont
        }
      >
        Why Google Cloud?
      </h2>
      <p
        className={
          "max-w-3xl mx-auto text-[#000000] py-4 sm:py-6 leading-6 sm:leading-7 text-sm sm:text-base " +
          dmsansfont
        }
      >
        At Nest Nepal, we help companies harness the full potential of Google
        Cloud Services, from cloud storage and billing to networking and DevOps.
        Let us guide your cloud journey with the expertise of a Certified Google
        Partner in Nepal and accelerate your path to growth in this AI-driven
        future.
      </p>
      <button
        onClick={() => {
          window?.$chatwoot.toggle();
        }}
        className={
          "bg-[#2C77F4] px-8 py-3 font-[500] text-[14.5px] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out " +
          dmsansfont
        }
      >
        Get in contact
      </button>
    </div>
  );
};

export default WhyGoogle;
