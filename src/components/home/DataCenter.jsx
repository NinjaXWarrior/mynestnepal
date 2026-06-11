import Image from "next/image";
import React from "react";
import homeData from "@/data/home.json";

const DataCenter = () => {
  const { image, title, paragraphs } = homeData.data_center;

  return (
    <div className="relative mt-16 container overflow-hidden rounded-2xl">
      <Image 
      src="/revamp/home/gradient.webp"
      alt="gradient"
      layout="fill"
      objectFit="cover"
      className="object-left! rotate-180 h-full  w-full "
      />
      <div className="container grid md:grid-cols-2 gap-8 md:gap-0 py-8 relative">
        <div className="flex items-center justify-center">
          <Image
            loading="lazy"
            src={image}
            alt="datacenter"
            width={1050}
            height={450}
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className={`font-bold text-[22px] sm:text-4xl sm:leading-[52px] maax-w-[600px] text-white!`}>
            {title}
          </h2>
          <div className={` text-[#ffffff] font-[400] text-sm sm:text-base max-w-[600px] mt-3 sm:mt-4`}>
            {paragraphs.map((para, index) => (
              <React.Fragment key={index}>
                {para}
                {index < paragraphs.length - 1 && <><br /><br /></>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCenter;