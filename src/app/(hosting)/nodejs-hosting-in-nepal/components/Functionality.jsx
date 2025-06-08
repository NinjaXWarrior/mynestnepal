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
          What’s so great about our Node.js Hosting Plans?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-xl leading-6 sm:leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          Enjoy these features with our scalable Node.js hosting plans.
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-4 bg-[#467E49] rounded-2xl flex justify-between flex-col lg:flex-row md:p-6 p-8">
          <div className="flex items-center justify-center pb-4 md:pb-0">
            <Image
              src="/images/optimized/nodejs/grid1.png"
              height={285}
              width={500}
              alt="Daily-Automated Backups."
            />
          </div>
          <div className="flex flex-col justify-center text-white">
            <p
              className={
                "font-[600] text-lg md:text-[20px] lg:text-[40px] max-w-[350px] leading-[100%] " +
                poppinsfont
              }
            >
              Daily-Automated Backups.
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base leading-6 sm:max-w-[266px] pt-2 " +
                dmsansfont
              }
            >
              Daily automated backups to guarantee data security, providing
              peace of mind for seamless recovery.
            </p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-gradient-to-br from-[#5B915E] to-[#3A733D] rounded-2xl flex flex-col justify-between p-6">
          <div className="flex flex-col text-white">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
              }
            >
              24/7 Support
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base leading-6 sm:max-w-[350px] pt-2 " +
                dmsansfont
              }
            >
              Ensuring 24/7 availability for robust productivity and
              uninterrupted connectivity in your home.
            </p>
          </div>
          <div className="flex justify-center items-center pt-4 md:pt-0">
            <Image
              src="/images/optimized/nodejs/newgrid2.png"
              height={131}
              width={370}
              alt="24/7 Support"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#384139] rounded-2xl flex flex-col justify-between">
          {" "}
          <div className="flex flex-col text-white p-6 ">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
              }
            >
              Git Access
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base leading-6 sm:max-w-[350px] pt-2 " +
                dmsansfont
              }
            >
              Ease the process of work collaboration and version control by
              managing your codebase with Git access features.
            </p>
          </div>
          <div className="flex justify-end items-end h-full pt-4 md:pt-0">
            <Image
              src="/images/optimized/nodejs/newgrid3.png"
              height={131}
              width={410}
              alt="Git Access"
            />
          </div>
        </div>
        <div className="lg:col-span-4 bg-gradient-to-br from-[#3B753E] via-[#4F834F] to-[#5C915F] rounded-2xl flex flex-col lg:flex-row justify-between">
          {" "}
          <div className="py-6 pl-6 pr-6 lg:pr-0">
            <div className="flex flex-col justify-center h-full lg:pb-6 text-white">
              <p
                className={
                  "font-[600] text-lg md:text-[20px] lg:text-[40px] leading-[100%]  " +
                  poppinsfont
                }
              >
                Free SSL Certificate
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base pt-2 md:max-w-[290px] " +
                  dmsansfont
                }
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
          </div>
          <div className="flex justify-end items-end pt-6">
            <Image
              src="/images/optimized/nodejs/grid4.png"
              height={389}
              width={750}
              alt="Free SSL Certificate"
            />
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#447C47] rounded-2xl flex flex-col lg:flex-row justify-between px-6">
          {" "}
          <div className="py-6">
            <div className="flex flex-col justify-center h-full lg:pb-6 text-white">
              <p
                className={
                  "font-[600] text-lg md:text-[20px] lg:text-[40px] leading-[100%]  " +
                  poppinsfont
                }
              >
                Free Migration
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base  pt-2 md:max-w-[300px] " +
                  dmsansfont
                }
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
          </div>
          <div className="flex justify-end items-end">
            <Image
              src="/images/optimized/nodejs/grid5.png"
              height={389}
              width={390}
              alt="Free Migration"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-gradient-to-br from-[#5D9260] to-[#38723B] rounded-2xl flex flex-col justify-between p-6">
          {" "}
          <div className="flex justify-center">
            <Image
              src="/images/optimized/nodejs/newgrid6.png"
              height={289}
              width={400}
              alt="NVMe Storage"
            />
          </div>
          <div className="">
            <div className="flex flex-col justify-center h-full text-white pt-4 md:pt-0">
              <p
                className={
                  "font-[600] text-lg md:text-xl leading-[100%]  " + poppinsfont
                }
              >
                NVMe Storage
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base pt-2 md:max-w-[340px] " +
                  dmsansfont
                }
              >
                Enjoy lightning-fast performance and data retrieval for your
                apps with NVMe-powered infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
