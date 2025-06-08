import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] " +
            montserratfont
          }
        >
          Domain Registration Made Easy.
        </h2>
        <h3
          className={
            "font-[400] text-base md:text-xl md:leading-[100%] text-[#242424] mt-2 sm:mt-5 " +
            dmsansfont
          }
        >
          Choose the perfect domain name for your business and stand out online!
        </h3>
      </div>
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-1">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          <div className="bg-[#FCFDFD] grid items-end border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/optimized/domains/grid11.png"
                height={216}
                width={390}
                alt="Easy Registration Process"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Easy Registration Process{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 text-center " +
                  dmsansfont
                }
              >
                Register your domain in minutes with our fast, hassle-free
                process to get online quickly.
              </p>
            </div>
          </div>
          <div className="bg-[#FCFDFD] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="flex justify-center items-center">
              <Image
                src="/images/optimized/domains/grid12.png"
                height={274}
                width={450}
                alt="Diverse Domain Extensions"
                className="h-full w-full rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6  " +
                  poppinsfont
                }
              >
                Diverse Domain Extensions{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[330px] pt-2 text-center " +
                  dmsansfont
                }
              >
                Register a domain in Nepal with top extensions like .com, .net,
                and .org
              </p>
            </div>
          </div>
          <div className="bg-[#FCFDFD] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/domains/grid13.png"
                height={206}
                width={426}
                alt="DNS Management Tools"
                className="h-full w-full"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                DNS Management Tools
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[330px] pt-2 text-center " +
                  dmsansfont
                }
              >
                Manage your domain easily with powerful DNS tools: set up MX
                records and CNAMEs
              </p>
            </div>
          </div>
          <div className="xl:col-span-3 bg-[#FCFDFD] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008] grid xl:grid-cols-10">
            <div className="lg:col-span-3 flex flex-col justify-center items-center p-6">
              <div className="flex flex-col text-center sm:text-left">
                <p
                  className={
                    "font-[600] text-lg lg:text-xl leading-8 text-[#0E0E0E] max-w-[275px] " +
                    poppinsfont
                  }
                >
                  Automated Renewal Reminders{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base text-[#393939] max-w-[275px] pt-2 " +
                    dmsansfont
                  }
                >
                  Stay in control with automated renewal reminders & never miss
                  a domain renewal.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col-reverse justify-center items-center">
              <Image
                src="/images/optimized/domains/grid14.png"
                height={477}
                width={957}
                alt="Automated Renewal Reminders"
              />
            </div>
          </div>
        </div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          <div className="bg-[#FCFDFD] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="flex justify-center items-end rounded-t-2xl">
              <Image
                src="/images/optimized/domains/grid15.png"
                height={252}
                width={420}
                alt="Domain Privacy Protection"
                className="h-full w-full"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Domain Privacy Protection{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] max-w-[341px] leading-6 pt-2 text-center " +
                  dmsansfont
                }
              >
                Protect your details with WHOIS privacy to safeguard your domain
                and boost security.
              </p>
            </div>
          </div>
          <div className="bg-[#FCFDFD] grid items-end border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/domains/grid16.png"
                height={336}
                width={500}
                alt="Expert Customer Support"
                className="h-full w-full rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Expert Customer Support{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 pt-2 max-w-[341px] text-center " +
                  dmsansfont
                }
              >
                Get round-the-clock support for any domain issue as we’re always
                here to help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
