import Image from "next/image";
import React from "react";



const DataCenter = ({
  sectionTitle = " Local Data Center for Better Performance",
  sectionParagraphs = [
    "Our cloud hosting platform is powered by data centres located in Nepal, allowing us to reduce latency and deliver faster response times for local visitors. When your applications and websites are hosted closer to your audience, users enjoy a smoother and more responsive experience.",
    "With enterprise-grade infrastructure, high-speed networking, and NVMe SSD storage, your cloud environment remains reliable even during periods of increased traffic. Local hosting also means easier support, improved performance, and infrastructure designed specifically for businesses operating in Nepal."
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