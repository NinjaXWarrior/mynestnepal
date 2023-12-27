import RightLeft from "@/components/reusables/universal/RightLeft";
import React from "react";

const Secured = () => {
  return (
    <div className="bg-[#D7E9FD] w-full py-[2px] mt-14" id="whynest">
      <RightLeft
        subtitle="Security"
        title="Secured by Google"
        des="Google Workspace comes with multi-factor authentication and world-class encryption offering a highly secure, reliable and compliant environment. Google also has advanced algorithms that detect and alert you about suspicious incidents and ensure top-notch security for your data."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/4.jpg"
        alt="Google Workspace comes with multi-factor authentication and world-class encryption offering a highly secure, reliable and compliant environment."
      />
    </div>
  );
};

export default Secured;
