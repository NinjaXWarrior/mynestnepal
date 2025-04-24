"use client";

import React from "react";
import { montserratfont } from "../font/montserrat";
import Image from "next/image";
import { dmsansfont } from "../font/dmsans";
import { motion, AnimatePresence } from "framer-motion";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";

const FirstSuggestion = () => {
  const [activeTab, setActiveTab] = React.useState("email");

  return (
    <div className="container mb-16 flex items-center justify-start flex-col">
      <div className="w-full flex flex-col items-center justify-center">
        <h2 className={"font-[600] text-4xl text-center " + montserratfont}>
          What’s first up for your business?
        </h2>
        <div className="mt-8 flex items-center justify-center gap-2 md:gap-6 w-full">
          <button
            onClick={() => {
              setActiveTab("email");
            }}
            className={`${montserratfont} font-[500] text-[14.5px] md:text-[16px] bg-[#F3F3F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "email" && "!bg-[#000000] text-white"
            }`}
          >
            Email & Cloud
          </button>
          <button
            onClick={() => {
              setActiveTab("server");
            }}
            className={`${montserratfont} font-[500] text-[14.5px] md:text-[16px] bg-[#F3F3F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "server" && "!bg-[#000000] text-white"
            }`}
          >
            Servers & Hosting
          </button>
          <button
            onClick={() => {
              setActiveTab("recommended");
            }}
            className={`${montserratfont} font-[500] text-[14.5px] md:text-[16px] bg-[#F3F3F3] rounded-3xl px-4 md:px-8 py-2.5 whitespace-nowrap max-w-[150px] truncate md:max-w-max ${
              activeTab === "recommended" && "!bg-[#000000] text-white"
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
            <div className="bg-[#F8F9FA] p-6 rounded-2xl flex items-center justify-evenly flex-col md:min-h-[650px]">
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
            </di>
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
            <div className="bg-[#E4FFED] p-6 rounded-2xl flex items-center justify-evenly flex-col md:min-h-[650px]">
              <Image
                src="/images/home/fs6.png"
                alt="email"
                width={500}
                height={500}
              />
              <div className="w-full flex flex-col items-start justify-start gap-2 mt-5">
                <div className={`${dmsansfont} font-[700] text-[20px]`}>
                  Reseller Hosting
                </div>
                <div
                  className={`${dmsansfont} text-[#394E63] text-[500] max-w-[400px]`}
                >
                  Effortlessly manage websites with white labelled branding.
                </div>

                <Link
                  href="/reseller-hosting"
                  className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px]`}
                >
                  Buy Reseller Hosting
                </Link>
              </div>
            </div>
            <div className="bg-[#FAF9FF] p-6 rounded-2xl flex items-center justify-evenly flex-col">
              <Image
                src="/images/home/fs7.png"
                alt="email"
                width={500}
                height={500}
              />
              <div className="w-full flex flex-col items-start justify-start gap-2 mt-5">
                <div
                  className={`${poppinsfont} font-[500] text-[12px] bg-[#BBFFAA] px-2 py-1`}
                >
                  Recommended
                </div>
                <div className={`${dmsansfont} font-[700] text-[20px]`}>
                  Cloud Hosting
                </div>
                <div
                  className={`${dmsansfont} text-[#394E63] text-[500] max-w-[400px]`}
                >
                  Secure and scalable hosting for seamless collaboration.
                </div>

                <Link
                  href="/cloud-hosting"
                  className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px]`}
                >
                  Buy Cloud Hosting
                </Link>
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
            <div className="bg-[#F5DFC6] p-6 rounded-2xl flex items-center justify-evenly flex-col md:min-h-[650px]">
              <Image
                src="/images/home/fs9.png"
                alt="email"
                width={1000}
                height={1000}
              />
              <div className="w-full flex flex-col items-start justify-start gap-2 mt-5">
                <div className={`${dmsansfont} font-[700] text-[20px]`}>
                  Zoom
                </div>
                <div
                  className={`${dmsansfont} text-[#394E63] text-[500] max-w-[400px]`}
                >
                  Seamless virtual meetings and collaboration for businesses of
                  all sizes.
                </div>

                <Link
                  href="/zoom"
                  className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px]`}
                >
                  Buy Zoom
                </Link>
              </div>
            </div>
            <div className="bg-[#EFF5FF] p-6 rounded-2xl flex items-center justify-evenly flex-col">
              <Image
                src="/images/home/fs8.png"
                alt="email"
                width={550}
                height={550}
              />
              <div className="w-full flex flex-col items-start justify-start gap-2 mt-5">
                <div className={`${dmsansfont} font-[700] text-[20px]`}>
                  Zoho Mail
                </div>
                <div
                  className={`${dmsansfont} text-[#394E63] text-[500] max-w-[400px]`}
                >
                  Reliable and efficient email communication for businesses of
                  all sizes.
                </div>

                <Link
                  href="/zoho-mail"
                  className={`${montserratfont} font-[500] bg-black text-white px-6 py-2.5 rounded-lg mt-4 text-[14px]`}
                >
                  Buy Zoho Mail
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FirstSuggestion;
