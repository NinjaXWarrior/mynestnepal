"use client";

import React from "react";
import { montserratfont } from "../font/montserrat";
import Image from "next/image";
import { dmsansfont } from "../font/dmsans";
import { motion, AnimatePresence } from "framer-motion";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";
import gsap from "gsap";

const FirstSuggestion = () => {
  const [activeTab, setActiveTab] = React.useState("email");


  return (
    <div className="container mb-16 flex justify-start flex-col">
      <div className="w-full flex flex-col items-center justify-center">
        <h2
          className={
            "font-[700] text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center " +
            montserratfont
          }
        >
          What’s First Up For Your{" "}
          <span className="text-[#2E76F3]">Business</span>?
        </h2>
        <p
          className={
            "font-[400] text-base lg:text-xl text-center leading-[22px] text-[#242424] pt-5 " +
            dmsansfont
          }
        >
          Choose the perfect domain name for your business and stand out online!
        </p>
        <div className="mt-8 flex items-center justify-center gap-2 md:gap-6 w-full">
          <button
            onClick={() => {
              setActiveTab("email");
            }}
            className={`${dmsansfont} font-[600] text-xl md:text-[16px] bg-[#F2F7FF] text-[#2E76F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "email" && "!bg-[#2E76F3] text-white"
            }`}
          >
            Email & Cloud
          </button>
          <button
            onClick={() => {
              setActiveTab("server");
            }}
            className={`${dmsansfont} font-[600] text-xl md:text-[16px] bg-[#F2F7FF] text-[#2E76F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "server" && "!bg-[#2E76F3] text-white"
            }`}
          >
            Servers & Hosting
          </button>
          <button
            onClick={() => {
              setActiveTab("recommended");
            }}
            className={`${dmsansfont} font-[600] text-xl md:text-[16px] bg-[#F2F7FF] text-[#2E76F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "recommended" && "!bg-[#2E76F3] text-white"
            }`}
          >
            Recommended
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {activeTab === "email" && (
          <motion.div
            key={`email_${Math.random()}`}
            className="grid md:grid-cols-2 gap-8 mt-16"
            // initial={{ opacity: 0, x: 100 }}
            // animate={{ opacity: 1, x: 0 }}
            // transition={{ duration: 0.5 }}
          >
            {/* <div className="bg-[#F8F9FA] p-6 rounded-2xl flex items-center justify-evenly flex-col md:min-h-[650px]">
              <Image
                src="/images/home/fs1.png"
                alt="email"
                width={500}
                height={500}
              />
              <div className="w-full flex flex-col items-start justify-start gap-2 mt-5">
                <div className={`${dmsansfont} font-[700] text-[20px]`}>
                  Create, connect, and collaborate
                </div>
                <div
                  className={`${dmsansfont} text-[#394E63] text-[500] max-w-[400px]`}
                >
                  Productivity and collaboration tools for all the ways we work
                  with
                  <Image
                    src="/images/home/fs2.png"
                    alt="email"
                    width={150}
                    height={150}
                    className="inline-block ml-2"
                  />
                </div>

                <Link
                  href="/g-suite"
                  className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px] hover:scale-[1.03] transition-all duration-300 ease-in-out`}
                >
                  Buy Google Workspace
                </Link>
              </div>
            </div>
            <di className={`w-full grid gap-8`}>
              <div className={`bg-[#DDE4FB] p-6 rounded-2xl grid grid-cols-2`}>
                <div className="flex items-start flex-col justify-center">
                  <div className={`${montserratfont} font-[700] text-[20px]`}>
                    More apps in one place
                  </div>
                  <div
                    className={`${montserratfont} text-[#394E63] text-[500] max-w-[400px] mt-3`}
                  >
                    The Microsoft{" "}
                    <Image
                      src="/images/home/fs3.png"
                      alt="email"
                      width={20}
                      height={20}
                      className="inline-block"
                    />{" "}
                    365 app brings together your favorite Microsoft apps all in
                    one, intuitive platform.
                  </div>
                  <Link
                    href="/microsoft-office-365"
                    className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px] w-fit hover:scale-[1.03] transition-all duration-300 ease-in-out`}
                  >
                    Buy Microsoft Office 365
                  </Link>
                </div>
                <div className="ps-4">
                  <Image
                    src="/images/home/fs4.png"
                    alt="email"
                    width={500}
                    height={500}
                  />
                </div>
              </div>
              <div className={`bg-[#FEFFE0] p-6 rounded-2xl grid grid-cols-2`}>
                <div className="flex items-start flex-col justify-center">
                  <div className={`${montserratfont} font-[700] text-[20px]`}>
                    It’s easy to grow
                  </div>
                  <div
                    className={`${montserratfont} text-[#394E63] text-[500] max-w-[400px] mt-3`}
                  >
                    Convert more, build lasting relationships, and grow your
                    business resiliently, with the magic of contextual AI and
                    thoughtful UI.
                  </div>
                  <Link
                    href="/zoho-crm"
                    className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px] w-fit hover:scale-[1.03] transition-all duration-300 ease-in-out`}
                  >
                    Buy Zoho CRM
                  </Link>
                </div>
                <div className="ps-4">
                  <Image
                    src="/images/home/fs5.png"
                    alt="email"
                    width={500}
                    height={500}
                  />
                </div>
              </div>
            </di> */}
            <div className="bg-[#4388FB] rounded-2xl ">
              <div className="text-white flex flex-col justify-center items-start gap-2 p-6 max-w-xl">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] leading-9 " +
                    poppinsfont
                  }
                >
                  Create, Connect and Collaborate
                </h1>
                <p className={"font-[500] text-base " + dmsansfont}>
                  Productivity and collaboration tools for all the ways we work
                  with Google Workspace. Google Workspace smoothly integrates
                  the business solutions your team needs in one place.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/g-suite"
                    className={
                      "bg-white text-[#4388FB] lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Google Workspace
                  </Link>
                </div>
              </div>
              <div className="flex items-end justify-end">
                <Image
                  src="/images/optimized/home/suggestion1.png"
                  width={550}
                  height={380}
                  alt="first suggestion"
                  className=""
                />
              </div>
            </div>
            <div className="bg-[#FFFFFF] border border-[#E3E3E3] rounded-2xl">
              <div className="flex flex-col justify-center items-start gap-2 p-6 max-w-[420px]">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] text-[#091329] leading-9 " +
                    poppinsfont
                  }
                >
                  More apps in one place
                </h1>
                <p className={"font-[500] text-base " + dmsansfont}>
                  The Microsoft 365 app brings together your favorite Microsoft
                  apps all in one, intuitive platform.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/microsoft-office-365"
                    className={
                      "bg-[#2C77F4] text-white lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Microsoft Office 365
                  </Link>
                </div>
              </div>
              <div className="flex items-end justify-end">
                <Image
                  src="/images/optimized/home/suggestion2.png"
                  width={641}
                  height={380}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
            <div className="md:col-span-2 bg-[#F5F5F5] grid lg:grid-cols-5 justify-between rounded-2xl">
              <div className="md:col-span-2 flex flex-col justify-center h-full gap-2 p-6 max-w-sm ">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] leading-9 " +
                    poppinsfont
                  }
                >
                  It’s easy to grow
                </h1>
                <p className={"font-[500] text-base " + dmsansfont}>
                  Convert more, build lasting relationships, and grow your
                  business resiliently.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/zoho"
                    className={
                      "bg-[#2C77F4] text-white lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Zoho Workplace
                  </Link>
                </div>
              </div>
              <div className="md:col-span-3 flex items-end justify-end p-6">
                <Image
                  src="/images/optimized/home/suggestion3.png"
                  width={786}
                  height={550}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
          </motion.div>
        )}
        {activeTab === "server" && (
          <motion.div
            key={`server_${Math.random()}`}
            className="grid md:grid-cols-2 gap-8 mt-16 w-full"
            // initial={{ opacity: 0, x: 100 }}
            // animate={{ opacity: 1, x: 0 }}
            // transition={{ duration: 0.5 }}
          >
            <div className="bg-[#DDE9FF] rounded-2xl">
              <div className="flex flex-col justify-center items-start gap-2 p-6 max-w-xl">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] text-[#091329] leading-9 " +
                    poppinsfont
                  }
                >
                  Reseller Hosting
                </h1>
                <p
                  className={
                    "font-[500] text-base text-[#091329CC] " + dmsansfont
                  }
                >
                  Secure and scalable hosting for seamless collaboration.
                  Scalable hosting for seamless collaboration.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/reseller-hosting/#plans"
                    className={
                      "bg-[#5081D2] text-white lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/optimized/home/hosting1.png"
                  width={641}
                  height={380}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
            <div className="bg-[#0D3883] rounded-2xl flex flex-col justify-between">
              <div className="flex flex-col justify-center items-start gap-2 p-6 max-w-xl">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] text-white leading-9 " +
                    poppinsfont
                  }
                >
                  Cloud Hosting
                </h1>
                <p className={"font-[500] text-base text-white " + dmsansfont}>
                  Secure and scalable hosting for seamless collaboration.
                  Scalable hosting for seamless collaboration.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/cloud-hosting/#plans"
                    className={
                      "bg-[#FFFFFF] text-[#0641A5] lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link>
                </div>
              </div>
              <div className="flex items-end justify-end">
                <Image
                  src="/images/optimized/home/hosting2.png"
                  width={670}
                  height={380}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
          </motion.div>
        )}
        {activeTab === "recommended" && (
          <motion.div
            key={`recommended_${Math.random()}`}
            className="grid md:grid-cols-2 gap-8 mt-16 w-full"
            // initial={{ opacity: 0, x: 100 }}
            // animate={{ opacity: 1, x: 0 }}
            // transition={{ duration: 0.5 }}
          >
            <div className="bg-[#FDF2CC] rounded-2xl">
              <div className="flex flex-col justify-center items-start gap-2 p-6 max-w-lg">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] text-[#091329] leading-9 " +
                    poppinsfont
                  }
                >
                  Zoho Mail
                </h1>
                <p
                  className={
                    "font-[500] text-base text-[#091329CC] " + dmsansfont
                  }
                >
                  Reliable and efficient email communication for businesses of
                  all sizes.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="/zoho-mail/#plans"
                    className={
                      "bg-[#327CF5] text-white lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/optimized/home/zoho.png"
                  width={685}
                  height={380}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
            <div className="bg-[#0A63D3] rounded-2xl flex flex-col justify-between">
              <div className="flex flex-col justify-center items-start gap-2 p-6 max-w-lg">
                <h1
                  className={
                    "font-[600] text-2xl lg:text-[30px] text-white leading-9 " +
                    poppinsfont
                  }
                >
                  Zoom
                </h1>
                <p className={"font-[500] text-base text-white " + dmsansfont}>
                  Seamless virtual meetings and collaboration for businesses of
                  all sizes.
                </p>
                <div className="flex mt-3 gap-6 ">
                  <Link
                    href="zoom/#plans"
                    className={
                      "bg-[#FFFFFF] text-[#0641A5] lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/images/optimized/home/zoom.png"
                  width={690}
                  height={380}
                  alt="first suggestion"
                  className="rounded-b-2xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FirstSuggestion;
