import { interfont } from "@/components/font/inter";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const explore = () => {
  return (
    <div className="container mx-auto my-12">
      <div>
        <p className={"font-[700] text-4xl leading-9 text-center text-[#242424] pt-10 max-w-[822px] mx-auto "+ montserratfont}>
          Explore our most popular apps for creating anything you can imagine.
        </p>
        <p className={"font-[400] text-sm leading-6 text-center text-[#393939] pt-2 pb-8 "+ poppinsfont}>
          Unleash Your Creativity with Our Top-Rated Products
        </p>
      </div>
      <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 "+ interfont}>
        <div className="bg-[#B30B00] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image src="/images/cloud-hosting/adobeplan/acro.svg" height={56} width={56} alt="" />
            <p className=" font-[700] leading-5 text-white">
              Acrobat Pro
            </p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-white py-6">
            Create, edit, review, and sign PDFs.
          </p>
          <button className="font-inter font-[700] text-sm leading-5 text-white border-2 border-white hover:text-black hover:border-black px-8 py-2 rounded-full">
            Buy now
          </button>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2  bg-[#3B9FFF] rounded-2xl grid grid-cols-1 sm:grid-cols-2 ">
          <div>
            <div className="grid flex-col p-14">
              <div className="flex items-center gap-4">
                <Image src="/images/cloud-hosting/adobeplan/photos.svg" height={56} width={56} alt="" />
                <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
                  Photoshop
                </p>
              </div>
              <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
                Combine, retouch, and remix your pics.
              </p>
              <div>
                <button className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-2 rounded-full">
                  Buy now
                </button>
              </div>
            </div>
          </div>
          <div className="sm:flex hidden ">
            <Image src="/images/cloud-hosting/adobeplan/tiger.svg" height={381} width={496} alt="" />
          </div>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2 bg-[#9999FF] rounded-2xl grid grid-cols-1 sm:grid-cols-2">
          <div className="flex flex-col p-14">
            <div className="flex"><Image src="/images/cloud-hosting/adobeplan/premierpro.svg" height={56} width={56} alt="" />
            <p className="font-inter font-[700] flex items-center px-3 text-sm leading-5 text-[#2C2C2C]">
              Premiere Pro
            </p></div>
            <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
              Edit, trim, and craft your videos.
            </p>
            <div>
              <button className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-2 rounded-full">
                Buy now
              </button>
            </div>
          </div>
          <div className="sm:flex hidden ">
            <Image src="/images/cloud-hosting/adobeplan/boy.svg" height={381} width={496} alt="" />
          </div>
        </div>
        <div className="bg-[#FF9500] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image src="/images/cloud-hosting/adobeplan/illus.svg" height={56} width={56} alt="" />
            <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
            Adobe Express
            </p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
            Create logos, designs, graphics, and more.{" "}
          </p>
          <button className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-2 rounded-full">
            Buy now
          </button>
        </div>
        <div className="bg-[#001777] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image src="/images/cloud-hosting/adobeplan/adob.svg" height={56} width={56} alt="" />
            <p className="font-inter font-[700] text-sm leading-5 text-white">
              Acrobat Pro
            </p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-white py-6">
          YYour all-in one AI content
          creation app.
          </p>
          <button className="font-inter font-[700] text-sm leading-5 text-white border-2 border-white hover:text-red-400 hover:border-red-400 px-8 py-2 rounded-full">
            Buy now
          </button>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2 rounded-2xl grid grid-cols-1 sm:grid-cols-2 bg-[url('/images/cloud-hosting/adobeplan/bgdog.svg')] bg-cover">
          <div>
            <div className="flex flex-col p-14">
              <div className="flex items-center gap-4">
                <Image src="/images/cloud-hosting/adobeplan/firefly.svg" height={56} width={56} alt="" />
                <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
                  Adobe Firefly
                </p>
              </div>
              <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
                Create beautiful images in just a few words.{" "}
              </p>
              <div>
                <button className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-2 rounded-full">
                  Buy now
                </button>
              </div>
            </div>
          </div>
          <div className="sm:flex hidden">
            <Image src="/images/cloud-hosting/adobeplan/dog.svg" height={381} width={396} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default explore;
