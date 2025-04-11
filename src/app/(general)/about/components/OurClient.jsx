import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
import React from "react";

const OurClient = () => {
  return (
    <div className="container my-12">
      <div>
        <p className={"font-[700] text-6xl leading-[65px] text-center text-[#393939] "+ montserratfont}>
          Our Client
        </p>
        <p className={"font-normal text-base leading-7 tracking-wide text-center text-[#393939] pb-16 pt-4 "+ dmsansfont}>
          Get to know the remarkable clients who inspire us and discover how
          their collaboration and trust drive our company forward.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 p-8 justify-center items-center">
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/nagarik.png" height={50} width={188} alt="Nagarik" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/ims.png" height={40} width={154} alt="IMS" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/dhi.png" height={40} width={127} alt="DHI" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/rajdhani.png" height={40} width={155} alt="Rajdhani" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/bhojmandu.png" height={40} width={150} alt="Bhojmandu" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/care.png" height={76} width={76} alt="Care" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/nimbus.png" height={58} width={142} alt="Nimbus" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/alliance.png" height={38} width={201} alt="Alliance" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/internsathi.png" height={46} width={169} alt="InternSathi" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/entrance.png" height={86} width={86} alt="Entrance" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/super.png" height={46} width={173} alt="Super" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/fantech.png" height={40} width={224} alt="Fantech" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/sdoctor.png" height={66} width={66} alt="SDoctor" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/code.png" height={82} width={103} alt="Code" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/sell.png" height={75} width={75} alt="Sell" />
          </div>
          <div className="flex justify-center items-center bg-[#FDFDFD] shadow h-[129px] w-full rounded-lg overflow-hidden">
            <Image src="/images/about/theme.png" height={48} width={155} alt="Theme" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurClient;
