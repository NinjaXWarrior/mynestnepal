import Image from "next/image";
import React from "react";



const DataCenter = ({
  sectionTitle = "Local Data Center for Better Performance",
  sectionParagraphs = [
    "Your Node.js applications live on servers located right here in Nepal. That means faster response times for users in Nepal, lower latency, and better overall performance. When your server is closer to your audience, your applications feel faster and more responsive.",
    "Your data stays within Nepal, so you don't have to worry about cross-border compliance issues. NVMe SSD storage and 99.99% uptime keep your applications running smoothly. You get local support when you need it."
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