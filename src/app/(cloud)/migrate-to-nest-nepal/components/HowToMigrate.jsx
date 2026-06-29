"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";

const STEP_DURATION = 15000;

const steps = [
  {
    stepLabel: "Step 01",
    title: "Contact Us",
    content:
      "Contact our team to discuss your website migration requirements. We’ll provide you with customized support and help you get started.",
    image: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782627387/bqwrvwbs2zgm2eue0gb0_qabpj7.webp",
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
    image: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782627387/dw5jjfejw7cw433mkyht_wcg8lq.webp",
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
    image: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782627387/p7ay5aujjldiuvqnfl8g_hgmnaj.webp",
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
    image: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782627387/bpwtwfymiopyn0fugpte_ecgayf.webp",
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
  const contentRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [displayStep, setDisplayStep] = useState(0);
  const [fading, setFading] = useState(false);

  // Autoplay timer — resets whenever currentStep changes (including manual clicks)
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION);
    return () => clearTimeout(timer);
  }, [currentStep]);

  // Fade out → swap content → fade in
  useEffect(() => {
    if (currentStep === displayStep) return;
    setFading(true);
    const t = setTimeout(() => {
      setDisplayStep(currentStep);
      setFading(false);
    }, 400);
    return () => clearTimeout(t);
  }, [currentStep, displayStep]);

  const handleStepClick = (index) => {
    setCurrentStep(index);
  };
  return (
    <div className="container ">
      <style>{`@keyframes fillProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
      <div className="py-5 mb-8">
        <div
          className={
            "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center pb-6 sm:pb-12 "
          }
        >
          <h2>How it works</h2>
        <p className="font-medium text-lg max-w-2xl mx-auto mt-4 text-[#4B5563]">Multiple teams come together with sales to close deals. With Zoho CRM for Everyone, you can build unique, </p>
        </div>
        <div className="flex items-center max-w-4xl mx-auto justify-center mb-12 px-2">
          {steps.map((s, idx) => (
            <Fragment key={idx}>
              <button
                onClick={() => handleStepClick(idx)}
                className={`px-5 py-2.5 rounded-full font-semibold text-sm md:text-base whitespace-nowrap transition-all duration-200 ${
                  idx <= currentStep
                    ? "bg-linear-to-r from-[#1A326D] to-[#045DC3] text-white shadow-lg shadow-[#1A326D]/40"
                    : "bg-white text-[#9CA3AF] border border-[#E2E8F0] hover:border-[#1A326D] hover:text-[#1A326D]"
                }`}
              >
                {s.stepLabel}
              </button>
              {idx < steps.length - 1 && (
                <div className="flex-1 relative h-0.5 min-w-6 mx- bg-[#E2E8F0]">
                  {idx < currentStep && (
                    <div className="absolute inset-0 bg-[#1A326D] h-[3px]" />
                  )}
                  {idx === currentStep && (
                    <div
                      key={currentStep}
                      className="absolute inset-0 bg-[#1A326D] origin-left"
                      style={{ animation: `fillProgress ${STEP_DURATION}ms linear forwards` }}
                    />
                  )}
                </div>
              )}
            </Fragment>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start justify-center w-full">
          <div className="flex flex-col items-center justify-center sm:p-6 min-h-115 lg:min-h-130">
            <div
              ref={contentRef}
              className={`flex flex-col gap-2 sm:gap-4 transition-all duration-400 ease-in-out ${fading ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"}`}
            >
              <p className="text-[#737582] text-base font-medium">
                {steps[displayStep].stepLabel}
              </p>
              <h3 className="text-[22px] sm:text-3xl leading-10 lg:text-[38px] text-black font-bold">
                {steps[displayStep].title}
              </h3>
              <p className="text-[#646464] font-normal text-sm sm:text-base max-w-md">
                {steps[displayStep].content}
              </p>

              <ul className="mt-4 space-y-8">
                {steps[displayStep].points?.map((point, idx) => (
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
              src={steps[displayStep].image}
              alt="Step Visual"
              width={550}
              height={400}
              className={`rounded-xl object-contain transition-all duration-400 ease-in-out ${fading ? "opacity-0 scale-[0.97]" : "opacity-100 scale-100"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
