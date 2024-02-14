import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import React from "react";

const ImageCards = () => {
  return (
    <div>
      <RightLeft
        title="Embark on a journey of simplified and effective cloud resource management."
        des="Enterprises benefit from global infrastructure with a local touch. Our services provide the global reach enterprises need, complemented by personalized, localized expertise."
        link="#plans"
        buttonName="Get Started"
        image="/images/gcc/lr1.png"
        alt="Your Online Store powered by Cloud."
      />
      <LeftRight
        title="The most unified data and AI solution provider."
        des="Google offers the ability to manage each and every stage of the data life cycle from running operational transactions to managing analytical applications across data warehouses and data lakes to rich data-driven experiences that break down silos."
        link="#plans"
        buttonName="Get Started"
        image="/images/gcc/lr2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
      />
    </div>
  );
};

export default ImageCards;
