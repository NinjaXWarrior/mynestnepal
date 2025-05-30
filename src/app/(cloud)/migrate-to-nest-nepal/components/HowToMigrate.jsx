"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    stepLabel: "Step 01",
    title: "Contact Us",
    content:
      "Reach out to our team to discuss your website migration needs. We'll provide personalized guidance and assistance to help you get started.",
    image: "/images/optimized/migration/image1.png",
    points: [
      {
        title: "Live Chat, Email, and More",
        description: "Our team of expert is always just a message away.",
        icon: "/images/optimized/migration/step1.png",
      },
      {
        title: "Multi-Language Fluency",
        description: "We make sure our support is smooth and effortless.",
        icon: "/images/optimized/migration/step2.png",
      },
      {
        title: "No Long Waits Here",
        description: "We boast an average response time of under 2 minutes.",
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
        description: "Your current setup is reviewed in-depth at first.",
        icon: "/images/optimized/migration/step4.png",
      },
      {
        title: "Custom Migration Strategy",
        description: "We plan every detail—so nothing is missed.",
        icon: "/images/optimized/migration/step5.png",
      },
      {
        title: "Pre-Migration Testing & Coordination",
        description: "We test and fine-tune before moving for zero-disruption.",
        icon: "/images/optimized/migration/step6.png",
      },
    ],
  },
  {
    stepLabel: "Step 03",
    title: "Migration Process",
    content:
      "Our team will take care of transferring your website's files, databases, and settings to our platform, ensuring everything is set up correctly.",
    image: "/images/optimized/migration/image3.png",
    points: [
      {
        title: "Full Data Transfer",
        description: "We securely move your files, databases & settings.",
        icon: "/images/optimized/migration/step7.png",
      },
      {
        title: "Clean Setup",
        description: "100% configuration and optimization on the servers.",
        icon: "/images/optimized/migration/step8.png",
      },
      {
        title: "Smooth Launch",
        description:
          "We verify the site is live, functional and ready for traffic with no downtime.",
        icon: "/images/optimized/migration/step9.png",
      },
    ],
  },
  {
    stepLabel: "Step 04",
    title: "Post Migration Support",
    content:
      "Once the migration is complete, our support team will be on hand to assist with any questions or issues you may encounter. ",
    image: "/images/optimized/migration/image4.png",
    points: [
      {
        title: "Dedicated Support Access",
        description: "Reach us via live chat or email anytime..",
        icon: "/images/optimized/migration/step10.png",
      },
      {
        title: "Performance Checkups",
        description: "We monitor your site post-migration as well.",
        icon: "/images/optimized/migration/step11.png",
      },
      {
        title: "Troubleshooting & Tweaks",
        description:
          "Need help with domains, emails, or CMS setup? We’re on it—fast!",
        icon: "/images/optimized/migration/step12.png",
      },
    ],
  },
];

export default function HowToMigrate() {
  const loadingRef = useRef(null); // Ref to the animated progress bar
  const contentRef = useRef(null); // Ref to the content panel for entrance/exit animations
  const [currentStep, setCurrentStep] = useState(0); // Currently active step index
  const timelineRef = useRef(null); // GSAP timeline stored for external control

  // useEffect(() => {
  //   // Create an infinite repeating timeline, start paused until fully built
  //   const tl = gsap.timeline({ repeat: -1, paused: true });
  //   timelineRef.current = tl;

  //   // For each step, add a label then the animations
  //   steps.forEach((_, index) => {
  //     tl.addLabel(`step${index}`);

  //     // set the data - no animation, just change content
  //     tl.call(() => setCurrentStep(index));

  //     // progress bar fill (keep this animation)
  //     tl.to(loadingRef.current, {
  //       width: `${((index + 2) / steps.length) * 100}%`,
  //       duration: 5,
  //       ease: "none",
  //     });

  //     // Add a small delay before next step
  //     tl.call(() => {}, null, "+=0.2");
  //   });

  //   // loop fallback: reset to step 0
  //   // tl.addLabel("loopEnd");
  //   // tl.call(() => setCurrentStep(0));
  //   // tl.to(loadingRef.current, { width: "0%", duration: 0.5 });

  //   // now start playback
  //   // tl.play();

  //   return () => tl.kill();
  // }, []);
  useEffect(() => {
    const tl = gsap.timeline({ paused: true });
    timelineRef.current = tl;

    const widthPercentage = ((currentStep + 1) / steps.length) * 100;
    gsap.set(loadingRef.current, { width: `${widthPercentage}%` });
    return () => tl.kill();
  }, []);
  //   const tl = timelineRef.current;
  //   if (!tl) return;

  //   // immediately show the correct content without animation
  //   setCurrentStep(index);

  //   // tween the timeline (and bar) to the clicked label, then resume
  //   tl.pause();
  //   tl.tweenTo(`step${index}`, {
  //     duration: 0.2,
  //     onComplete: () => {
  //       // tl.play();
  //     },
  //   });
  // };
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
    <div className="container my-12 bg-[#FBFBFB]">
      <div className="py-12">
        <div
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center pb-6 sm:pb-12 " +
            montserratfont
          }
        >
          <h2>How it works</h2>
        </div>
        <div className="relative w-full max-w-[1200px] mx-auto mb-12">
          <div
            className={
              "flex justify-between text-sm md:text-base text-[#2B80EB] leading-6 pb-6 font-[700] " +
              poppinsfont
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
                className={"text-[#737582] text-base font-[500] " + poppinsfont}
              >
                {steps[currentStep].stepLabel}
              </p>
              <h3
                className={
                  "text-[22px] sm:text-3xl leading-10 lg:text-[38px] text-black font-[700] " +
                  montserratfont
                }
              >
                {steps[currentStep].title}
              </h3>
              <p
                className={
                  "text-[#646464] font-[400] text-sm sm:text-base max-w-md " + dmsansfont
                }
              >
                {steps[currentStep].content}
              </p>

              <ul className="mt-4 space-y-8">
                {steps[currentStep].points?.map((point, idx) => (
                  <>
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
                              "font-semibold text-[#242424] " + poppinsfont
                            }
                          >
                            {point.title}
                          </p>
                          <p
                            className={
                              "text-[#646464] text-sm max-w-[340px] mt-1 " +
                              dmsansfont
                            }
                          >
                            {point.description}
                          </p>
                        </li>
                      </div>
                    </div>
                  </>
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
