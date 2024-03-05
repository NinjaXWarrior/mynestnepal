import React from "react";

import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

const ImageCards = () => {
  return (
    <div id="whynest">
      <RightLeft
        title="Global Reach, Local Expertise For Enterprises."
        des="Enterprises benefit from global infrastructure with a local touch. Our services provide the global reach enterprises need, complemented by personalized, localized expertise."
        link="#plans"
        buttonName="Get Started"
        image="/images/aws/lr1.png"
        alt="Your Online Store powered by Cloud."
      />
      <LeftRight
        title="Experience the Freedom: AWS Migration at Zero Cost."
        des="Step into the world of AWS excellence without spending a penny – our zero-cost migration ensures a smooth transition for your business."
        link="#plans"
        buttonName="Get Started"
        image="/images/aws/lr2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
      />
    </div>
  );
};

export default ImageCards;
