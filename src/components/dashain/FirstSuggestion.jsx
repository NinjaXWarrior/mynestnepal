"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { dmsansfont } from "../font/dmsans";
import { montserratfont } from "../font/montserrat";
import { poppinsfont } from "../font/poppins";
import Button from "../reusables/Button";

const FirstSuggestion = () => {
  const [activeTab, setActiveTab] = React.useState("email");
  const buttonsRef = useRef(null);
  const sliderRef = useRef(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Get the active button element
    const activeButton = buttonsRef.current?.querySelector(
      `button[data-active="${activeTab}"]`
    );

    if (!activeButton || !sliderRef.current) return;

    // Get button position and dimensions
    const { left, width } = activeButton.getBoundingClientRect();
    const containerLeft = buttonsRef.current.getBoundingClientRect().left;
    const position = left - containerLeft;

    // Set initial position immediately on first render
    if (!initializedRef.current) {
      gsap.set(sliderRef.current, {
        x: position,
        width: width,
      });
      initializedRef.current = true;
      return;
    }

    gsap.to(sliderRef.current, {
      x: position,
      width: width,
      duration: 0.3,
      ease: "power2.out",
    });
  }, [activeTab]);

  return (
    <div className="relative">
      <div className="absolute -top-28 hidden lg:block">
        <Image
          src="/images/optimized/dashain/rangoli.png"
          width={406}
          height={371}
          alt="rangoli"
        />
      </div>
      <div className="absolute left-1 -top-20 md:hidden block">
        <Image
          src="/images/optimized/dashain/bigkite.png"
          width={120}
          height={160}
          alt="kite"
        />
      </div>
      <div className="absolute right-1 -top-14 md:hidden block">
        <Image
          src="/images/optimized/dashain/smallkite.png"
          width={70}
          height={160}
          alt="kite"
        />
      </div>
      <div className="container mb-16 flex justify-start flex-col relative">
        <div className="w-full flex flex-col items-center justify-center">
          <h2
            className={
              "font-[700] text-[22px] sm:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center " +
              montserratfont
            }
          >
            Empower Your
            <span className="text-[#2E76F3]"> Business</span> with Smarter Tools
          </h2>
          <h3
            className={
              "font-[400] text-sm sm:text-base lg:text-xl text-center leading-[22px] text-[#242424] pt-2 sm:pt-5 " +
              dmsansfont
            }
          >
            Helping thousands of Nepali businesses work smarter every day!
          </h3>

          <div
            role="tablist"
            aria-label="Service tabs"
            ref={buttonsRef}
            className="mt-4 sm:mt-8 flex items-center justify-center gap-2 md:gap-6 w-full relative"
          >
            <div
              ref={sliderRef}
              className="absolute bottom-0 left-0 h-full bg-[#2E76F3] rounded-3xl z-0"
            />
            <button
              id="tab-email"
              role="tab"
              ria-selected={activeTab === "email" ? "true" : "false"}
              aria-controls="tabpanel-email"
              data-active="email"
              onClick={() => setActiveTab("email")}
              className={`${dmsansfont} font-[600] text-sm sm:text-[16px] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max relative z-10 transition-colors duration-150 ${
                activeTab === "email"
                  ? "text-white"
                  : "text-[#2E76F3] bg-[#F2F7FF]"
              }`}
            >
              Email & Cloud
            </button>
            <button
              role="tab"
              id="tab-server"
              aria-selected={activeTab === "server"}
              aria-controls="tabpanel-server"
              data-active="server"
              onClick={() => setActiveTab("server")}
              className={`${dmsansfont} font-[600] text-sm sm:text-[16px] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max relative z-10 transition-colors duration-150 ${
                activeTab === "server"
                  ? "text-white"
                  : "text-[#2E76F3] bg-[#F2F7FF]"
              }`}
            >
              Servers & Hosting
            </button>
            <button
              role="tab"
              id="tab-recommended"
              aria-selected={activeTab === "recommended"}
              aria-controls="tabpanel-recommended"
              data-active="recommended"
              onClick={() => setActiveTab("recommended")}
              className={`${dmsansfont} font-[600] text-sm sm:text-[16px] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max relative z-10 transition-colors duration-150 ${
                activeTab === "recommended"
                  ? "text-white"
                  : "text-[#2E76F3] bg-[#F2F7FF]"
              }`}
            >
              Recommended
            </button>
          </div>
        </div>
        <AnimatePresence mode="wait">
          {activeTab === "email" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
                type: "tween",
              }}
              key={`email_${Math.random()}`}
              className="grid md:grid-cols-2 gap-8 mt-8 sm:mt-16"
              // initial={{ opacity: 0, x: 100 }}
              // animate={{ opacity: 1, x: 0 }}
              // transition={{ duration: 0.5 }}
            >
              <div className="bg-[#4388FB] rounded-2xl flex flex-col justify-between">
                <div className="text-white flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8 max-w-2xl">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl md:text-2xl lg:text-[30px] md:leading-9 " +
                      poppinsfont
                    }
                  >
                    Create, Connect and Collaborate
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base leading-6 " + dmsansfont
                    }
                  >
                    Productivity and collaboration tools for all the ways we
                    work with Google Workspace. Google Workspace smoothly
                    integrates the business solutions your team needs in one
                    place.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/g-suite"
                    className={
                      "bg-white text-[#4388FB] lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-lg hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Google Workspace
                  </Link> */}
                    <Button
                      href="/g-suite"
                      className="bg-white text-[#4388FB]"
                      aria-label="Navigate to google workspace section"
                    >
                      Buy Google Workspace
                    </Button>
                  </div>
                </div>
                <div className="flex items-end justify-end">
                  <Image
                    src="/images/optimized/home/suggestion1.png"
                    width={610}
                    height={380}
                    alt="Google Workspace"
                    className=""
                  />
                </div>
              </div>
              <div className="bg-[#FFFFFF] border border-[#E3E3E3] rounded-2xl flex-col justify-between">
                <div className="flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl  lg:text-[30px] text-[#091329] leading-9 " +
                      poppinsfont
                    }
                  >
                    More apps in one place
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base leading-6  max-w-[350px] " +
                      dmsansfont
                    }
                  >
                    The Microsoft 365 app brings together your favorite
                    Microsoft apps all in one, intuitive platform.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/microsoft-office-365"
                    className={
                      "bg-[#2C77F4] text-white lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Microsoft Office 365
                  </Link> */}
                    <Button
                      href="/microsoft-office-365"
                      className="bg-[#2C77F4] text-white"
                      aria-label="Navigate to Microsoft Office 365 section"
                    >
                      Buy Microsoft Office 365
                    </Button>
                  </div>
                </div>
                <div className="flex items-end justify-end">
                  <Image
                    src="/images/optimized/home/suggestion2.png"
                    width={661}
                    height={380}
                    alt="microsoft 365"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
              <div className="md:col-span-2 bg-[#F5F5F5] grid lg:grid-cols-5 justify-center rounded-2xl">
                <div className="md:col-span-2 flex flex-col justify-center h-full gap-1 sm:gap-2 p-6 md:p-8 max-w-md ">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl lg:text-[30px] leading-9 " +
                      poppinsfont
                    }
                  >
                    It’s easy to grow
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base leading-6 " + dmsansfont
                    }
                  >
                    Convert more, build lasting relationships, and grow your
                    business resiliently.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/zoho"
                    className={
                      "bg-[#2C77F4] text-white lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Buy Zoho Workplace
                  </Link> */}
                    <Button
                      href="/zoho"
                      className="bg-[#2C77F4] text-white"
                      aria-label="check zoho workplace"
                    >
                      Buy Zoho Workplace
                    </Button>
                  </div>
                </div>
                <div className="md:col-span-3 flex items-center justify-center p-6">
                  <Image
                    src="/images/optimized/home/suggestion3.png"
                    width={770}
                    height={550}
                    alt="zoho workplace"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
            </motion.div>
          )}
          {activeTab === "server" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
                type: "tween",
              }}
              key={`server_${Math.random()}`}
              className="grid md:grid-cols-2 gap-8 mt-8 sm:mt-16 w-full"
              // initial={{ opacity: 0, x: 100 }}
              // animate={{ opacity: 1, x: 0 }}
              // transition={{ duration: 0.5 }}
            >
              <div className="bg-[#DDE9FF] rounded-2xl">
                <div className="flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8  max-w-xl">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl lg:text-[30px] text-[#091329] leading-9 " +
                      poppinsfont
                    }
                  >
                    Reseller Hosting
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 " +
                      dmsansfont
                    }
                  >
                    Start your own business with the best reseller hosting and
                    white-labeled cloud solutions in Nepal.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/reseller-hosting/#plans"
                    className={
                      "bg-[#5081D2] text-white lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link> */}
                    <Button
                      href="/reseller-hosting/#plans"
                      className="bg-[#5081D2] text-white"
                      aria-label="Navigate to reseller hosting plan section"
                    >
                      Check Plans
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/optimized/home/hosting1.png"
                    width={641}
                    height={380}
                    alt="reseller hosting"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
              <div className="bg-[#0D3883] rounded-2xl flex flex-col justify-between">
                <div className="flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8  max-w-xl">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl lg:text-[30px] text-white leading-9 " +
                      poppinsfont
                    }
                  >
                    Cloud Hosting
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base text-white leading-6 " +
                      dmsansfont
                    }
                  >
                    Experience high-speed, secure cloud hosting in Nepal, built
                    for performance, uptime, and growth.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/cloud-hosting/#plans"
                    className={
                      "bg-[#FFFFFF] text-[#0641A5] lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link> */}
                    <Button
                      href="/cloud-hosting/#plans"
                      className="bg-[#FFFFFF] text-[#0641A5]"
                      aria-label="Navigate to cloud hosting plan section"
                    >
                      Check Plans
                    </Button>
                  </div>
                </div>
                <div className="flex items-end justify-end">
                  <Image
                    src="/images/optimized/home/newhosting2.png"
                    width={690}
                    height={380}
                    alt="cloud hosting"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
            </motion.div>
          )}
          {activeTab === "recommended" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
                type: "tween",
              }}
              key={`recommended_${Math.random()}`}
              className="grid md:grid-cols-2 gap-8 mt-8 sm:mt-16 w-full"
              // initial={{ opacity: 0, x: 100 }}
              // animate={{ opacity: 1, x: 0 }}
              // transition={{ duration: 0.5 }}
            >
              <div className="bg-[#FDF2CC] rounded-2xl">
                <div className="flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8 max-w-lg">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl lg:text-[30px] text-[#091329] leading-9 " +
                      poppinsfont
                    }
                  >
                    Zoho Mail
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 " +
                      dmsansfont
                    }
                  >
                    Reliable and efficient email communication for businesses of
                    all sizes.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="/zoho-mail/#plans"
                    className={
                      "bg-[#327CF5] text-white lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link> */}
                    <Button
                      href="/zoho-mail/#plans"
                      className="bg-[#327CF5] text-white"
                      aria-label="Navigate to Zoho mail plans section"
                    >
                      Check Plans
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/optimized/home/zoho.png"
                    width={690}
                    height={380}
                    alt="zoho mail"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
              <div className="bg-[#0A63D3] rounded-2xl flex flex-col justify-between">
                <div className="flex flex-col justify-center items-start gap-1 sm:gap-2 p-6 md:p-8 max-w-lg">
                  <h2
                    className={
                      "font-[600] text-lg sm:text-xl lg:text-[30px] text-white leading-9 " +
                      poppinsfont
                    }
                  >
                    Zoom
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm sm:text-base text-white leading-6 " +
                      dmsansfont
                    }
                  >
                    Seamless virtual meetings and collaboration for businesses
                    of all sizes.
                  </p>
                  <div className="flex mt-3 gap-6 ">
                    {/* <Link
                    href="zoom/#plans"
                    className={
                      "bg-[#FFFFFF] text-[#0641A5] lg:text-nowrap font-[600] text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </Link> */}
                    <Button
                      href="zoom/#plans"
                      className="bg-[#FFFFFF] text-[#0641A5]"
                      aria-label="Navigate to zoom plan section"
                    >
                      Check Plans
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/optimized/home/zoom.png"
                    width={690}
                    height={380}
                    alt="zoom"
                    className="rounded-b-2xl"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FirstSuggestion;
