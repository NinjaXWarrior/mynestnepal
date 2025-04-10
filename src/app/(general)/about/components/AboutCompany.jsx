import React from "react";
import FAQS from "./FAQS";
// import WhyNest from "@/app/(hosting)/hosting/components/WhyNest";
import CompanyText from "./CompanyText";
import CompanyVision from "./CompanyVision";
import CompanyStats from "./CompanyStats";
import CompanyObjectives from "./CompanyObjectives";
import DomainSearch from "@/components/home/DomainSearch";

const AboutCompany = () => {
  return (
    <div id="#about">
      <CompanyText />
      <CompanyStats />
      <CompanyVision />
      <CompanyObjectives />
      {/* <WhyNest /> */}
      <DomainSearch />
      <FAQS />
    </div>
  );
};

export default AboutCompany;
