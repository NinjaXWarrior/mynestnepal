import Image from "next/image";
import Link from "next/link";
import React from "react";
import { poppinsfont } from "../font/poppins";

const TrustedBy = () => {
  return (
    <div className="my-12 container">
      <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50 mt-12"></div>

      <div>
        <div className="pt-6 pb-6 xl:py-6">
          <div className="flex flex-col gap-8 md:gap-0 md:flex-row flex-nowrap items-center justify-center md:divide-x-4 md:divide-gray-700">
            <div className={`w-auto pe-8 ${poppinsfont} text-[18px]`}>
              Trusted by the Best Clientele List
            </div>
            <div className="md:ps-8 md:max-w-[85%] w-full">
              {/* <div className="flex overflow-hidden w-full group">
          <Link href={"/about/?side=clients"}>
            <div className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll">
              {trustedLogos.map((logo) => (
                <div
                  className={`max-h-[${logo.height}px}] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max`}
                  key={logo.title}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    height={logo.height}
                    width={logo.height}
                    title={logo.title}
                  />
                </div>
              ))}
            </div>
          </Link>
          <Link href={"/about/?side=clients"}>
            <div className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll">
              {trustedLogos.map((logo) => (
                <div
                  className={`max-h-[${logo.height}px}] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max`}
                  key={logo.title}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    height={logo.height}
                    width={logo.height}
                    title={logo.title}
                  />
                </div>
              ))}
            </div>
          </Link>
        </div> */}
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
      <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50"></div>
    </div>
  );
};

export default TrustedBy;

const trustedLogos = [
  {
    src: "/images/optimized/trusted/tl8.png",
    alt: "Code Himalaya logo",
    title: "Code Himalaya",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl2.png",
    alt: "Nagarik Dainik logo",
    title: "Nagarik Dainik",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl3.png",
    alt: "Lumbini Province logo",
    title: "Lumbini Province",
    height: 70,
  },
  {
    src: "/images/optimized/trusted/tl4.png",
    alt: "DHI Home Appliances logo",
    title: "DHI Home Appliances",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl1.png",
    alt: "Ministry of Health (NHRC) logo",
    title: "Ministry of Health (NHRC)",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl6.png",
    alt: "Cricket Association of Nepal (CAN) logo",
    title: "Cricket Association of Nepal (CAN)",
    height: 90,
  },
  {
    src: "/images/optimized/trusted/tl7.png",
    alt: "AP1 HD logo",
    title: "AP1 HD",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl5.png",
    alt: "Rajdhani National Daily logo",
    title: "Rajdhani National Daily",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl9.png",
    alt: "Bhojmandu logo",
    title: "Bhojmandu",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl10.png",
    alt: "SkillSewa logo",
    title: "SkillSewa",
    height: 100,
  },
  {
    src: "/images/optimized/trusted/tl11.png",
    alt: "D.A.V College logo",
    title: "D.A.V College",
    height: 130,
  },

  // change
  {
    src: "/images/optimized/trusted/tl12.png",
    alt: "IMS Group logo",
    title: "IMS Group",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl13.png",
    alt: "ING Group logo",
    title: "ING Group",
    height: 100,
  },
  {
    src: "/images/optimized/trusted/tl14.png",
    alt: "Nimbus Holdings logo",
    title: "Nimbus Holdings",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl15.png",
    alt: "Tundi Group logo",
    title: "Tundi Group",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl16.png",
    alt: "Center for Entrepreneurship & Innovation logo",
    title: "Center for Entrepreneurship & Innovation",
    height: 90,
  },
  {
    src: "/images/optimized/trusted/tl17.png",
    alt: "RealHRSoft (AayuLogic) logo",
    title: "RealHRSoft (AayuLogic)",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl18.png",
    alt: "CloudTech Services logo",
    title: "CloudTech Services",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl19.png",
    alt: "Lavie Hospitality Group logo",
    title: "Lavie Hospitality Group",
    height: 110,
  },
  {
    src: "/images/optimized/trusted/tl20.png",
    alt: "Association for Craft Producers logo",
    title: "Association for Craft Producers",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl21.png",
    alt: "Natraj Tours & Travels logo",
    title: "Natraj Tours & Travels",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl22.png",
    alt: "KIST College logo",
    title: "KIST College",
    height: 90,
  },
  {
    src: "/images/optimized/trusted/tl23.png",
    alt: "Twisting Scoops (ft. Shark Tank India) logo",
    title: "Twisting Scoops (ft. Shark Tank India)",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl24.png",
    alt: "ICTByte logo",
    title: "ICTByte",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl25.png",
    alt: "Theme Nepal logo",
    title: "Theme Nepal",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl26.png",
    alt: "Keystone Global Network logo",
    title: "Keystone Global Network",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl27.png",
    alt: "Tech Minds Network logo",
    title: "Tech Minds Network",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl28.png",
    alt: "CREHPA logo",
    title: "CREHPA",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl29.png",
    alt: "Sharecast Initiative Nepal logo",
    title: "Sharecast Initiative Nepal",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl30.png",
    alt: "Artus Systems logo",
    title: "Artus Systems",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl31.png",
    alt: "InternSathi logo",
    title: "InternSathi",
    height: 130,
  },
  {
    src: "/images/optimized/trusted/tl32.png",
    alt: "Intern Nepal | Recruit Nepal logo",
    title: "Intern Nepal | Recruit Nepal",
    height: 130,
  },
];
