import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Started = () => {
  const steps = [
    {
      step: "Step 01",
      title: "Complete the form",
      description:
        "Fill out the form below to apply to the WP Engine affiliate program.",
      icon: "/images/optimized/affiliates/form.png",
      width: 161,
      height: 146,
    },
    {
      step: "Step 02",
      title: "Wait for approval",
      description:
        "We’ll review your application and notify you when you’re approved.",
      icon: "/images/optimized/affiliates/approval.png",
      width: 81,
      height: 86,
    },
    {
      step: "Step 03",
      title: "Start selling",
      description:
        "Access your dashboard and begin earning and promoting instantly.",
      icon: "/images/optimized/affiliates/selling.png",
      width: 170,
      height: 80,
    },
  ];

  return (
    <div className="bg-gradient-to-b from-[#4C80FB] to-[#3E6FF5] py-12">
      <div className="container">
        <p
          className={
            "font-[500] text-4xl text-white leading-[52px] text-center pb-16 " +
            poppinsfont
          }
        >
          So, How Do I Get Started?
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {steps.map((item, index) => (
            <div
              key={index}
              className="flex flex-col text-white max-w-xs mx-auto space-y-1"
            >
              <div className="h-[150px] flex ">
                <Image
                  src={item.icon}
                  width={item.width}
                  height={item.height}
                  alt={`${item.title} icon`}
                />
              </div>
              <p className={"font-[300] text-lg pt-2 " + poppinsfont}>{item.step}</p>
              <h3
                className={
                  "font-[400] text-[28px] leading-[50px] " + poppinsfont
                }
              >
                {item.title}
              </h3>
              <p className={"font-[300] text-base " + poppinsfont}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Started;
