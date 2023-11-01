import DomainProfile from "@/components/reusables/domains/DomainProfile";
import React from "react";

function Pricing() {
  return (
    <section class="px-0 lg:px-16 py-20" id="pricing">
      <div class="container mx-auto">
        <div class="grid grid-cols-2 xl:grid-cols-4 gap-7">
          <DomainProfile
            save="400"
            old="1899"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/671cec5a-7be2-4283-9039-973e51a82d00/public"
            altText=".com domain"
            price="1500"
            renewPrice="1500"
          />
          <DomainProfile
            old="1899"
            save="400"
            price="1499"
            renewPrice="1499"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/21421138-1b8d-40ec-c203-ae1a509c3300/public"
            altText=".net domain"
          />

          <DomainProfile
            old="2000"
            save="350"
            price="1650"
            renewPrice="1650"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9a1cd11d-764a-4c0d-a0c9-18b82d819f00/public"
            altText=".org domain"
          />
          <DomainProfile
            old="400"
            save="151"
            price="249"
            renewPrice="1999"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/59e223d2-c0dd-4588-fdda-ab115aacf900/public"
            altText=".xyz domain"
          />
          <DomainProfile
            old="999"
            save="200"
            price="799"
            renewPrice="2250"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6dc180b2-1951-4df7-ae02-d590bd6b0600/public"
            altText=".biz domain"
          />
          <DomainProfile
            old="999"
            save="200"
            price="799"
            renewPrice="2930"
            imageURL="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/18cbcd96-7d9c-4181-3957-c1e902258600/public"
            altText=".info domain"
          />
          <DomainProfile
            old="1499"
            save="500"
            price="999"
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
