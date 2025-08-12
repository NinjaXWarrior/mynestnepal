import { interfont } from "@/components/font/inter";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ExploreOptions = () => {
  return (
    <div className="container mx-auto my-12">
      <div>
        <h2
          className={
            "font-[700] text-[22px] sm:text-4xl sm:leading-[44px] text-center text-[#242424] pt-10 max-w-[822px] mx-auto " +
            montserratfont
          }
        >
          Explore our most popular apps for creating anything you can imagine.
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base sm:leading-6 text-center text-[#393939] pt-3 pb-8 " +
            poppinsfont
          }
        >
          Unleash Your Creativity with Our Top-Rated Products
        </h3>
      </div>
      <div
        className={
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 " +
          interfont
        }
      >
        <div className="bg-[#B30B00] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image
              src="/images/optimized/adobe/acro.svg"
              height={56}
              width={56}
              alt="Acrobat Pro"
            />
            <p className=" font-[700] leading-5 text-white">Acrobat Pro</p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-white py-6">
            Create, edit, review, and sign PDFs.
          </p>
          <div className="mt-2">
            <Link
              href={
                "https://myaccount.nestwebhost.com/store/adobe/adobe-acrobat-pro-for-teams?billingcycle=annually"
              }
              className="font-inter font-[700] text-sm leading-5 text-white border-2 border-white hover:text-black hover:border-black px-8 py-3 rounded-md"
              aria-label="Buy Adobe Acrobat Pro for Teams annually"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy Now
            </Link>
          </div>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2  bg-[#3B9FFF] rounded-2xl grid grid-cols-1 sm:grid-cols-2 ">
          <div>
            <div className="grid flex-col p-14">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/optimized/adobe/photos.svg"
                  height={56}
                  width={56}
                  alt="Photoshop Pro"
                />
                <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
                  Photoshop Pro
                </p>
              </div>
              <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
                Combine, retouch, and remix your pics.
              </p>
              <div className="mt-2">
                <Link
                  href={
                    "https://myaccount.nestwebhost.com/store/adobe/adobe-photoshop-pro-for-teams?billingcycle=annually"
                  }
                  className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-3 rounded-md"
                  aria-label="Buy Adobe Acrobat Pro for Teams annually"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buy Now
                </Link>
              </div>
            </div>
          </div>
          <div className="sm:flex hidden ">
            <Image
              src="/images/optimized/adobe/psimg.png"
              height={381}
              width={496}
              alt="Photoshop image"
            />
          </div>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2 bg-[#9999FF] rounded-2xl grid grid-cols-1 sm:grid-cols-2">
          <div className="flex flex-col p-14">
            <div className="flex">
              <Image
                src="/images/optimized/adobe/premierpro.svg"
                height={56}
                width={56}
                alt="Premiere Pro"
              />
              <p className="font-inter font-[700] flex items-center px-3 text-sm leading-5 text-[#2C2C2C]">
                Premiere Pro
              </p>
            </div>
            <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
              Edit, trim, and craft your videos.
            </p>
            <div className="mt-2">
              <Link
                href={
                  "https://myaccount.nestwebhost.com/store/adobe/adobe-premiere-pro-pro-for-teams?billingcycle=annually"
                }
                className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-3 rounded-md"
                aria-label="Buy Adobe Acrobat Pro for Teams annually"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Now
              </Link>
            </div>
          </div>
          <div className="sm:flex hidden ">
            <Image
              src="/images/optimized/adobe/ppimg.png"
              height={381}
              width={496}
              alt="Premiere Pro image"
            />
          </div>
        </div>
        <div className="bg-[#FF9500] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image
              src="/images/optimized/adobe/illus.svg"
              height={56}
              width={56}
              alt="Adobe Illustrator Pro"
            />
            <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
              Adobe Illustrator Pro
            </p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
            Create logos, designs, graphics, and more.{" "}
          </p>
          <div className="mt-2">
            <Link
              href={
                "https://myaccount.nestwebhost.com/store/adobe/adobe-illustrator-pro-for-teams?billingcycle=annually"
              }
              className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-3 rounded-md"
              aria-label="Buy Adobe Acrobat Pro for Teams annually"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy Now
            </Link>
          </div>
        </div>
        <div className="bg-[#A31A42] rounded-2xl p-14 col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center gap-4">
            <Image
              src="/images/optimized/adobe/idicon.png"
              height={56}
              width={56}
              alt="Adobe Indesign Pro"
            />
            <p className="font-inter font-[700] text-sm leading-5 text-white">
              Adobe Indesign Pro
            </p>
          </div>
          <p className="font-inter font-[700] text-2xl leading-9 text-white py-6">
            Design, layout, publish, bring ideas to life!
          </p>
          <div className="mt-2">
            <Link
              href={
                "https://myaccount.nestwebhost.com/store/adobe/adobe-indesign-pro-for-teams?billingcycle=annually"
              }
              className="font-inter font-[700] text-sm leading-5 text-white border-2 border-white hover:text-black hover:border-black px-8 py-3 rounded-md"
              aria-label="Buy Adobe Acrobat Pro for Teams annually"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy now
            </Link>
          </div>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-2 rounded-2xl grid grid-cols-1 sm:grid-cols-2 bg-[url('/images/cloud-hosting/adobeplan/bgdog.svg')] bg-cover">
          <div>
            <div className="flex flex-col p-14">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/optimized/adobe/ccicon.png"
                  height={56}
                  width={56}
                  alt="Creative Cloud"
                />
                <p className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C]">
                  Creative Cloud
                </p>
              </div>
              <p className="font-inter font-[700] text-2xl leading-9 text-[#2C2C2C] py-6">
                Your Creative Toolkit, All in One Place!
              </p>
              <div className="mt-2">
                <Link
                  href={
                    "https://myaccount.nestwebhost.com/store/adobe/creative-cloud-all-apps-for-teams?billingcycle=annually"
                  }
                  className="font-inter font-[700] text-sm leading-5 text-[#2C2C2C] border-2 border-[#2C2C2C] hover:text-white hover:border-white px-8 py-3 rounded-md"
                  aria-label="Buy Adobe Acrobat Pro for Teams annually"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buy now
                </Link>
              </div>
            </div>
          </div>
          <div className="sm:flex hidden">
            <Image
              src="/images/optimized/adobe/dogimg.png"
              height={381}
              width={396}
              alt="dog image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreOptions;
