import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { ChevronRight, MoveUpRight } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="xl:bg-[url('/images/nepal-crm/herobg.png')] lg:h-[800px] bg-cover container">
      <div className="h-full w-full ">
        <div className="grid grid-cols-1 xl:grid-cols-2 h-full w-full justify-center">
          <div className="flex flex-col justify-evenly">
            <div className="flex flex-col gap-6 max-w-lg pt-12 xl:pt-0 ">
              <h1
                className={
                  "text-4xl lg:text-5xl font-[800] text-[#0B0D0F] " +
                  montserratfont
                }
              >
                CRM in Nepal
              </h1>
              <p
                className={"text-lg  text-[#404040] font-[400]  " + poppinsfont}
              >
                We are a certified Google Cloud Partner in Nepal, dedicated to
                enabling businesses harness the power of Google Cloud for
                innovation, scalability, and growth.
              </p>
              <div className={"flex gap-4 font-[600] text-base " + dmsansfont}>
                <button className="px-6 py-2 bg-[#EC0318] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out">
                  View all our products
                </button>
                <button className=" flex items-center gap-4 px-6 py-2 border border-[#EBEBEB] text-[#242424] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out">
                  Get a quotation
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
            <div></div>
            <div></div>
          </div>
          <div className="flex items-center justify-start xl:justify-center  ">
            <div className="lg:w-1/2  ">
              <div className="  p-4 bg-white rounded-lg">
                <h2
                  className={
                    "text-2xl text-[#242424] font-semibold mb-4  " + dmsansfont
                  }
                >
                  Featured Apps
                </h2>

                <div className="bg-[#226DB40D] p-4 rounded-lg mb-4 flex justify-between ">
                  <div className="flex flex-col ">
                    <Image
                      src="/images/nepal-crm/zoho.png"
                      alt="Zoho CRM Logo"
                      width={140}
                      height={140}
                    />
                    <p
                      className={
                        "text-xs leading-5 text-[#404040] pt-2 max-w-52 " +
                        poppinsfont
                      }
                    >
                      We are a certified Google Cloud Partner in Nepal, ion,
                      scalability, and growth.
                    </p>
                  </div>
                  <div className="flex items-center text-[#707070]">
                    <ChevronRight size={34} strokeWidth={2.5} />
                  </div>
                </div>

                <div className="bg-[#226DB40D] p-4 rounded-lg mb-4 flex justify-between ">
                  <div className="flex flex-col ">
                    <Image
                      src="/images/nepal-crm/bigin.png"
                      alt="bigin logo"
                      width={140}
                      height={140}
                    />
                    <p
                      className={
                        "text-xs leading-5 text-[#404040] pt-2 max-w-52 " +
                        poppinsfont
                      }
                    >
                      We are a certified Google Cloud Partner in Nepal, ion,
                      scalability, and growth.
                    </p>
                  </div>
                  <div className="flex items-center text-[#707070]">
                    <ChevronRight size={34} strokeWidth={2.5} />
                  </div>
                </div>
                <div
                  className={
                    "mt-6 border-[#EBEBEB] border-t-[1px] flex items-center justify-between w-full p-4 " +
                    dmsansfont
                  }
                >
                  <p className="text-[#147ADB] font-medium text-lg">
                    Explore all products
                  </p>
                  <div className=" text-[#5A85AE] ">
                    <ChevronRight size={34} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
