import React from "react";

import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

const ImageCards = () => {
  return (
    <div>
      <RightLeft
        title="Start an easy, effective cloud resource management journey."
        des="Enterprises benefit from Google Cloud Console with a local touch. Our services provide the global reach enterprises need, complemented by personalized and localized expertise."
        link="#plans"
        buttonName="Get Started"
        image="/images/gcc/lr1.png"
        alt="Your Online Store powered by Cloud."
      />
      <LeftRight
        title="Unified data and AI solution provider."
        des="Google Cloud Console offers tools to manage data throughout its life cycle, supporting operational transactions, analytical applications, and  data-driven experiences across various platforms."
        link="#plans"
        buttonName="Get Started"
        image="/images/gcc/lr2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
      />
    </div>
  );
};

export default ImageCards;
