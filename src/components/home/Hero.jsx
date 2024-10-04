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
import Head from "next/head";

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

  const reference = useRef(null);

  return (
    <>
      <Head>
        <link
          rel="preload"
          href="/sourceserifpro/normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section
        ref={reference}
        class="text-[#424B57] bg-gradient-to-r from-[#FFFFFF] to-[#FFFFFF] relative"
      >
        <div className="px-8 lg:px-16 pt-14 lg:py-0">
          <div className="md:container grid grid-cols-1 xl:grid-cols-2 w-full">
            <div className="flex flex-col items-start justify-center lg:pt-16 lg:pb-28 md:px-6">
              <div className="relative w-fit ">
                <h2
                  className={
                    "whitespace-nowrap bg-gradient-to-r from-[#1818B3]/20 to-[#FFFFFF] font-[500]  leading-[21px] text-[14px] text-[#1818B3] px-6 py-2 w-fit  " +
                    poppinsfont
                  }
                >
                  HOSTING IN NEPAL
                </h2>
              </div>

              <h1
                className={
                  "w-full mt-3 mb-3 font-[600] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[32px] md:text-left lg:text-left relative leading-[48px] non-italic text-[#242424] " +
                  sourceserifprofont
                }
              >
                Scale the Summit of{" "}
                <div className="text-primaryBlue w-fit py-1 my-2 italic whitespace-nowrap">
                  Hosting Excellence
                </div>
                <div className="flex flex-wrap">
                  <span className="flex whitespace-nowrap items-center">
                    with (
                    <Image
                      src="/images/hero/HeroAvatar.webp"
                      alt="Hosting Excellence"
                      width={104}
                      height={40}
                    />{" "}
                    )
                  </span>
                  Nest Nepal.
                </div>
              </h1>
              <p
                className={
                  "mt-2 w-full lg:w-4/5 leading-6 text-[#393939] " + poppinsfont
                }
              >
                Enjoy faster page load times, bulletproof security and 24/7
                friendly support. Join over 50,000+ customers who rely on us for
                a robust online foundation.
              </p>
              <div className="my-[32px] flex items-center justify-center">
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className={`text-[#242424] text-[24px] font-bold`}>
                    10,000 +
                  </div>
                  <div
                    className={
                      "text-[#242424] text-[14px] font-[400] " + poppinsfont
                    }
                  >
                    Websites Hosted
                  </div>
                </div>
                <div className=" bg-[#9E9E9E] w-[2px] h-[71px] mx-6 "></div>
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className={`text-[#242424] text-[24px] font-bold`}>
                    Rs. 90/mo
                  </div>
                  <div
                    className={
                      "text-[#242424] text-[14px] font-[400] " + poppinsfont
                    }
                  >
                    Starting Only at
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <Link
                  href="web-hosting"
                  className={
                    "bg-primaryBlue whitespace-nowrap text-[14px] md:text-base rounded-[2px] py-[10px] md:py-[12px] px-[12px] md:px-[24px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out font-[500] text-white flex items-center justify-center " +
                    poppinsfont
                  }
                  aria-label="Buy Web Hosting"
                >
                  Buy Now
                </Link>

                <div>
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className={
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:border-[#3B3B3B] border border-transparent transition-all duration-300 ease-in-out active:scale-95 " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start  lg:pt-16">
              <div className="xl:flex items-start justify-center hidden relative group">
                <Image
                  src="/images/hero/heroImageMain11.webp"
                  width={655}
                  height={306}
                  className="z-[1] object-contain"
                  alt="guy showing best hosting"
                  placeholder="blur"
                  blurDataURL="/images/hero/heroImageMain11.webp"
                  loading="lazy"
                />
                <Link
                  href="cloud-hosting"
                  className={
                    " absolute  ease-in-out opacity-0 group-hover:opacity-100 flex top-7 left-7 hover:bg-white/20 transition-all duration-500 text-white px-4 py-1 rounded-3xl border z-[2] gap-2 " +
                    poppinsfont
                  }
                >
                  Buy Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-circle-arrow-right"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12h8" />
                    <path d="m12 16 4-4-4-4" />
                  </svg>
                </Link>
                <div
                  className={
                    "absolute flex flex-col gap-3 bottom-7 left-7 z-[2] " +
                    poppinsfont
                  }
                >
                  <h2 className="text-white font-semibold text-[22px] leading-[132%] ">
                    Get Premium Cloud Hosting <br /> for Just{" "}
                    <span className="text-[#00D790]"> Rs. 150/Month</span>
                  </h2>
                  <div className={" flex gap-[10px] text-xs " + poppinsfont}>
                    <div className="bg-[#404040] transition-all duration-500 text-white rounded-3xl px-6 py-2">
                      Limitless Scalability
                    </div>
                    <div className="bg-[#404040] transition-all duration-500 text-white rounded-3xl px-6 py-2">
                      Ironclad Security
                    </div>
                  </div>
                </div>
              </div>
              <div className="xl:flex items-start justify-center hidden relative">
                <Image
                  src="/images/hero/heroimage2.webp"
                  width={700}
                  height={300}
                  className="z-[1]"
                  alt="guy showing best hosting"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <TrustedBy />

        <div className="relative mt-[60px] flex items-center justify-center w-full z-[2]">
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
        </div>
      </section>
      {reference && <Ticker reference={reference} />}
    </>
  );
};

export default Hero;
