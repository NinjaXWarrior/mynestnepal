import Image from "next/image";
import React from "react";



const DataCenter = ({
  sectionTitle = "Local Data Center for Better Performance",
  sectionParagraphs = [
    "Hosting e-commerce servers directly with Nest Nepal in Nepal ensures near-instant checkout speeds for buyers. Because data does not travel outside the country, payment processing times drop to just a few milliseconds.",
    "Direct connection to domestic internet exchanges ensures all platform traffic stays securely within Nepal. This infrastructure guarantees superior website uptime, consistent system stability, and lightning-fast search catalog loading as your online business scales."
  ],

}) => {

  return (
    <div className="relative mt-16 container overflow-hidden rounded-2xl bg-[#F8F9FA]">

      <div className="container grid lg:grid-cols-2 gap-8 md:gap-0 py-8 relative">
        <div className="flex items-center justify-center">
          <Image
            loading="lazy"
            src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781835673/Frame_2147233041_rvolho.webp"}
            alt="datacenter"
            width={1050}
            height={450}
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className={`font-bold text-[22px] sm:text-4xl sm:leading-[52px] maax-w-[600px] `}>
            {sectionTitle}
          </h2>
          <div className={`  font-normal text-sm sm:text-base max-w-[600px] mt-3 sm:mt-4`}>
            {sectionParagraphs.map((para, index) => (
              <React.Fragment key={index}>
                {para}
                {index < sectionParagraphs.length - 1 && <><br /><br /></>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCenter;