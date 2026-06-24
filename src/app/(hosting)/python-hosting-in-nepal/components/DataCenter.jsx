import Image from "next/image";
import React from "react";



const DataCenter = ({
  sectionTitle = " Local Data Center for Better Performance",
  sectionParagraphs = [
    "Our local Nepal data centers eliminate latency and boost speeds for your Python applications. By hosting closer to your users, your apps respond faster, improving user experience and API performance.",
    "Keep your data secure within national borders for full compliance. Powered by NVMe SSD storage, our infrastructure provides 99.99% uptime and seamless local experiences."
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