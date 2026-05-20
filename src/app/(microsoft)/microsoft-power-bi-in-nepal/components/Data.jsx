import React from "react";
import Image from "next/image";
import { LineChart, Link, Users } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import "@/components/css/main.css";

const Data = () => {
  const features = [
    {
      icon: <LineChart className="text-[#E9C442] w-12 h-12" />,
      title: "Infuse data experiences anywhere",
      description:
        "Bring interactive data visualizations into your apps, websites, and workflows, including making decisions.",
    },
    {
      icon: <Link className="text-[#E9C442] w-12 h-12" />,
      title: "Unify enterprise scale and self-service",
      description:
        "Combine enterprise-scale and self-service to drive insights and innovation at every level.",
    },
    {
      icon: <Users className="text-[#E9C442] w-12 h-12" />,
      title: "Empower anyone to work with data",
      description:
        "From analysts to execs, give everyone the tools to explore, visualize, and act on data without any coding.",
    },
  ];
  return (
    <div className="container my-12">
      <div>
        <p className={"font-semibold text-sm md:text-base leading-7 text-[#FEBE3A] " + poppinsfont}>
          Data Analysis
        </p>
        <h2 className={"font-bold text-[22px] md:text-[40px] leading-[130%] text-[#303030] max-w-[640px] mt-2 " + montserratfont}>
          Visualizations,{" "}
          <span className="data-text-gradient">Report Server,</span> & Cloud
          Integration
        </h2>
      </div>
      <div className="mt-2">
        <Image
          src={"/images/optimized/power-bi/data.png"}
          alt="Data Analysis"
          width={800}
          height={400}
          className="w-full h-full object-cover my-6"
          priority
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col space-y-3">
            <div>{feature.icon}</div>
            <h3 className={"font-semibold text-lg md:text-[22px] leading-tight text-[#303030] " + poppinsfont}>
              {feature.title}
            </h3>
            <p className={"text-sm md:text-base font-medium text-[#565656] leading-[140%] " + dmsansfont}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Data;
