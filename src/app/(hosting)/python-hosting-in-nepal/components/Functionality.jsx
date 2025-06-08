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
          All <span className="text-[#FFC33F]">Python</span>{" "}
          <span className="text-[#5397F5]">Hosting</span> plan consists of
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base md:text-xl leading-6 sm:leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          Customized specifically for developers to take on any project you want
          to tackle.
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-2 bg-[#FFC33F] rounded-2xl flex flex-col">
          <div className="flex flex-col justify-center items-center h-full">
            <Image
              src="/images/optimized/python/grid1.png"
              height={300}
              width={430}
              alt="Multiple Python Versions"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col text-white justify-end h-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
                }
              >
                Multiple Python Versions
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-6 pt-2 md:max-w-[350px] " +
                  dmsansfont
                }
              >
                Seamlessly transfer your existing website to our platform at no
                extra cost for a hassle-free transition.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-gradient-to-br from-[#53B4F5] to-[#8385FF] rounded-2xl p-6 flex flex-col lg:flex-row gap-12">
          <div className="flex justify-end items-center w-fit ">
            <div>
              <Image
                src="/images/optimized/python/grid2.png"
                height={246}
                width={470}
                alt="One-Click Application Deployment"
                className="rounded-b-2xl"
              />
            </div>
          </div>
          <div className="flex flex-col lg:items-end justify-start lg:justify-center h-full">
            <div className="flex flex-col justify-center h-full text-white sm:max-w-[300px]">
              <p
                className={
                  "font-[600] text-lg md:text-[20px] lg:text-[40px] leading-[100%] " +
                  poppinsfont
                }
              >
                One-Click Application Deployment
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-6 pt-2 " + dmsansfont
                }
              >
                Simplify the process of launching Python applications without
                any hassle of jumping through hoops.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#5397F5] rounded-2xl flex flex-col md:flex-row justify-between px-6">
          {" "}
          <div className="flex flex-col justify-center text-white py-6">
            <p
              className={
                "font-[600] text-lg md:text-[20px] lg:text-[40px] max-w-[300px] leading-[100%] " +
                poppinsfont
              }
            >
              Free Migration
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base leading-6 sm:max-w-[300px] pt-2 " +
                dmsansfont
              }
            >
              Assistance with migrating your existing website or application to
              Nest Nepal's VPS hosting
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="/images/optimized/python/grid3.png"
              height={285}
              width={420}
              alt="Free Migration"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#FFC33F] rounded-2xl flex flex-col">
          {" "}
          <div className="flex justify-center items-center h-full">
            <Image
              src="/images/optimized/python/grid4.png"
              height={131}
              width={550}
              alt="Free SSL Certificate"
            />
          </div>
          <div className="p-6 flex flex-col text-white">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 " + poppinsfont
              }
            >
              Free SSL Certificate
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base leading-6 sm:max-w-[350px] pt-2 " +
                dmsansfont
              }
            >
              Seamlessly transfer your existing website to our platform at no
              extra cost for a hassle-free transition.
            </p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#FFC33F] rounded-2xl flex flex-col">
          {" "}
          <div className="flex justify-center items-center w-full">
            <Image
              src="/images/optimized/python/newgrid6.png"
              height={300}
              width={450}
              alt="24/7 Network Security"
            />
          </div>
          <div className="flex flex-col justify-center h-full p-6">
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
                  "font-[300] text-sm sm:text-base text-[#FFFFFF] leading-6 pt-2 md:max-w-[370px] " +
                  dmsansfont
                }
              >
                Nest Nepal's easy upgrade option offers seamless, user-friendly
                enhancements for a better living experience.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#5397F5] rounded-2xl flex flex-col lg:flex-row justify-between">
          {" "}
          <div className="p-6">
            <div className="flex flex-col justify-center h-full text-white">
              <p
                className={
                  "font-[600] text-lg md:text-[20px] lg:text-[40px] leading-[100%]  " +
                  poppinsfont
                }
              >
                Git Access
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base pt-2 max-w-[350px] " +
                  dmsansfont
                }
              >
                Seamlessly transfer your existing website to our platform at no
                extra cost for a hassle-free transition.
              </p>
            </div>
          </div>
          <div className="flex justify-end items-center">
            <Image
              src="/images/optimized/python/grid5.png"
              height={389}
              width={500}
              alt="Git Access"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
