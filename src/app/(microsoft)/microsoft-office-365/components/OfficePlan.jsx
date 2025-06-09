import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const OfficePlan = () => {
  return (
    <div className="relative">
      <div className="container mb-12">
        <div className="flex flex-col items-center justify-center gap-4 sm:gap-6">
          <div>
            <h2
              className={
                "font-[700] text-[22px] sm:text-4xl sm:leading-[44px] lg:leading-[50px] text-[#242424] text-center " +
                montserratfont
              }
            >
              All{" "}
              <span className="bg-[linear-gradient(90deg,_#2246EE_0%,_#4969FF_100%)] bg-clip-text text-transparent">
                Office 365
              </span>{" "}
              plans consist of
            </h2>
          </div>
          <h3
            className={
              "font-[400] text-sm sm:text-base leading-[22px] text-center text-[#393939] pb-4 " +
              poppinsfont
            }
          >
            Get all these features & more with our Microsoft Copilot plan
          </h3>
        </div>
        <div className="grid grid-rows-1 lg:grid-rows-2 gap-4 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 ">
            <div className="col-span-4 grid grid-rows-9 justify-between rounded-xl bg-white">
              <div className="p-4 row-span-2">
                <p
                  className={
                    "font-[500] text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Real-Time Collaboration
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 " +
                    dmsansfont
                  }
                >
                  Collaborate effortlessly with Teams in real time
                </p>
              </div>
              <div className="row-span-7 flex justify-end">
                <Image
                  src="/images/optimized/microsoft-office/grid1.png"
                  alt="Real-Time Collaboration"
                  width={598}
                  height={384}
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="col-span-6 grid grid-rows-9 justify-between rounded-xl bg-white">
              <div className="p-6 row-span-2">
                <p
                  className={
                    "font-[500] text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Powerful Productivity Tools
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 " +
                    dmsansfont
                  }
                >
                  Get Word, Excel and more with cutting-edge features.
                </p>
              </div>
              <div className="row-span-7 flex justify-end">
                <Image
                  src="/images/optimized/microsoft-office/grid2.png"
                  alt="Powerful Productivity Tools"
                  width={1006}
                  height={384}
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="absolute top-0 -left-64 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(0,_255,_255,_0.2)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute top-0 -right-32 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(255,_192,_203,_0.5)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>{" "}
              <div className="absolute -bottom-24 -left-36 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,_214,_255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute bottom-0 left-1/2 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,_214,_255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute bottom-0 right-0 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,_214,_255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
            <div className="col-span-6 grid grid-rows-9 justify-between rounded-xl bg-white">
              <div className="p-6 row-span-2">
                <p
                  className={
                    "font-[500] text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Customizable Templates
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Streamline your tasks with professional templates for
                  documents, presentations, and spreadsheets.
                </p>
              </div>
              <div className="flex justify-end row-span-7">
                <Image
                  src="/images/optimized/microsoft-office/grid3.png"
                  alt="Customizable Templates"
                  width={1008}
                  height={384}
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="col-span-4 grid grid-rows-9 justify-between rounded-xl bg-white">
              <div className="p-6 row-span-2">
                <p
                  className={
                    "font-[500] text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Enhanced Security
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 max-w-[437px] " +
                    dmsansfont
                  }
                >
                  Protect your data with industry-leading security .
                </p>
              </div>
              <div className="row-span-7 flex justify-end">
                <Image
                  src="/images/optimized/microsoft-office/grid4.png"
                  alt="Enhanced Security"
                  width={807}
                  height={387}
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficePlan;
