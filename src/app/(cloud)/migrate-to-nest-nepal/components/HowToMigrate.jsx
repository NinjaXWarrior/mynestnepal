"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    stepLabel: "Step 01",
    title: "Contact Us",
    content:
      "Contact our team to discuss your website migration requirements. We’ll provide you with customized support and help you get started.",
    image: "/images/optimized/migration/image1.png",
    points: [
      {
        title: "Live Chat, Email, and More",
        description: "Access our expert engineers via live chat, email, or phone support whenever you need help. ",
        icon: "/images/optimized/migration/step1.png",
      },
      {
        title: "Multi-Language Fluency",
        description: "Receive technical assistance in the language you feel most comfortable using for clarity. ",
        icon: "/images/optimized/migration/step2.png",
      },
      {
        title: "No Long Waits Here",
        description: "Get the critical help you need right away with an average response time under 2 minutes. ",
        icon: "/images/optimized/migration/step3.png",
      },
    ],
  },
  {
    stepLabel: "Step 02",
    title: "Migration Planning",
    content:
      "Our experts will work with you to develop a customized migration plan tailored to your website's requirements, ensuring a seamless transition.",
    image: "/images/optimized/migration/image2.png",
    points: [
      {
        title: "Infrastructure Assessment",
        description: "We analyze your existing environment to identify your needs and potential migration issues. ",
        icon: "/images/optimized/migration/step4.png",
      },
      {
        title: "Custom Migration Strategy",
        description: "All migrations are customized to the needs of your website so you will have a smooth process. ",
        icon: "/images/optimized/migration/step5.png",
      },
      {
        title: "Pre-Migration Testing & Coordination",
        description: "Our team carefully reviews and coordinates every setup phase to minimize downtime risks ",
        icon: "/images/optimized/migration/step6.png",
      },
    ],
  },
  {
    stepLabel: "Step 03",
    title: "Migration Process",
    content:
      "Our team will handle the migration of your website files, databases and settings to our platform, making sure everything is configured properly.",
    image: "/images/optimized/migration/image3.png",
    points: [
      {
        title: "Full Data Transfer",
        description: "We safely move all your website files, relational databases, and emails without any loss. ",
        icon: "/images/optimized/migration/step7.png",
      },
      {
        title: "Clean Server Setup",
        description: "Our team handles 100% of the backend configuration and core optimization on our platform.",
        icon: "/images/optimized/migration/step8.png",
      },
      {
        title: "Smooth Platform Launch",
        description:
          "We verify your site is fully live, functional, and ready for traffic with zero downtime. ",
        icon: "/images/optimized/migration/step9.png",
      },
    ],
  },
  {
    stepLabel: "Step 04",
    title: "Post Migration Support",
    content:
      "Once migration is complete, our support team will be available to assist with any questions or issues you may have",
    image: "/images/optimized/migration/image4.png",
    points: [
      {
        title: "Dedicated Support Access",
        description: "Reach out directly via active live chat or corporate ticketing systems at any hour of day.",
        icon: "/images/optimized/migration/step10.png",
      },
      {
        title: "Performance Checkups",
        description: "We monitor your website speeds and server resource loads long after the launch is complete",
        icon: "/images/optimized/migration/step11.png",
      },
      {
        title: "Troubleshooting & Tweaks",
        description:
          "Get immediate expert assistance configuring custom domains, emails, or advanced CMS tweaks",
        icon: "/images/optimized/migration/step12.png",
      },
    ],
  },
];

export default function HowToMigrate() {
  const loadingRef = useRef(null);
  const contentRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);
  const timelineRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });
    timelineRef.current = tl;

    const widthPercentage = ((currentStep + 1) / steps.length) * 100;
    gsap.set(loadingRef.current, { width: `${widthPercentage}%` });
    return () => tl.kill();
  }, []);

  const handleStepClick = (index) => {
    setCurrentStep(index);
    const widthPercentage = ((index + 1) / steps.length) * 100;

    gsap.to(loadingRef.current, {
      width: `${widthPercentage}%`,
      duration: 0.3,
      ease: "power2.out",
    });
  };
  return (
    <div className="container ">
      <div className="py-5 mb-8">
        <div
          className={
            "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center pb-6 sm:pb-12 "
          }
        >
          <h2>How it works</h2>
        </div>
        <div className="relative w-full max-w-[1200px] mx-auto mb-12">
          <div
            className={
              "flex justify-between text-sm md:text-base text-[#2B80EB] leading-6 pb-6 font-bold " 
            }
          >
            {steps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleStepClick(idx)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                {s.stepLabel}
              </button>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 h-1 w-full bg-[#D4D4D4]">
            <div
              ref={loadingRef}
              className="h-full bg-[#49A1FB]"
              style={{ width: "0%" }}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center justify-center w-full">
          <div className="flex flex-col items-center justify-center sm:p-6">
            <div
              ref={contentRef}
              className="transition-opacity duration-300 flex flex-col gap-2 sm:gap-4 transform-none"
            >
              <p
                className={"text-[#737582] text-base font-medium "}
              >
                {steps[currentStep].stepLabel}
              </p>
              <h3
                className={
                  "text-[22px] sm:text-3xl leading-10 lg:text-[38px] text-black font-bold " 
                }
              >
                {steps[currentStep].title}
              </h3>
              <p
                className={
                  "text-[#646464] font-normal text-sm sm:text-base max-w-md "
                }
              >
                {steps[currentStep].content}
              </p>

              <ul className="mt-4 space-y-8">
                {steps[currentStep].points?.map((point, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="min-h-10 min-w-10 bg-[#E9F1FF] rounded-xl flex items-center justify-center p-2">
                      <Image
                        src={point.icon}
                        alt={point.title}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <li key={idx} className="">
                        <p
                          className={
                            "font-semibold text-[#242424] "
                          }
                        >
                          {point.title}
                        </p>
                        <p
                          className={
                            "text-[#646464] text-sm max-w-[340px] mt-1 " 
                          }
                        >
                          {point.description}
                        </p>
                      </li>
                    </div>
                  </div>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <Image
              src={steps[currentStep].image}
              alt="Step Visual"
              width={550}
              height={400}
              className="rounded-xl object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
