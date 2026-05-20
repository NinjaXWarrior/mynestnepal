import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
// import Image from "../CloudflareImage";
import Link from "next/link";
import React from "react";

const AboutTrustedBy = ({className}) => {
  return (
    <div className={`container ${className}`}>

      <div>
        <div className="pb-6 py-6">
        <h3 className="text-xl text-center pb-4">Already helping <span className="font-semibold">1000+ brands.</span> Why not yours?</h3>
          <div className="flex flex-col gap-8 md:gap-0 md:flex-row flex-nowrap items-center justify-center md:divide-x-4 md:divide-gray-700">
           
            <div className=" w-full">
              <div className="flex items-center justify-around gap-8 w-full flex-shrink-[2] content-stretch">
                <div className="">
                  <Image
                    src="/images/optimized/trusted/tl1.png"
                    alt="Government of Nepal logo"
                    height={175}
                    width={175}
                  />
                </div>
                <div className="">
                  <Image
                    src="/images/optimized/trusted/tl6.png"
                    alt="CAN logo"
                    height={100}
                    width={100}
                  />
                </div>
                <div className="">
                  <Image
                    src="/images/optimized/trusted/tl33.png"
                    alt="Music Nepal logo"
                    height={70}
                    width={70}
                  />
                </div>
                <div className="hidden md:block">
                  <Image
                    src="/images/optimized/trusted/newtl34.png"
                    alt="Sita air logo"
                    height={130}
                    width={130}
                  />
                </div>
                <div className="hidden md:block">
                  <Image
                    src="/images/optimized/trusted/tl4.png"
                    alt="Dish home logo"
                    height={130}
                    width={130}
                  />
                </div>
                <div className="hidden md:block">
                  <Image
                    src="/images/optimized/trusted/tl12.png"
                    alt="Ims Group logo"
                    height={130}
                    width={130}
                  />
                </div>
                <div className="hidden md:block">
                  <Image
                    src="/images/optimized/trusted/tl35.png"
                    alt="Key Stone logo"
                    height={130}
                    width={130}
                  />
                </div>
                <div className="hidden md:block">
                  <Image
                    src="/images/optimized/trusted/tl2.png"
                    alt="Nagarik logo"
                    height={130}
                    width={130}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTrustedBy;
