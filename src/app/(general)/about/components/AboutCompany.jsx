import React from "react";
import FAQS from "./FAQS";
import WhyNest from "@/app/(hosting)/hosting/components/WhyNest";
import CompanyText from "./CompanyText";
import CompanyVision from "./CompanyVision";
import CompanyStats from "./CompanyStats";

const AboutCompany = () => {
  return (
    <div id="#about">
      <CompanyText />
      <CompanyStats />
      <CompanyVision />
      <WhyNest />
      <FAQS />
    </div>
  );
};

export default AboutCompany;
