import Image from "next/image";
import Link from "next/link";
import React from "react";

const TrustedBy = () => {
  return (
    <div className="border-t-[1px] border-b-[1px]">
      <div className="container py-2">
        <div className="flex flex-row flex-wrap items-center justify-center">
          <div className="basis-full md:basis-1/6 flex flex-row items-end justify-around pe-6">
            <div className="flex flex-col items-center justify-center font-[500] text-[20px]">
              Trusted by the Best Clientele List
            </div>
            <div className="hidden md:block">
              <Image
                src="/images/home/trust-line.png"
                width={7}
                height={7}
                alt="border"
              />
            </div>
          </div>
          <div className="basis-full md:basis-5/6 ps-8 mt-10 md:mt-0 md:w-5/6 w-full h-[120px]">
            <div className="flex overflow-hidden w-full group space-x-28">
              <Link href={"/about/?side=clients"}>
                <div className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll space-x-28">
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl8.png"
                      alt="Code Himalaya logo"
                      height={130}
                      width={130}
                      title="Code Himalaya"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl2.png"
                      alt="Nagarik Dainik logo"
                      height={130}
                      width={130}
                      title="Nagarik Dainik"
                    />
                  </div>

                  <div className="max-h-[70px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl3.png"
                      alt="Lumbini Province logo"
                      height={70}
                      width={70}
                      title="Lumbini Province"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl4.png"
                      alt="DHI Home Appliances logo"
                      height={130}
                      width={130}
                      title="DHI Home Appliances"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl1.png"
                      alt="Ministry of Health (NHRC) logo"
                      height={130}
                      width={130}
                      title="Ministry of Health (NHRC)"
                    />
                  </div>

                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl6.png"
                      alt="Cricket Association of Nepal (CAN) logo"
                      height={90}
                      width={90}
                      title="Cricket Association of Nepal (CAN)"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl7.png"
                      alt="AP1 HD logo"
                      height={130}
                      width={130}
                      title="AP1 HD"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl5.png"
                      alt="Rajdhani National Daily logo"
                      height={130}
                      width={130}
                      title="Rajdhani National Daily"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl9.png"
                      alt="Bhojmandu logo"
                      height={130}
                      width={130}
                      title="Bhojmandu"
                    />
                  </div>

                  <div className="max-h-[100px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl10.png"
                      alt="SkillSewa logo"
                      height={100}
                      width={100}
                      title="SkillSewa"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl11.png"
                      alt="D.A.V College logo"
                      height={130}
                      width={130}
                      title="D.A.V College"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl12.png"
                      alt="IMS Group logo"
                      height={130}
                      width={130}
                      title="IMS Group"
                    />
                  </div>
                  <div className="max-h-[100px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl13.png"
                      alt="ING Group logo"
                      height={100}
                      width={100}
                      title="ING Group"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl14.png"
                      alt="Nimbus Holdings logo"
                      height={130}
                      width={130}
                      title="Nimbus Holdings"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl15.png"
                      alt="Tundi Group logo"
                      height={130}
                      width={130}
                      title="Tundi Group"
                    />
                  </div>
                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl16.png"
                      alt="Center for Entrepreneurship & Innovation logo"
                      height={90}
                      width={90}
                      title="Center for Entrepreneurship & Innovation"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl17.png"
                      alt="RealHRSoft (AayuLogic) logo"
                      height={130}
                      width={130}
                      title="RealHRSoft (AayuLogic)"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl18.png"
                      alt="CloudTech Services logo"
                      height={130}
                      width={130}
                      title="CloudTech Services"
                    />
                  </div>
                  <div className="max-h-[110px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl19.png"
                      alt="Lavie Hospitality Group logo"
                      height={110}
                      width={110}
                      title="Lavie Hospitality Group"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl20.png"
                      alt="Association for Craft Producers logo"
                      height={130}
                      width={130}
                      title="Association for Craft Producers"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl21.png"
                      alt="Natraj Tours & Travels logo"
                      height={130}
                      width={130}
                      title="Natraj Tours & Travels"
                    />
                  </div>
                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl22.png"
                      alt="KIST College logo"
                      height={90}
                      width={90}
                      title="KIST College"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl23.png"
                      alt="Twisting Scoops (ft. Shark Tank India) logo"
                      height={130}
                      width={130}
                      title="Twisting Scoops (ft. Shark Tank India)"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl24.png"
                      alt="ICTByte logo"
                      height={130}
                      width={130}
                      title="ICTByte"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl25.png"
                      alt="Theme Nepal logo"
                      height={130}
                      width={130}
                      title="Theme Nepal"
                    />
                  </div>
                  <div className="max-h-[320px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl26.png"
                      alt="Keystone Global Network logo"
                      height={130}
                      width={130}
                      title="Keystone Global Network"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl27.png"
                      alt="Tech Minds Network logo"
                      height={130}
                      width={130}
                      title="Tech Minds Network"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl28.png"
                      alt="CREHPA logo"
                      height={130}
                      width={130}
                      title="CREHPA"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl29.png"
                      alt="Sharecast Initiative Nepal logo"
                      height={130}
                      width={130}
                      title="Sharecast Initiative Nepal"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl30.png"
                      alt="Artus Systems logo"
                      height={130}
                      width={130}
                      title="Artus Systems"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl31.png"
                      alt="InternSathi logo"
                      height={130}
                      width={130}
                      title="InternSathi"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl32.png"
                      alt="Intern Nepal | Recruit Nepal logo"
                      height={130}
                      width={130}
                      title="Intern Nepal | Recruit Nepal"
                    />
                  </div>
                </div>
              </Link>
              <Link href={"/about/?side=clients"}>
                <div
                  className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll space-x-28"
                  aria-hidden="true"
                >
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl8.png"
                      alt="Code Himalaya logo"
                      height={130}
                      width={130}
                      title="Code Himalaya"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl2.png"
                      alt="Nagarik Dainik logo"
                      height={130}
                      width={130}
                      title="Nagarik Dainik"
                    />
                  </div>

                  <div className="max-h-[70px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl3.png"
                      alt="Lumbini Province logo"
                      height={70}
                      width={70}
                      title="Lumbini Province"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl4.png"
                      alt="DHI Home Appliances logo"
                      height={130}
                      width={130}
                      title="DHI Home Appliances"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl1.png"
                      alt="Ministry of Health (NHRC) logo"
                      height={130}
                      width={130}
                      title="Ministry of Health (NHRC)"
                    />
                  </div>

                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl6.png"
                      alt="Cricket Association of Nepal (CAN) logo"
                      height={90}
                      width={90}
                      title="Cricket Association of Nepal (CAN)"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl7.png"
                      alt="AP1 HD logo"
                      height={130}
                      width={130}
                      title="AP1 HD"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl5.png"
                      alt="Rajdhani National Daily logo"
                      height={130}
                      width={130}
                      title="Rajdhani National Daily"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl9.png"
                      alt="Bhojmandu logo"
                      height={130}
                      width={130}
                      title="Bhojmandu"
                    />
                  </div>

                  <div className="max-h-[100px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl10.png"
                      alt="SkillSewa logo"
                      height={100}
                      width={100}
                      title="SkillSewa"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl11.png"
                      alt="D.A.V College logo"
                      height={130}
                      width={130}
                      title="D.A.V College"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl12.png"
                      alt="IMS Group logo"
                      height={130}
                      width={130}
                      title="IMS Group"
                    />
                  </div>
                  <div className="max-h-[100px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl13.png"
                      alt="ING Group logo"
                      height={100}
                      width={100}
                      title="ING Group"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl14.png"
                      alt="Nimbus Holdings logo"
                      height={130}
                      width={130}
                      title="Nimbus Holdings"
                    />
                  </div>

                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl15.png"
                      alt="Tundi Group logo"
                      height={130}
                      width={130}
                      title="Tundi Group"
                    />
                  </div>
                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl16.png"
                      alt="Center for Entrepreneurship & Innovation logo"
                      height={90}
                      width={90}
                      title="Center for Entrepreneurship & Innovation"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl17.png"
                      alt="RealHRSoft (AayuLogic) logo"
                      height={130}
                      width={130}
                      title="RealHRSoft (AayuLogic)"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl18.png"
                      alt="CloudTech Services logo"
                      height={130}
                      width={130}
                      title="CloudTech Services"
                    />
                  </div>
                  <div className="max-h-[110px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl19.png"
                      alt="Lavie Hospitality Group logo"
                      height={110}
                      width={110}
                      title="Lavie Hospitality Group"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl20.png"
                      alt="Association for Craft Producers logo"
                      height={130}
                      width={130}
                      title="Association for Craft Producers"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl21.png"
                      alt="Natraj Tours & Travels logo"
                      height={130}
                      width={130}
                      title="Natraj Tours & Travels"
                    />
                  </div>
                  <div className="max-h-[90px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl22.png"
                      alt="KIST College logo"
                      height={90}
                      width={90}
                      title="KIST College"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl23.png"
                      alt="Twisting Scoops (ft. Shark Tank India) logo"
                      height={130}
                      width={130}
                      title="Twisting Scoops (ft. Shark Tank India)"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl24.png"
                      alt="ICTByte logo"
                      height={130}
                      width={130}
                      title="ICTByte"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl25.png"
                      alt="Theme Nepal logo"
                      height={130}
                      width={130}
                      title="Theme Nepal"
                    />
                  </div>
                  <div className="max-h-[320px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl26.png"
                      alt="Keystone Global Network logo"
                      height={130}
                      width={130}
                      title="Keystone Global Network"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl27.png"
                      alt="Tech Minds Network logo"
                      height={130}
                      width={130}
                      title="Tech Minds Network"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl28.png"
                      alt="CREHPA logo"
                      height={130}
                      width={130}
                      title="CREHPA"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl29.png"
                      alt="Sharecast Initiative Nepal logo"
                      height={130}
                      width={130}
                      title="Sharecast Initiative Nepal"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl30.png"
                      alt="Artus Systems logo"
                      height={130}
                      width={130}
                      title="Artus Systems"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl31.png"
                      alt="InternSathi logo"
                      height={130}
                      width={130}
                      title="InternSathi"
                    />
                  </div>
                  <div className="max-h-[130px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max">
                    <Image
                      src="/images/trusted/tl32.png"
                      alt="Intern Nepal | Recruit Nepal logo"
                      height={130}
                      width={130}
                      title="Intern Nepal | Recruit Nepal"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedBy;
