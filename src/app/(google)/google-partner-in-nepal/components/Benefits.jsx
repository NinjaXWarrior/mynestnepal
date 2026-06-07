import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";
import "../index.css";

const Benefits = () => {
  const services = [
    {
      title: "Professional Business Email",
      description:
        "Get secure, custom domain email with advanced spam protection and seamless access on any device.",
      image: "/revamp/google/icon.svg",
    },
    {
      title: "Smart Video Meetings",
      description:
        "Host clear, secure video calls and online team meetings easily from any device using Google Meet.",
      image: "/revamp/google/icon1.svg",
    },
    {
      title: "Intelligent File Search",
      description:
        "Locate important business files instantly with smart search tools that boost team productivity.",
      image: "/revamp/google/icon2.svg",
    },
    {
      title: "Version Change Tracking",
      description:
        "Track document changes, compare history, and easily restore previous content when needed.",
      image: "/revamp/google/icon3.svg",
    },
    {
      title: "Real-Time Collaboration",
      description:
        "Collaborate on documents with live co-editing, comments, and real-time team feedback.",
      image: "/revamp/google/icon4.svg",
    },
    {
      title: "Secure File Sharing ",
      description:
        "Share files securely with customizable permissions, access limits, and password controls.",
      image: "/revamp/google/icon5.svg",
    },
  ];

  return (
    <div className="relative container p-10">
      <div className="gradient-bg-gsuite p-10 rounded-2xl">
        <div className="flex flex-col justify-center items-center md:pb-12">
          <h2
            className={
              "text-center md:text-center font-semibold text-[22px] sm:text-3xl mt-4 lg:text-[40px] sm:leading-[40px] lg:leading-[52px] text-[#FFFFFF]"
            }
          >
            How Google Services Simplify Your Business
          </h2>
          <p className="text-[#3F3F3F] max-w-xl text-center mt-2">
            See how teams use Google Services to simplify work with connected
            tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8">
          {services.map((data, index) => (
            <div
              key={index}
              className=" flex flex-col justify-center items-center py-8"
            >
              <div className="w-full flex flex-col md:items-center ">
                <div>
                  <div className="h-12 w-12 rounded-full flex justify-center items-center">
                    <Image
                      src={data.image}
                      height={28}
                      width={28}
                      alt="google image"
                      className="h-12 w-12"
                    />
                  </div>
                  <p
                    className={"font-medium text-lg leading-6 text-black py-4 "}
                  >
                    {data.title}
                  </p>
                  <p
                    className={
                      "font-[400] text-xs sm:text-sm leading-5 text-[#3F3F3F] max-w-70 wrap-break-word "
                    }
                  >
                    {data.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
