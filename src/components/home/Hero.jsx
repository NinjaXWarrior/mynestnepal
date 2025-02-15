"use client";

import Image from "next/image";
import Script from "next/script";
import React, { use, useEffect, useRef } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
// import Ticker from "../reusables/Ticker";
import Link from "next/link";
import TrustedBy from "./TrustedBy";
// import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { montserratfont } from "../font/montserrat";
import { dmsansfont } from "../font/dmsans";

const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

const Ticker = dynamic(() => import("../reusables/Ticker"), {
  ssr: false,
});

const Hero = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("web-hosting");

  useEffect(() => {
    return setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain
    );
  }, [domain]);

  // const reference = useRef(null);

  return (
    <div>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section
        // ref={reference}
        class="text-[#424B57] bg-gradient-to-r from-[#1818B3] to-[#1818B3] relative"
      >
        <div className="px-8 lg:px-16 pt-14 lg:py-0 relative">
          <div className="absolute bottom-0 left-[50%] -translate-x-[50%]">
            <Image
              src={"/images/hero/hero_lines.svg"}
              width={700}
              height={700}
            />
          </div>
          <div className="text-white absolute bottom-10 left-[50%] -translate-x-[50%] md:flex items-center justify-center divide-x-2 hidden">
            <div className="flex flex-col items-center justify-center pe-4">
              <div className={`${dmsansfont} text-[26px] font-[700]`}>
                10,000 +
              </div>
              <div className={`${poppinsfont} text-[14px]`}>
                Websites Hosted
              </div>
            </div>
            <div className="flex flex-col items-center justify-center ps-4">
              <div className={`${dmsansfont} text-[26px] font-[700]`}>
                15,000+
              </div>
              <div className={`${poppinsfont} text-[14px]`}>
                Happy Customers
              </div>
            </div>
          </div>
          <div className="md:container grid grid-cols-1 xl:grid-cols-7 w-full">
            <div className="flex flex-col items-start justify-center lg:pt-16 pb-16 md:px-6 xl:col-span-3">
              <div className="relative w-fit ">
                <h2
                  className={
                    "whitespace-nowrap font-[500] leading-[21px] text-[14px] text-white w-fit  " +
                    poppinsfont
                  }
                >
                  Buy Web Hosting
                </h2>
              </div>

              <h1
                className={
                  "w-full mt-3 mb-3 font-[700] lg:text-[45px] md:text-[50px] sm:text-[45px] text-[32px] md:text-left lg:text-left relative leading-[48px] non-italic text-white max-w-[500px] md:max-w-[600px] xl:max-w-[500px] " +
                  montserratfont
                }
              >
                Faster, Secure & Powerful Web Hosting Services
              </h1>
              <div
                className={`flex flex-col text-white ${poppinsfont} font-[400] text-[14.5px] gap-4 mt-3`}
              >
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/global/check.png"}
                    width={15}
                    height={15}
                  />
                  Free Domain and SSL
                </div>
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/global/check.png"}
                    width={15}
                    height={15}
                  />
                  Install WordPress in 1-click
                </div>
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/global/check.png"}
                    width={15}
                    height={15}
                  />
                  24/7 Customer support
                </div>
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/global/check.png"}
                    width={15}
                    height={15}
                  />
                  Seamless Performance
                </div>
              </div>
              <div
                className={`text-white ${poppinsfont} font-[500] text-[22px] mt-3`}
              >
                Rs.{" "}
                <span className={`${dmsansfont} font-[900] text-[44px]`}>
                  150
                </span>{" "}
                per month
              </div>
              <div className="flex items-center justify-start gap-5 mt-3">
                <Link
                  href={"#plans"}
                  className={`bg-white text-black px-8 py-3 ${poppinsfont} font-[500] text-[14.5px] border border-transparent hover:scale-[1.03] transition-all ease-in-out duration-300`}
                >
                  Get Started
                </Link>
                <Link
                  href={"/web-hosting"}
                  className={`bg-transparent text-white px-8 py-3 ${poppinsfont} font-[500] text-[14.5px] border border-white hover:scale-[1.03] transition-all ease-in-out duration-300`}
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="hidden xl:flex w-full items-end justify-center xl:col-span-4">
              <Image
                src="/images/hero/hero.png"
                width={1500}
                height={1500}
                className="z-[1] object-contain"
                alt="guy showing best hosting"
                priority
              />
            </div>
          </div>
        </div>

        {/* <div className="relative mt-[60px] flex items-center justify-center w-full z-[2]">
          <div className="absolute h-[2px] w-full bg-[#E3E3E3] z-[1]"></div>
          <div className="z-[2] bg-white text-black rounded-xl px-[24px] md:px-[56px] py-[40px] shadow border-[rgba(0,168,112,0.1)] border flex flex-col items-center w-full md:w-[75%] xl:w-[60%] max-w-[1000px]">
            <div className="flex w-full">
              <form method="post" action={actionQuery} className="flex w-full">
                <div className="flex relative w-full">
                  <span className="absolute -top-[5px] md:-top-[10px] left-6 bg-white px-2 text-[10px] md:text-[14px] text-[#1C3796]">
                    Search for your next Brand
                  </span>
                  <input
                    onChange={(e) => setDomain(e.target.value)}
                    type="text"
                    placeholder="eg. yourbusinessname"
                    className="border border-[#E3E3E3] w-full me-6 px-5 outline-none rounded-xl focus-within:border-2 transition-all duration-200 ease-in-out"
                    required
                    aria-label="Search for your next Brand"
                  />
                </div>

                <button className="bg-primaryBlue text-white rounded-[16px] w-[168px] h-[52px] transition-all duration-200 ease-in-out hover:bg-secondaryBlue">
                  Search
                </button>
              </form>
            </div>
            <div class="mt-5 flex flex-row flex-wrap text-[#5F5F5F] w-full items-center justify-center">
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .com
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.1,799
                    <Script
                      strategy="lazyOnload"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.com&type=register&regperiod=1&format=1"
                      defer
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .net
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.2,099
                    <Script
                      strategy="lazyOnload"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.net&type=register&regperiod=1&format=1"
                      defer
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4">
                <p class="font-bold leading-loose">
                  .org
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.1,799
                    <Script
                      strategy="lazyOnload"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.org&type=register&regperiod=1&format=1"
                      defer
                    ></Script>
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-center basis-1/3 md:basis-1/4 mt-4 md:mt-0">
                <p class="font-bold leading-loose">
                  .xyz
                  <span class="ml-2 text-[14] align-bottom text-sm font-light">
                    Rs.300
                    <Script
                      strategy="lazyOnload"
                      type="text/javascript"
                      src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.xyz&type=register&regperiod=1&format=1"
                      defer
                    ></Script>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div> */}
      </section>
      <TrustedBy />
    </div>
  );
};

export default Hero;
