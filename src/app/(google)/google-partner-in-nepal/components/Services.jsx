import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";
import { Check } from "lucide-react";
import { dmsansfont } from "@/components/font/dmsans";

const Services = () => {
  const services = [
    {
      title: "Certified Expertise",
      color: "bg-[#14B082]",
      points: [
        "Team of Google Cloud-certified professionals",
        "Hands-on experience to help optimize cloud performance.",
      ],
    },
    {
      title: "End-to-End Solutions",
      color: "bg-[#FABB18]",
      points: [
        "Cloud Migration and Infrastructure Optimization",
        "Complete suite of Google Cloud solutions for  business needs.",
      ],
    },
    {
      title: "Local Support, Global Standards",
      color: "bg-[#008EFF]",
      points: [
        "Nepal’s trusted Google Cloud Partner",
        "Localized support with world-class cloud solutions",
      ],
    },
  ];
  return (
    <div className="bg-[#F8F9FC] pt-16 pb-28" id="whynest">
      <div className="flex flex-col justify-center items-center container mx-auto">
        <h2
          className={
            "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[43px] sm:leading-[40px] md:leading-[52px] pb-10 md:pb-14 text-center text-[#12141D] max-w-2xl " +
            poppinsfont
          }
        >
          Why Choose Nest Nepal as Your Google Partner In Nepal?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 z-[1] relative w-full max-w-6xl">
          <div className="absolute -top-8 -left-16 z-[-1] hidden md:block">
            <Image
              src="/images/optimized/google-partner/dot.png"
              height={110}
              width={120}
              alt=""
            />
          </div>
          {services.map((service, index) => (
            <div key={index}>
              <div className={`h-2 ${service.color}`}></div>
              <div className="bg-white p-6 md:p-8 shadow-md rounded-lg">
                <p
                  className={
                    " font-semibold text-lg leading-6 text-[#12141D] pb-3 " +
                    poppinsfont
                  }
                >
                  {service.title}
                </p>
                <div className="font-dmsans font-medium text-base leading-7 text-[#5a5b61] py-2">
                  {service.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-4 pb-2">
                      <div
                        className={`min-h-6 min-w-6 mt-1 ${service.color} rounded-full flex justify-center items-center`}
                      >
                        <Check size={16} color="white" strokeWidth={3} />
                      </div>
                      <p
                        className={
                          "max-w-[263px] font-medium text-sm sm:text-base text-[#5A5B61] " +
                          dmsansfont
                        }
                      >
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
