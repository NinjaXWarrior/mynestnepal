import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const BenefitCrm = () => {
  return (
    <div className="relative" id="plans">
      <div className="hidden xl:flex absolute right-0 z-[-1]">
        <Image
          src="/images/optimized/nepal-crm/design1.png"
          height={563}
          width={480}
          alt="design1"
        />
      </div>
      <div className="hidden xl:flex absolute left-0 bottom-0 z-[-1]">
        <Image
          src="/images/optimized/nepal-crm/design2.png"
          height={629}
          width={552}
          alt="design2"
        />
      </div>
      <div className="container">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-5xl lg:leading-[50px] text-[#242424] text-center py-12 " +
            montserratfont
          }
        >
          Benefits of CRM In Nepal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          <div className="row-span-2 bg-[#FFFFFF] rounded-xl shadow-[0px_15px_21px_10px_#6F6F6F14] ">
            <div className="flex flex-col items-center justify-between h-full">
              <div className="p-8">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl md:text-2xl leading-9 " +
                    poppinsfont
                  }
                >
                  Performance Management
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base leading-5 text-[#393939] pt-2 " +
                    dmsansfont
                  }
                >
                  Set goals, monitor KPIs, and empower your team with real-time
                  performance insights.
                </p>
              </div>

              <div className="rounded-xl flex justify-end items-end h-full">
                <Image
                  src="/images/optimized/nepal-crm/man.png"
                  height={400}
                  width={390}
                  alt="phone"
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 bg-[#FFFFFF] rounded-xl shadow-[0px_15px_21px_10px_#6F6F6F14]">
            <div className="flex flex-col p-8">
              <div>
                <p
                  className={
                    "font-[600] text-lg sm:text-xl md:text-2xl leading-9 text-black " +
                    poppinsfont
                  }
                >
                  Omnichannel Communication
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base leading-5  text-[#393939] py-2 max-w-[261px] " +
                    dmsansfont
                  }
                >
                  Stay connected via email, phone, chat, and social — all in one
                  place.
                </p>
              </div>
            </div>

            <div className="flex md:mt-0 py-4">
              <Image
                src="/images/optimized/nepal-crm/contactimg.png"
                height={300}
                width={450}
                alt="background"
                className=" "
              />
            </div>
          </div>

          <div className="bg-[#FFFFFF] overflow-hidden rounded-2xl shadow-[0px_15px_21px_10px_#6F6F6F14] flex flex-col justify-between">
            <div className="p-8">
              <p
                className={
                  "text-lg sm:text-xl md:text-2xl font-semibold " + poppinsfont
                }
              >
                Customizable Dashboards
              </p>
              <p
                className={
                  "text-[#252222] mt-2 text-sm sm:text-base " + dmsansfont
                }
              >
                Tailor dashboards, modules, and fields to fit your workflow, not
                the other way around.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Image
                width={320}
                height={204}
                alt="staging"
                src="/images/optimized/nepal-crm/custom.png"
              />
            </div>
          </div>

          <div className="bg-[#FFFFFF] overflow-hidden rounded-2xl shadow-[0px_15px_21px_10px_#6F6F6F14] flex flex-col">
            <div className="p-8">
              <p
                className={
                  "text-lg sm:text-xl md:text-2xl font-semibold " + poppinsfont
                }
              >
                Collaboration Tools
              </p>
              <p
                className={
                  "text-[#252222] text-sm sm:text-base mt-2 " + dmsansfont
                }
              >
                Break down silos with seamless team collaboration and integrate
                your favorite apps for a smoother workflow.
              </p>
            </div>
            <div className="flex items-end h-full justify-center">
              <Image
                width={250}
                height={200}
                alt="staging"
                src="/images/optimized/nepal-crm/tool.png"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitCrm;
