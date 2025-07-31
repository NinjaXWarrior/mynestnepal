import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
import React from "react";

const Partner = () => {
  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div>
          <h2
            className={
              "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:!leading-[130%] text-[#12141D] " +
              montserratfont
            }
          >
            What does it mean to be a Microsoft Partner in Nepal?
          </h2>
          <p
            className={
              "font-[300] text-sm sm:text-base lg:text-lg sm:!leading-[150%] text-[#000000] max-w-[630px] mt-4 " +
              dmsansfont
            }
          >
            A Microsoft Partner is a certified business that has been approved
            by Microsoft to provide clients with licensed products, cloud
            solutions, and professional services. The Microsoft Partner Program
            gives partners access to training, support, and tools to help them
            sell authentic Microsoft software to companies, developers, and
            organizations. 
            <br /> <br /> Nest Nepal assists local organizations with the
            purchase, implementation, and administration of these tools through
            official Microsoft licensing as a Microsoft Partner in Nepal.
            Whether you’re looking for a Microsoft reseller in Nepal or a
            trusted Microsoft CSP, partnering with an authorized provider
            ensures authenticity, compliance, and value.
          </p>
        </div>
        <div className="hidden xl:flex">
          <Image
            src={"/images/optimized/microsoft-partner/partner.png"}
            alt="Partner"
            width={700}
            height={438}
          />{" "}
        </div>
      </div>
    </div>
  );
};

export default Partner;
