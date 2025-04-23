import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

export default function CopilotPlan() {
  const primaryColor = "#4969FF";
  const secondaryColor = "#2447e740";

  return (
    <div className="container py-12">
      <div
        className={"flex flex-col items-center justify-center " + dmsansfont}
      >
        <div className="text-center font-montserrat font-[700] text-4xl leading-[50.4px] text-[#242424]">
          <div>
            All <span className="copilot-text-gradient">Copilot</span> plans consist of
          </div>
        </div>
        <div
          className={
            "font-[400] text-base leading-5 text-center pt-3 text-[#393939] " +
            poppinsfont
          }
        >
          Get all these features with our Copilot plans.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <div
          style={{ boxShadow: "0px 0px 40px 3px #F2F2F2" }}
          className="flex flex-col items-start justify-center bg-gradient-to-r from-[#FFFFFFE5] to-[#FFFFFF00] border-[1.1px] border-[#E9E9E9] transition-all duration-300 hover:translate-y-[-5px] ease-in-out px-10 py-5 rounded-2xl"
        >
          <div className="relative">
            <div
              style={{
                backgroundColor: primaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl relative z-[2] flex items-center justify-center"
            >
              <div className="z-[2] block">
                <Image
                  height={35}
                  width={35}
                  className="object-contain"
                  src="/images/copilot/settings.svg"
                  alt="Customizable Dashboards"
                />
              </div>
            </div>
            <div
              style={{
                backgroundColor: secondaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl absolute z-[1] -bottom-3 -right-3"
            ></div>
          </div>
          <div
            className={
              "font-medium text-xl leading-7 text-[#000000] tracking-tighter pt-8 pb-1 capitalize " +
              poppinsfont
            }
          >
            AI-Powered Code Assistance
          </div>
          <div
            className={
              "font-[400] text-[15px] leading-6 tracking-wide text-[#393939] pt-3 pb-4 max-w-[350px] " +
              dmsansfont
            }
          >
            Get real-time AI-powered code completions based on context,
            including English-to-code translation.
          </div>
        </div>

        <div
          style={{ boxShadow: "0px 0px 40px 3px #F2F2F2" }}
          className="flex flex-col items-start justify-center bg-gradient-to-r from-[#FFFFFFE5] to-[#FFFFFF00] border-[1.1px] border-[#E9E9E9] transition-all duration-300 hover:translate-y-[-5px] ease-in-out px-10 py-5 rounded-2xl"
        >
          <div className="relative">
            <div
              style={{
                backgroundColor: primaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl relative z-[2] flex items-center justify-center"
            >
              <div className="z-[2] block">
                <Image
                  height={35}
                  width={35}
                  className="object-contain"
                  src="/images/copilot/backups.svg"
                  alt="Automation Tools"
                />
              </div>
            </div>
            <div
              style={{
                backgroundColor: secondaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl absolute z-[1] -bottom-3 -right-3"
            ></div>
          </div>
          <div
            className={
              "font-medium text-xl leading-7 text-[#000000] tracking-tighter pt-8 pb-1 capitalize " +
              poppinsfont
            }
          >
            Smarter Code Optimization
          </div>
          <div
            className={
              "font-[400] text-[15px] leading-6 tracking-wide text-[#393939] pt-3 pb-4 max-w-[350px] " +
              dmsansfont
            }
          >
            Detect bugs automatically, get optimized suggestions, and perform
            automatic tests.
          </div>
        </div>

        <div
          style={{ boxShadow: "0px 0px 40px 3px #F2F2F2" }}
          className=" md:row-span-2 flex flex-col items-start justify-start bg-gradient-to-r from-[#FFFFFFE5] to-[#FFFFFF00] border-[1.1px] border-[#E9E9E9] transition-all duration-300 hover:translate-y-[-5px] ease-in-out px-10 py-5 rounded-2xl"
        >
          <div className="relative">
            <div
              style={{
                backgroundColor: primaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl relative z-[2] flex items-center justify-center"
            >
              <div className="z-[2] block">
                <Image
                  height={35}
                  width={35}
                  className="object-contain"
                  src="/images/copilot/seamless.svg"
                  alt="Automation Tools"
                />
              </div>
            </div>
            <div
              style={{
                backgroundColor: secondaryColor,
              }}
              className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl absolute z-[1] -bottom-3 -right-3"
            ></div>
          </div>
          <div
            className={
              "font-medium  text-xl leading-7 text-[#000000] tracking-tighter pt-8 pb-1 capitalize " +
              poppinsfont
            }
          >
            Seamless Integration
          </div>
          <div
            className={
              "font-[400] text-[15px] leading-6 tracking-wide text-[#393939] pt-3 pb-4 max-w-[350px] " +
              dmsansfont
            }
          >
            Supports popular IDEs like VS, Version Controls like Github, and
            multiple languages like Python and many more.
          </div>
          <div>
            <Image
              src="/images/copilot/puzzle.png"
              width={363}
              height={324}
              alt=""
            />
          </div>
        </div>

        <div
          style={{ boxShadow: "0px 0px 40px 3px #F2F2F2" }}
          className="md:col-span-2 flex flex-col sm:flex-row justify-between bg-gradient-to-r from-[#FFFFFFE5] to-[#FFFFFF00] border-[1.1px] border-[#E9E9E9] transition-all duration-300 hover:translate-y-[-5px] ease-in-out px-10 py-5 rounded-2xl"
        >
          <div className="flex flex-col items-start justify-center">
            <div className="relative">
              <div
                style={{
                  backgroundColor: primaryColor,
                }}
                className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl relative z-[2] flex items-center justify-center"
              >
                <div className="z-[2] block">
                  <Image
                    height={35}
                    width={35}
                    className="object-contain"
                    src="/images/copilot/cloud.svg"
                    alt="Lead Management"
                  />
                </div>
              </div>
              <div
                style={{
                  backgroundColor: secondaryColor,
                }}
                className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl absolute z-[1] -bottom-3 -right-3"
              ></div>
            </div>
            <div
              className={
                "font-medium text-xl leading-7 text-[#000000] tracking-tighter pt-8 pb-1 capitalize " +
                poppinsfont
              }
            >
              Cloud-Powered & Secure Development
            </div>
            <div
              className={
                "font-[400] text-[15px] leading-6 tracking-wide text-[#393939] pt-3 pb-4 max-w-[350px] " +
                dmsansfont
              }
            >
              Cloud-based AI Model with Enterprise-grade Security and Role-based
              Access Control.
            </div>
          </div>

          <div className="ml-10">
            <div className="flex items-center justify-center h-full w-full">
            <Image
              src="/images/copilot/cloud.png"
              width={317}
              height={188}
              alt="Cloud"
            />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
