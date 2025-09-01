import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Services = () => {
  return (
    <div className="relative my-8 md:my-12" id="services">
      <div className="container">
        <p
          className={
            "font-[600] text-base bg-[linear-gradient(90deg,_#90C6F0_7.94%,_#0067B8_100%)] text-transparent bg-clip-text text-center " +
            poppinsfont
          }
        >
          Our Features
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pt-2 pb-8">
          <h2
            className={
              "font-[700] text-[22px] sm:text-2xl lg:text-[44px] md:leading-[44px] lg:leading-[50px] text-[#12141D] text-center " +
              montserratfont
            }
          >
            What Services do we provide?{" "}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <div className="md:col-span-3 bg-gradient-to-br from-[#ECF7FF] to-[#E2E2FF]  flex flex-col justify-between rounded-2xl">
            <div className="p-6">
              <Image
                src={"/images/optimized/microsoft-partner/microsoft-office.png"}
                alt="Microsoft Office"
                width={70}
                height={70}
              />
              <p
                className={
                  "font-[700] text-[18px] sm:text-2xl lg:text-4xl leading-[44px] lg:leading-[100%] bg-gradient-to-r from-[#2567ED] via-[#7767BC] to-[#2F71C9] text-transparent bg-clip-text pt-4 " +
                  poppinsfont
                }
              >
                Microsoft Office 365{" "}
              </p>
              <p
                className={
                  "text-sm md:text-lg leading-6 lg:leading-7 text-[#404040] max-w-[600px] mt-2 " +
                  dmsansfont
                }
              >
                Microsoft 365 is an all-in-one productivity suite that combines
                Word, Excel, PowerPoint, Outlook, Teams, OneDrive, and more into
                a unified experience.
              </p>
            </div>
            <div>
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-office-bottom.png"
                }
                alt="Microsoft Office Bottom"
                width={900}
                height={455}
                className="rounded-b-2xl"
              />
            </div>
          </div>{" "}
          <div className="md:col-span-3 bg-[#CEE6FF] flex flex-col justify-between rounded-2xl">
            <div className="p-6">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-defender.png"
                }
                alt="Microsoft Defender"
                width={70}
                height={70}
              />
              <p
                className={
                  "font-[700] text-[18px] sm:text-2xl lg:text-4xl leading-[44px] lg:leading-[100%] text-[#0370C8] pt-4 " +
                  poppinsfont
                }
              >
                Microsoft Defender{" "}
              </p>
              <p
                className={
                  "text-sm md:text-lg leading-6 lg:leading-7 text-[#404040] max-w-[600px] mt-2 " +
                  dmsansfont
                }
              >
                Office LTSC (Long-Term Servicing Channel) is the offline version
                of Microsoft Office, ideal for organizations that need a stable,
                unchanging software environment
              </p>
            </div>
            <div className="flex justify-center items-center">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-defender-bottom.png"
                }
                alt="Microsoft Defender Bottom"
                width={650}
                height={455}
                className="rounded-b-2xl"
              />
            </div>
          </div>
          <div className="md:col-span-2 bg-[#FFF5C6] rounded-2xl">
            <div className="px-6 pt-6">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-power-bi.png"
                }
                alt="Microsoft Power BI"
                width={70}
                height={70}
              />
              <p
                className={
                  "font-[700] text-[18px] sm:text-2xl lg:text-4xl leading-[44px] lg:leading-[100%] text-[#EFC535] pt-4 " +
                  poppinsfont
                }
              >
                Power BI{" "}
              </p>
            </div>
            <div className="">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-power-bi-bottom.png"
                }
                alt="Microsoft Power BI Bottom"
                width={350}
                height={455}
                className="rounded-b-2xl"
              />
            </div>
          </div>
          <div className="md:col-span-2 bg-gradient-to-b from-[#FEEEEE] via-[#FEEEEE] to-[#FDF6E3] rounded-2xl p-6 flex flex-col justify-between">
            <div className="">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-copilot.png"
                }
                alt="Microsoft Copilot"
                width={70}
                height={70}
              />
              <p
                className={
                  "font-[700] text-[18px] sm:text-2xl lg:text-4xl leading-[44px] lg:leading-[100%]  bg-gradient-to-r from-[#2567ED] via-[#7767BC] to-[#2F71C9] text-transparent bg-clip-text pt-4 " +
                  poppinsfont
                }
              >
                Microsoft Copilot{" "}
              </p>
            </div>
            <div className="">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-copilot-bottom.png"
                }
                alt="Microsoft Copilot Bottom"
                width={390}
                height={455}
                className="rounded-b-2xl"
              />
            </div>
          </div>
          <div className="md:col-span-2 bg-[#FFF0EB] rounded-2xl p-6 flex flex-col justify-between">
            <div className="">
              <Image
                src={"/images/optimized/microsoft-partner/microsoft-ltsc.png"}
                alt="Microsoft LTSC"
                width={70}
                height={70}
              />
              <p
                className={
                  "font-[700] text-[18px] sm:text-2xl lg:text-4xl leading-[44px] lg:leading-[100%] text-[#EB3C00] pt-4 " +
                  poppinsfont
                }
              >
                Office LTSC 2024{" "}
              </p>
            </div>
            <div className="flex justify-center items-center">
              <Image
                src={
                  "/images/optimized/microsoft-partner/microsoft-ltsc-bottom.png"
                }
                alt="Microsoft LTSC Bottom"
                width={390}
                height={455}
                className="rounded-b-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
