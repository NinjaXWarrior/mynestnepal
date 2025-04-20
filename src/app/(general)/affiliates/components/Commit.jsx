import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import React from "react";
import Image from "next/image";
const Commit = () => {
  return (
    <div className="container">
      <div className="py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 ">
          <div className="flex">
            <Image
              width={698}
              height={440}
              src="/images/optimized/affiliates/leftright.png"
              alt="leftright"
            />
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="max-w-[480px]">
              <h2
                className={
                  "text-3xl md:text-4xl font-medium lg:leading-[46.4px] tracking-wide text-[#242424] mb-4 " +
                  poppinsfont
                }
              >
                Join thousands of affiliates from across the globe
              </h2>
              <p
                className={
                  "text-base font-[300] lg:leading-[18.75px] tracking-wide text-[#393939] mb-8 max-w-[440px] " +
                  dmsansfont
                }
              >
                Join a global network of affiliates and unlock a dedicated
                resource centers tailored for your growth, monitor your
                performance, fine-tune your campaigns, and access in-depth,
                customizable reports to maximize your earnings.
              </p>
            </div>
          </div>
          <div className="flex flex-col lg:justify-center">
            <h2
              className={
                "text-3xl md:text-4xl font-medium leading-[46.4px] tracking-wide text-[#242424] mb-4 max-w-[350px] " +
                poppinsfont
              }
            >
              We’re committed to your sucess{" "}
            </h2>
            <p
              className={
                "text-base font-[300] lg:leading-[18.75px] tracking-wide text-[#393939] max-w-[500px] " +
                dmsansfont
              }
            >
              Gain exclusive access to our fully-equipped affiliate resource
              center, designed to support your growth every step of the way.
              Track your performance with detailed, customizable reports, gain
              valuable insights to make data-driven decisions to increase your
              earnings, all with real-time monitoring and dedicated support.
            </p>
          </div>
          <div className="flex">
            <Image
              width={660}
              height={440}
              src="/images/optimized/affiliates/rightleft.png"
              alt="rightleft"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Commit;
