import React from "react";
import { Rocket, ThumbsUp, Users, CalendarDays } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { dmsansfont } from "@/components/font/dmsans";
import Button from "@/components/reusables/Button";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";

const jobsData = [
  {
    category: "Step 1 ",
    title: "Live Chat ",
    desc: "Instantly connect via real‑time live chat for quick hosting support and inquiries.",
  },
  {
    category: "Step 2 ",
    title: "Suggest Feedback ",
    desc: "Share your feedback to help us improve our web hosting and customer services",
  },
  {
    category: "Step 3 ",
    title: "Email Us ",
    desc: "Send us an email for detailed support, billing, or service questions. ",
  },
  {
    category: "Step 4 ",
    title: "Contact Us ",
    desc: "Fill out the contact form to get a prompt response from our support team.",
  },
  {
    category: "Step 5 ",
    title: "Call Support ",
    desc: "Speak directly to our 24/7 hosting support team for immediate help and solutions",
  },
  {
    // category: "Step 6",
    title: "Schedule a Callback ",
    desc: "Request a scheduled callback from our hosting experts at your convenience ",
  },
];

const statsData = [
  { number: "2020", label: "Year founded" },
  { number: "15k+", label: "Websites Hosted" },
  { number: "10k+", label: "Customers Served" },
];

const CoreValues = () => {
  return (
    <section className="container py-8 sm:py-12 lg:py-20">
      <div className="text-center">
        <h2 className={"font-extrabold sm:leading-[64px] text-[22px] sm:text-2xl md:text-4xl lg:text-[50px] text-black "}>
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-10 sm:mt-12 gap-8 sm:gap-10 ">
          {coreValuesData?.map(({ icon: Icon, title, description }, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="bg-[#0073FF] rounded-full p-4 sm:p-5 mb-4">
                <Icon className="text-white w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl text-[#12141D] "
                }
              >
                {title}
              </h3>
              <p
                className={
                  "font-normal text-sm sm:text-base md:text-lg text-[#12141D] mt-4 max-w-[400px] mx-auto "
                }
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center flex-col sm:flex-row gap-4 mt-10 sm:mt-12 mb-10 sm:mb-16">
        <Button
          href="#application"
          className="bg-gradient-to-r from-[#0073FF] to-[#4396FB] text-white"
        >
          View Open Positions
        </Button>
        <Button href="/about" className="border-[2px] border-[#2989FD] text-[#0777FF]">
          About Nest Nepal
        </Button>
      </div>

      <div className="max-w-7xl mx-auto bg-white shadow-[0px_4px_21px_0px_#00000024] rounded-2xl py-4 md:py-8 lg:py-16 px-6 text-center">
        <div className="relative max-w-[785px] mx-auto">
          <h3
            className={
              "font-medium text-[32px] text-center text-left sm:text-center sm:text-[44px] sm:text-2xl md:text-4xl leading-[120%] lg:text-[50px] text-[#020205] max-w-4xl mx-auto "
            }
          >
            Why go with Nest Nepal
          </h2>
          <p className="text-[18px] mt-5">
            24/7 hosting support at Nest Nepal - live chat, email, call, or feedback for reliable web hosting in Nepal
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 md:py-12">
          {statsData?.map(({ number, label }, index) => (
            <div key={index}>
              <p
                className={
                  "font-bold text-[22px] sm:text-2xl md:text-4xl lg:text-[50px] text-black "
                }
              >
                {number}
              </p>
              <p
                className={
                  "font-medium text-base sm:text-xl md:text-2xl text-black mt-2 "
                }
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
