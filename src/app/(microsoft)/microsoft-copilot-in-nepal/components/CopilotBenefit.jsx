import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function CopilotBenefits() {
  return (
    <div className="container my-14">
      <div className="text-center">
        <p
          className={
            "font-bold text-3xl md:text-4xl leadin-[49px] tracking-wide  " +
            montserratfont
          }
        >
          Benefits of Copilot
        </p>
        <p
          className={
            "text-[#707070] max-w-[780px] mx-auto text-base leading-6 my-8 " + poppinsfont
          }
        >
          Maximize your website's efficiency, security, and flexibility with our
          innovative web hosting solutions. Designed for optimal performance and
          reliability, tailored to your specific needs.
        </p>
      </div>

      <div
        className={
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 rounded-lg mt-12 text-[#333333] " +
          poppinsfont
        }
      >
        <div className="bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg  text-center">
          <p className="font-[600] leading-8 text-xl tracking-wide text-[#333333] py-8">
            AI-Powered Code Assistance
          </p>
          <div className="flex justify-center items-end ">
            <Image
              src="/images/copilot/ai.png"
              height={260}
              width={317}
              alt="AI-Powered Code Assistance"
            />
          </div>
        </div>

        <div className="bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg  text-center h-full">
          <p className="font-[600] leading-8 text-xl text-[#333333] py-8">
            Automated Error Detection
          </p>
          <div className="flex justify-center items-end  w-full ">
            <Image
              src="/images/copilot/error.png"
              height={298}
              width={390}
              alt="Automated Error Detection"
            />
          </div>
        </div>

        <div className=" bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg  text-center h-full ">
          <p className="font-[600] leading-8 text-xl text-[#333333] py-8">
            Automated Code Reviews & Refactoring
          </p>
          <div className="flex justify-end items-end  ">
            <Image
              src="/images/copilot/review.png"
              height={298}
              width={307}
              alt="Automated Code Reviews & Refactoring"
            />
          </div>
        </div>

        <div className="bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg flex flex-col justify-between text-center h-auto ">
          <div>
            <p className="font-[600] leading-8 text-xl text-[#333333] py-8">
              Seamless IDE Integration
            </p>
          </div>
          <div className="flex justify-end items-end h-full">
            <Image
              src="/images/copilot/ide.png"
              height={298}
              width={377}
              alt="Seamless IDE Integration"
            />
          </div>
        </div>

        <div className="bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg flex flex-col justify-between  text-center">
          <p className="font-[600] leading-8 text-xl text-[#333333] py-8">
            Natural Language Coding
          </p>
          <div className="flex justify-start items-end ">
            <Image
              src="/images/copilot/nlp.png"
              height={296}
              width={360}
              alt="Natural Language Coding"
            />
          </div>
        </div>

        <div className="bg-white shadow-[0px_8px_24px_0px_#1D60F229] rounded-lg flex flex-col justify-between  text-center">
          <p className="font-[600] leading-8 text-xl text-[#333333] py-8">
            Boosted Collaboration
          </p>
          <div className="flex justify-center items-center ">
            <Image
              src="/images/copilot/collab.png"
              height={300}
              width={360}
              alt="Boosted Collaboration"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CopilotBenefits;
