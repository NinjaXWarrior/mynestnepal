import Image from "next/image";
import React from "react";
import homeData from "@/data/home.json";

const DataCenter = () => {
  const { image, title, paragraphs } = homeData.data_center;

  return (
    <div className="relative mt-16 container overflow-hidden rounded-2xl bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)]">

      <div className="container grid md:grid-cols-2 gap-8 md:gap-0 py-8 relative">
        <div className="flex items-center justify-center">
          <Image
            loading="lazy"
            src={image}
            alt="Nest Nepal data center infrastructure with high-performance servers"
            title="Nest Nepal Data Center — enterprise-grade infrastructure"
            aria-label="Nest Nepal data center infrastructure"
            width={1050}
            height={450}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className={`font-bold text-[22px] sm:text-4xl sm:leading-[52px] maax-w-[600px] text-white!`}>
            {title}
          </h2>
          <div className={` text-[#ffffff] font-normal text-sm sm:text-base max-w-[600px] mt-3 sm:mt-4`}>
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