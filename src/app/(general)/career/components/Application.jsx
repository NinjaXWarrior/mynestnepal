// app/application-journey/page.tsx
"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Globe, Upload, Search, Users, FileCheck, Rocket } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    step: "Step 1",
    title: "Browse Open Positions",
    description:
      "Explore our current job openings and internships, listed across the web. Each listing provides clear details on responsibilities, required skills, and location.",
    icon: Globe,
  },
  {
    step: "Step 2",
    title: "Submit Your Application",
    description:
      "Apply online with your CV, portfolio (if applicable), and a short note highlighting your interest. We respect your time and aim to provide feedback, no matter the results.",
    icon: Upload,
  },
  {
    step: "Step 3",
    title: "Screening and Assessment",
    description:
      "Our team of experts reviews each application carefully to find the best fit. Depending on the role, you may go through a screening call or technical assessments. This helps us gauge your specific skills and knowledge related to the position.",
    icon: Search,
  },
  {
    step: "Step 4",
    title: "On-site interview",
    description:
      "Top candidates meet with the HR & hiring managers for the final interview. This is your chance to ask questions on our work culture and growth opportunities, to ensure both parties are on the same page.",
    icon: Users,
  },
  {
    step: "Step 5",
    title: "Reference Check & Offer",
    description:
      "We may also conduct reference checks into your past experiences for better insights. The selected candidates then receive an offer letter with the compensation and onboarding details promptly.",
    icon: FileCheck,
  },
  {
    step: "Step 6",
    title: "Onboarding and Growth",
    description:
      "As you begin your journey at Nest Nepal, our management team will ensure a smooth transition, helping you with everything you need to know to start your new role.",
    icon: Rocket,
  },
];

export default function ApplicationJourney() {
  return (
    <section className="container py-12">
      <div className="text-center mb-12">
        <h2
          className={
            "text-3xl lg:text-[50px] font-extrabold !leading-[120%] " +
            montserratfont
          }
        >
          Your application <span className="text-[#0073FF]">journey</span>
        </h2>
        <p
          className={
            "text-lg lg:text-[24px] mt-2 !leading-[140%] " + dmsansfont
          }
        >
          Hear what our employees have to say about Nest Nepal
        </p>
      </div>

      <div className="space-y-8">
        {steps.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 bg-white rounded-2xl p-6 shadow-sm border-b-[1px] border-[#EFEFEF]"
          >
            <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0073FF] text-blue-600 shrink-0 mx-auto">
              <item.icon
                fill="#0073FF"
                color="#fff"
                size={36}
                className=""
              />
            </div>
            <div className="text-center sm:text-left">
              <h3
                className={
                  "font-[500] text-base md:text-lg lg:text-[24px] text-[#12141D] " +
                  poppinsfont
                }
              >
                {item.step} |{" "}
                <span
                  className={
                    "!text-black font-[700] text-lg sm:text-xl md:text-2xl " + poppinsfont
                  }
                >
                  {item.title}
                </span>
              </h3>
              <p
                className={
                  "text-[#000000CC]/80 mt-2 text-sm md:text-base lg:text-lg leading-relaxed font-[500] " +
                  dmsansfont
                }
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
