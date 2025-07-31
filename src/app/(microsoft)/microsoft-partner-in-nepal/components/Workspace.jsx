import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";

function Workspace() {
  return (
    <div className="my-12">
      <section className="container flex lg:w-full my-24">
        <div className="flex flex-col lg:flex-row justify-around gap-6 items-center w-full">
          <div className="order-1 md:order-0 left-text lg:w-[50%] flex flex-col justify-center items-start lg:me-10 xl:me-0">
            {/* <div
              className={cn(
                "font-[500] text-base sm:text-[18px] ps-0.5 text-left w-full text-[#EB3C00]",
                poppinsfont
              )}
            >
              Office LTSC
            </div> */}
            <h3
              className={
                "title text-[22px] sm:text-4xl font-[700] sm:font-bold text-left sm:!leading-[44px] md:!leading-[52px] mt-2 " +
                poppinsfont
              }
            >
              Offline Productivity and Maximum Control With{" "}
              <span className="text-[#EB3C00]">Office LTSC</span> in Nepal
            </h3>
            <div
              className={
                "des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#424B57] mt-3 sm:mt-5 " +
                dmsansfont
              }
            >
              As an authorized Microsoft Partner in Nepal, we provide access to
              Office LTSC, a safe, one-time-purchase Office suite perfect for
              companies requiring offline functionality, stability, and control.
            </div>
            <div className=" text-[14px] sm:text-[16px] mt-4 sm:mt-8 pl-4">
              <div className="mt-6 first:mt-0">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Use Office apps without internet after activation, ideal for
                    secure and disconnected environments.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    5+ years of support with no feature updates for a
                    consistent, disruption-free experience.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Designed for regulated sectors needing data control and
                    strict software predictability.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Own Office LTSC outright with a perpetual license and no
                    recurring fees.
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-center justify-start w-full">
              {/* <Link
                href="https://nestnepal.com/microsoft-office-ltsc/#plans"
                role="button"
                tabIndex={0}
                aria-label="Check Plans"
                className={
                  "bg-[#EB3C00] text-white mt-4 sm:mt-8 rounded-md px-8 py-3 hover:scale-[1.03] text-[16px] transition duration-500 flex font-[500] items-center justify-center " +
                  montserratfont
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Plans
              </Link> */}
              <Button
                role="button"
                href="/microsoft-office-ltsc/#plans"
                aria-label="Navigate to Microsoft Office ltsc"
                className="bg-[#EB3C00] text-white mt-4 sm:mt-8"
                target="_blank"
              >
                Check Plans
              </Button>
            </div>
          </div>
          <div className="order-0 md:order-1 right-image rounded-[2px] relative">
            <Image
              width={700}
              height={700}
              src="/images/optimized/microsoft-partner/leftright.png"
              className="rounded-[2px]"
              alt="Offline Productivity and Maximum Control"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="container flex lg:w-full my-24">
        <div className="flex flex-col lg:flex-row justify-around gap-6 lg:items-left items-center w-full">
          <div className="right-image rounded-[2px] relative">
            <Image
              width={700}
              height={700}
              src="/images/optimized/microsoft-partner/rightleft.png"
              className="rounded-[2px]"
              alt="Unlock Intelligent Productivity"
              loading="lazy"
            />
          </div>
          <div className="mt-6 lg:mt-0 lg:ms-10 xl:ms-10 left-text lg:w-[50%] flex flex-col justify-center items-start">
            {/* <div
              className={cn(
                "font-[500] text-base sm:text-[18px] ps-0.5 text-left w-full bg-gradient-to-r from-[#A94ADC] to-[#1273E1] text-transparent bg-clip-text",
                poppinsfont
              )}
            >
              Microsoft Copilot
            </div> */}
            <h3
              className={
                "title text-[22px] sm:text-4xl font-[700] sm:font-bold text-left sm:!leading-[44px] md:!leading-[52px] mt-2 " +
                poppinsfont
              }
            >
              Unlock Intelligent Productivity with{" "}
              <span className="bg-gradient-to-r from-[#A94ADC] to-[#1273E1] text-transparent bg-clip-text">
                Microsoft Copilot
              </span>{" "}
              in Nepal
            </h3>
            <div
              className={
                "des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#424B57] mt-3 sm:mt-5 " +
                dmsansfont
              }
            >
              As a reputable Microsoft partner in Nepal, we present Microsoft
              Copilot, an intelligent assistant built right into Microsoft 365
              apps that will boost your team's creativity, automate tasks, &
              make work smarter.
            </div>
            <div className="text-[14px] sm:text-[16px] mt-8 pl-4">
              <div className="mt-6 first:mt-0">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Bring GPT-powered intelligence into your everyday Microsoft
                    365 apps.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Automate routine tasks and streamline workflows with AI
                    assistance.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Generate content, analyze data, and ideate faster with
                    Copilot in Word, Excel, and more.
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <ul>
                  <li
                    className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                  >
                    Let Copilot handle the busywork while you stay focused on
                    strategy and impact.
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-center justify-start w-full">
              {/* <Link
                href="https://nestnepal.com/microsoft-copilot-in-nepal/#plans"
                role="button"
                tabIndex={0}
                aria-label="Check Plans"
                className={
                  "bg-gradient-to-r from-[#1273E1] to-[#A94ADC] text-white mt-4 sm:mt-8 rounded-md px-8 py-3 hover:scale-[1.03] text-[16px] transition duration-500 flex font-[500] items-center justify-center " +
                  montserratfont
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Plans
              </Link> */}
              <Button
                role="button"
                href="/microsoft-copilot-in-nepal/#plans"
                aria-label="Navigate to Microsoft 365"
                className="bg-gradient-to-r from-[#1273E1] to-[#A94ADC] text-white mt-4 sm:mt-8"
                target="_blank"
              >
                Check Plans
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Workspace;
