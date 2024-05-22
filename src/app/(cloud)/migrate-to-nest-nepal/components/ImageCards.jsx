import React from "react";

import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import BenefitsHeader from "./BenefitsHeader";

const ImageCards = () => {
  return (
    <div id="whynest">
      <BenefitsHeader />
      <RightLeft
        subtitle="#1"
        title="Optimized Website Speed and Responsiveness."
        des="Experience lightning-fast page loads and seamless navigation with Nest Nepal's cutting-edge hosting infrastructure, designed to deliver unparalleled performance for your website."
        link="#plans"
        buttonName="Get Started"
        image="/images/migrate/lr1.png"
        alt="Your Online Store powered by Cloud."
      />
      <LeftRight
        subtitle="#2"
        title="Proficient Technical Guidance."
        des="Migrating to Nest Nepal grants you access to our team of proficient technical wizards. Our experts boast an extensive repertoire of skills, ensuring comprehensive support and guidance tailored to your unique needs."
        link="#plans"
        buttonName="Get Started"
        image="/images/migrate/lr2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
      />
    </div>
  );
};

export default ImageCards;
