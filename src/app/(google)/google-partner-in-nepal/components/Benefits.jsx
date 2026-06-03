import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";
import "../index.css";

const Benefits = () => {
  const services = [
    {
      title: "Connected Team Workspace  ",
      description:
        "Create, edit, and organize files in one workspace for seamless collaboration across teams and departments.",
      image: "/revamp/google/icon.svg",
    },
    {
      title: "Smart PDF Management",
      description:
        "View, annotate, and manage PDFs securely while optimizing document workflows and team collaboration.",
      image: "/revamp/google/icon1.svg",
    },
    {
      title: "Intelligent File Search",
      description:
        "Locate important files instantly with smart search tools that improve accessibility and save valuable time.",
      image: "/revamp/google/icon2.svg",
    },
    {
      title: "Version Change Tracking",
      description:
        "Monitor document changes, compare versions, and restore previous content whenever updates need review.",
      image: "/revamp/google/icon3.svg",
    },
    {
      title: "Real-Time Collaboration",
      description:
        "Collaborate on documents simultaneously with live editing, comments, and suggestions that keep teams aligned.",
      image: "/revamp/google/icon4.svg",
    },
    {
      title: "Secure File Sharing ",
      description:
        "Share files securely with customizable permissions and access controls while protecting sensitive business data. ",
      image: "/revamp/google/icon5.svg",
    },
  ];

  return (
    <div className="relative container p-10">
      <div className="gradient-bg-gsuite p-10 rounded-2xl">
        <div className="flex flex-col justify-center items-center md:pb-12">
          <h2
            className={
              "text-start md:text-center font-semibold text-[22px] sm:text-3xl lg:text-[44px] sm:leading-[40px] lg:leading-[52px] text-[#FFFFFF] max-w-[600px] "
            }
          >
            How Businesses Use Google Workspace to Succeed Online{" "}
          </h2>
          <p className="text-[#3F3F3F] max-w-xl text-center">
            See how teams use Google Workspace to simplify work with connected
            tools and real-time collaboration.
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
                      "font-[400] text-xs sm:text-base leading-5 text-[#3F3F3F] max-w-70 wrap-break-word "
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
