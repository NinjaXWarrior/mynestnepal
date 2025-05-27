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
            "font-[700] text-3xl md:text-4xl lg:text-[40px] leading-[44px] lg:leading-[50.4px] text-[#242424] " +
            montserratfont
          }
        >
          What’s so great about our Node.js Hosting Plans?
        </h2>
        <h3
          className={
            "font-[400] text-base sm:text-xl leading-6 sm:leading-[100%] text-[#242424] mt-5 " +
            dmsansfont
          }
        >
          Enjoy these features with our scalable Node.js hosting plans.
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-4 bg-[#749D76] rounded-2xl flex justify-between flex-col lg:flex-row md:p-6 p-8">
          <div className="flex items-center justify-center pb-4 md:pb-0">
            <Image
              src="/images/optimized/nodejs/grid1.png"
              height={285}
              width={500}
              alt="image3"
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
                "font-[300] text-base leading-6 sm:max-w-[266px] pt-2 " +
                dmsansfont
              }
            >
              Assistance with migrating your existing website or application to
              Nest Nepal's Tomcat hosting
            </p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#5D9260] rounded-2xl flex flex-col justify-between p-6">
          <div className="flex flex-col text-white">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
              }
            >
              NVMe Storage
            </p>
            <p
              className={
                "font-[300] text-base leading-6 sm:max-w-[350px] pt-2 " +
                dmsansfont
              }
            >
              Nest Nepal's easy upgrade option offers seamless, user-friendly
              enhancements for a better living experience.
            </p>
          </div>
          <div className="flex justify-start items-end pt-4 md:pt-0">
            <Image
              src="/images/optimized/nodejs/grid2.png"
              height={131}
              width={370}
              alt="image4"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#5D9260] rounded-2xl flex flex-col p-6 justify-between">
          {" "}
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
                "font-[300] text-base leading-6 sm:max-w-[350px] pt-2 " +
                dmsansfont
              }
            >
              Seamlessly transfer your existing website to our platform at no
              extra cost for a hassle-free transition.
            </p>
          </div>
          <div className="flex justify-center items-end h-full pt-4 md:pt-0">
            <Image
              src="/images/optimized/nodejs/grid3.png"
              height={131}
              width={410}
              alt="image4"
            />
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#5D9260] rounded-2xl flex flex-col lg:flex-row justify-between">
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
                  "font-[300] text-base pt-2 md:max-w-[290px] " + dmsansfont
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
              alt="image6"
            />
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#749D76] rounded-2xl flex flex-col lg:flex-row justify-between px-6">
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
                  "font-[300] text-base  pt-2 md:max-w-[300px] " + dmsansfont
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
              alt="image6"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#5D9260] rounded-2xl flex flex-col justify-between p-6">
          {" "}
          <div className="flex justify-center">
            <Image
              src="/images/optimized/nodejs/grid6.png"
              height={289}
              width={250}
              alt="image6"
            />
          </div>
          <div className="">
            <div className="flex flex-col justify-center h-full text-white">
              <p
                className={
                  "font-[600] text-lg md:text-xl leading-[100%]  " + poppinsfont
                }
              >
                Git Access
              </p>
              <p
                className={
                  "font-[300] text-base  pt-2 md:max-w-[340px] " + dmsansfont
                }
              >
                Seamlessly transfer your existing website to our platform at no
                extra cost for a hassle-free transition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
