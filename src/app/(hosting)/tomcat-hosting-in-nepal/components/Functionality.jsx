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
          All <span className="text-[#E4BB24]">Tomcat Hosting</span> plan
          consists of
        </h2>
        <h3
          className={
            "font-[400] text:base leading-6 sm:text-xl md:leading-[100%] text-[#242424] mt-5 " +
            dmsansfont
          }
        >
          Flexible and scalable features to power your
          project, regardless of size or complexity.
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-2 bg-[#5397F5] rounded-2xl lg:flex-row justify-between items-center">
          <div className="flex flex-col justify-center items-center">
            <Image
              src="/images/optimized/tomcat/grid1.png"
              height={300}
              width={550}
              alt="image1"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col text-white">
              <p
                className={
                  "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
                }
              >
                Installation of 150+ apps.
              </p>
              <p
                className={"font-[300] text-base leading-6 pt-2 " + dmsansfont}
              >
                Nest Nepal simplifies with a 1-click install, offering over 150
                free apps for instant functionality. offering over 150 free apps
                for instant functionality.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#FFC33F] rounded-2xl p-6 flex flex-col lg:flex-row relative gap-8 overflow-hidden">
          <div className="flex justify-end items-center w-fit z-[3] ">
            <div>
              <Image
                src="/images/optimized/tomcat/newgrid2.png"
                height={246}
                width={500}
                alt="image2"
                className="rounded-b-2xl"
              />
            </div>
          </div>
          <div className="hidden xl:block absolute right-0 -bottom-16 z-[2] ">
            <Image
              src="/images/optimized/tomcat/grid2bg.png"
              height={246}
              width={510}
              alt="image2"
              className="min-w-[570px]"
            />
          </div>
          <div className="flex flex-col lg:items-end justify-start lg:justify-center h-full z-[3]">
            <div className="flex flex-col lg:p-0 lg:pb-6 justify-center h-full text-white sm:max-w-[300px]">
              <p
                className={
                  "font-[600] text-lg md:text-[20px] lg:text-[40px] leading-[100%] " +
                  poppinsfont
                }
              >
                Light-Speed Network Server
              </p>
              <p
                className={"font-[300] text-base leading-6 pt-2 " + dmsansfont}
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#FFC33F] rounded-2xl flex justify-between flex-col lg:flex-row p-6 ">
          {" "}
          <div className="flex items-center justify-center">
            <Image
              src="/images/optimized/tomcat/grid3.png"
              height={285}
              width={500}
              alt="image3"
            />
          </div>
          <div className="flex flex-col justify-center text-white">
            <p
              className={
                "font-[600] text-lg md:text-[20px] lg:text-[40px] max-w-[300px] leading-[100%] " +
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
        <div className="lg:col-span-2 bg-gradient-to-b from-[#8486FF] to-[#7EC7FF] rounded-2xl flex flex-col">
          {" "}
          <div className="p-6 flex flex-col text-white">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
              }
            >
              Easy Uprgrade Option.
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
          <div className="flex justify-center items-center h-full">
            <Image
              src="/images/optimized/tomcat/grid4.png"
              height={131}
              width={500}
              alt="image4"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#00B67A] rounded-2xl flex flex-col">
          {" "}
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/tomcat/grid5.png"
              height={300}
              width={400}
              alt="image5"
            />
          </div>
          <div className="flex flex-col justify-center lg:items-center h-full  p-6">
            <div>
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#FFFFFF] leading-6 " +
                  poppinsfont
                }
              >
                24/7 Network Security
              </p>
              <p
                className={
                  "font-[300] text-base text-[#FFFFFF] leading-6 pt-2 " +
                  dmsansfont
                }
              >
                Nest Nepal's easy upgrade option offers seamless, user-friendly
                enhancements for a better living experience.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#FFC33F] rounded-2xl flex flex-col lg:flex-row justify-between">
          {" "}
          <div className="p-6">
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
                className={"font-[300] text-base  pt-2 max-w-sm " + dmsansfont}
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's Tomcat hosting
              </p>
            </div>
          </div>
          <div className="flex justify-end items-end">
            <Image
              src="/images/optimized/tomcat/grid6.png"
              height={389}
              width={891}
              alt="image6"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
