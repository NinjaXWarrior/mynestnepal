"use client";
import GsapFaq from "@/components/reusables/GsapFaq";
import Image from "next/image";
import { useRef, useState } from "react";

const Functionality = ({ bgColor = "#FFF8DD" }) => {
  const features = [
    {
      question: "Team Collaboration Tools",
      answer:
        "Use Zoho Mail Streams for seamless email-based team communication and collaboration.",
    },
    {
      question: "Advanced Spam Protection",
      answer:
        "Keep your business emails safe in Nepal with advanced spam and phishing protection.",
    },
    {
      question: "Custom Domain Email",
      answer:
        "Create professional business email addresses with your domain to enhance credibility.",
    },
    {
      question: "Offline Access & Mobile Support",
      answer:
        "Stay connected with Zoho Mail mobile apps and offline email access anytime, anywhere.",
    },
    {
      question: "Calendar, Tasks & Notes",
      answer:
        "Manage emails, events, tasks, and notes from a unified platform for smoother business workflow.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);
  return (
    <div className="container flex flex-col lg:flex-row gap-12.5 2xl:gap-30 justify-between items-start mb-16 md:mb-20">
      <div className=" lg:flex-1 space-y-4">
        <p
          className="  text-[#3174f0] px-3 py-1 text-[14px]  w-fit rounded-full"
          style={{ background: `${bgColor}` }}
        >
          Zoho Mail Services
        </p>
        <div className="space-y-4 2xl:w-[80%]">
          <h2 className="heading2">Secure Your Business Email</h2>
          <p className=" paragraph">
            Boost productivity with Zoho Mail - secure, ad-free email with
            collaboration tools, custom domains, and cloud access.
          </p>
        </div>

        <div className=" mt-10">
          <GsapFaq
            py={"py-0"}
            pr={"pr-0"}
            data={features}
            contentRefs={contentRefs}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>
      </div>

      <Image
        className="object-contain h-auto w-full md:w-[60%] lg:w-120 xl:w-150.5 z-0"
        src={"/images/optimized/zohomail/mail.png"}
        alt="numbers"
        height={656}
        width={602}
      />
    </div>
  );
};

export default Functionality;
