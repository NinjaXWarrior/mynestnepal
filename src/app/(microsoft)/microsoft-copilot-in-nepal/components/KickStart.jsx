import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const KickStart = () => {
  return (
    <div className="relative my-12">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pb-12">
          <h2
            className={
              "font-bold text-[22px] sm:text-3xl lg:text-4xl sm:leading-[44px] lg:leading-[50px] text-[#242424] text-center max-w-3xl " +
              montserratfont
            }
          >
            Supercharge your Workflow with AI
          </h2>
          <h3
            className={
              "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] " +
              poppinsfont
            }
          >
            Get all these features & more with our Microsoft Copilot plan
          </h3>
        </div>
        <div className="grid gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 ">
            <div className="col-span-6 flex flex-col justify-between rounded-xl bg-white">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Seamless Integration with Developer Tools
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Supports popular IDEs like VS, Version control like Github,
                  multiple languages like Python, and many more.
                </p>
              </div>
              <div className="max-h-[400px]">
                <Image
                  src="/images/optimized/copilot/grid1.png"
                  alt="Seamless Integration with Developer Tools"
                  width={1000}
                  height={1000}
                  className="max-h-[400px] object-cover rounded-b-xl"
                />
              </div>
              <div className="absolute top-0 left-0 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(233,_150,_226,_0.4)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute top-0 right-10 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(233,_150,_226,_0.4)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute bottom-0 left-0 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,214,255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute bottom-0 left-1/2 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,214,255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
              <div className="absolute bottom-0 right-0 h-[878px] w-[878px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(212,214,255,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded-xl bg-white">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Smarter Debugging and Code Optimization{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Detect bugs automatically and perform automatic tests.
                </p>
              </div>
              <div className="bg-[linear-gradient(300.73deg,_#FFEEF1_0%,_#E7DEFF_100%)] rounded-b-xl flex justify-center max-h-[400px]">
                <Image
                  src="/images/optimized/copilot/gridof2.png"
                  alt="Smarter Debugging and Code Optimization"
                  width={440}
                  height={500}
                  className="object-cover max-h-[400px] rounded-b-xl"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
            <div className="col-span-4 flex flex-col justify-between rounded-xl bg-white">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  Cloud-powered & Secure Development{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 max-w-[437px] " +
                    dmsansfont
                  }
                >
                  Cloud-based AI Model with Enterprise-grade Security and
                  Role-based Access Control.{" "}
                </p>
              </div>
              <div className="max-h-[400px]">
                <Image
                  src="/images/optimized/copilot/azuregrid3.png"
                  alt="Cloud-powered & Secure Development"
                  width={1000}
                  height={1000}
                  className="max-h-[400px] rounded-b-2xl"
                />
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-between rounded-xl bg-white">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg sm:text-xl text-black " + poppinsfont
                  }
                >
                  AI-Powered Code Assistance{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Real-time AI-powered code completions based on context,
                  including English-to-code translation.{" "}
                </p>
              </div>
              <div className="bg-[linear-gradient(237.09deg,_#9FE4FF_0%,_#E9AEFC_95.06%)] max-h-[400px] flex items-end justify-end rounded-b-xl">
                <Image
                  src="/images/optimized/copilot/robothand.png"
                  alt="AI-Powered Code Assistance"
                  width={600}
                  height={250}
                  className="max-h-[400px] rounded-b-xl"
                />
              </div>
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KickStart;
