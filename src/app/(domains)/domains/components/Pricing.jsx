import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import DomainProfile from "@/components/reusables/domains/DomainProfile";
import React from "react";

function Pricing() {
  return (
    <section class="px-0 lg:px-16 pt-10 pb-20" id="pricing">
      <div class="container mx-auto">
        <div className="flex flex-col items-center justify-center w-full mb-14">
          <h2
            class={
              "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Domain Names – Register, <span className="text-primaryBlue">Renew & Transfer !</span>
          </h2>

          <div
            className={
              "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full " +
              poppinsfont
            }
          >
            Choose the perfect domain name for your business and stand out
            online!
          </div>
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-4 gap-7">
          <DomainProfile
            old="1899"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/671cec5a-7be2-4283-9039-973e51a82d00/public"
            altText=".com domain"
            price="1799"
            renewPrice="1799"
          />
          <DomainProfile
            old="1899"
            price="2099"
            renewPrice="2099"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/21421138-1b8d-40ec-c203-ae1a509c3300/public"
            altText=".net domain"
          />

          <DomainProfile
            old="2000"
            price="1799"
            renewPrice="1799"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9a1cd11d-764a-4c0d-a0c9-18b82d819f00/public"
            altText=".org domain"
          />
          <DomainProfile
            old="400"
            price="300"
            renewPrice="1999"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/59e223d2-c0dd-4588-fdda-ab115aacf900/public"
            altText=".xyz domain"
          />
          <DomainProfile
            old="999"
            price="799"
            renewPrice="2250"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6dc180b2-1951-4df7-ae02-d590bd6b0600/public"
            altText=".biz domain"
          />
          <DomainProfile
            old="999"
            price="799"
            renewPrice="3500"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/18cbcd96-7d9c-4181-3957-c1e902258600/public"
            altText=".info domain"
          />
          <DomainProfile
            old="1499"
            price="1275"
            renewPrice="2499"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/62372ae1-3b3a-48c8-95ef-e96488227400/public"
            altText=".me domain"
          />
          <DomainProfile
            price="1199"
            renewPrice="1199"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/05351110-149a-493e-657d-dcaf9e549700/public"
            altText=".in domain"
          />
        </div>
      </div>
    </section>
  );
}

export default Pricing;
