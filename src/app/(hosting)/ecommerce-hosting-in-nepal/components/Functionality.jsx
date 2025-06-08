import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { deepStrictEqual } from "assert";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] sm:leading-[44px] " +
            montserratfont
          }
        >
          All <span className="text-[#3759F7]">eCommerce Hosting</span> plans
          consist of
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-xl leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          Get all these features with our eCommerce hosting plans.
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-6 bg-gradient-to-r from-[#E2EBFF80] to-[#F0F4FF66] flex flex-col lg:flex-row justify-between rounded-2xl">
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                poppinsfont
              }
            >
              Scalable Storage and Bandwidth{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#091329CC] leading-6 max-w-xs pt-2 " +
                dmsansfont
              }
            >
              Easily handle traffic spikes and grow your business without
              downtime
            </p>
          </div>
          <div className="flex py-2">
            <Image
              src="/images/optimized/ecom-hosting/grid1.png"
              height={486}
              width={851}
              alt="Scalable Storage and Bandwidth"
            />
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#F9F9F9] rounded-2xl">
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                poppinsfont
              }
            >
              Fast Loading Speeds{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#091329CC] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Optimized server performance for quick page load times, enhancing
              user experience
            </p>
          </div>
          <div className="flex w-full justify-end items-end">
            <Image
              src="/images/optimized/ecom-hosting/grid2.png"
              height={263}
              width={903}
              alt="Fast Loading Speeds"
              className="rorounded-b-2xl"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#F4F0EA] rounded-2xl">
          {" "}
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                poppinsfont
              }
            >
              24/7 Customer Support{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#091329CC] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Round-the-clock customer support to address any technical issues
              or concerns promptly.
            </p>
          </div>
          <div className="flex pl-6">
            <Image
              src="/images/optimized/ecom-hosting/grid3.png"
              height={312}
              width={447}
              alt="24/7 Customer Support"
              className="rounded-b-2xl"
            />
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#D7F7D0] rounded-2xl">
          {" "}
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                poppinsfont
              }
            >
              Daily backups{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#091329CC] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Nest Nepal's daily automated backups guarantee data security,
              providing peace of mind for seamless recovery.
            </p>
          </div>
          <div className="flex md:px-6">
            <Image
              src="/images/optimized/ecom-hosting/grid4.png"
              height={312}
              width={447}
              alt="Daily backups"
            />
          </div>
        </div>
        <div className="lg:col-span-4 sm:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-8">
          <div className="bg-[#F9F9F9] rounded-2xl flex flex-col lg:flex-row p-6 gap-12">
            <div className="flex justify-center items-center">
              <Image
                src="/images/optimized/ecom-hosting/newgrid5.png"
                height={156}
                width={120}
                alt="image1"
                className="object-contain"
              />
            </div>{" "}
            <div className="flex flex-col justify-center w-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                  poppinsfont
                }
              >
                Advanced Security{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#091329CC] max-w-lg leading-6 pt-2 " +
                  dmsansfont
                }
              >
                Security measures including SSL certificates, firewalls, and
                backups to protect sensitive customer data.
              </p>
            </div>
          </div>
          <div className="bg-[#F9F9F9] rounded-2xl flex flex-col-reverse lg:flex-row p-6 gap-8">
            <div className="flex flex-col justify-center w-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#091329] leading-6 " +
                  poppinsfont
                }
              >
                99% Uptime Guaranteed{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#091329CC] max-w-lg leading-6 pt-2 " +
                  dmsansfont
                }
              >
                Reliable hosting infrastructure with a high uptime guarantee.
              </p>
            </div>
            <div className="flex w-full justify-center items-center">
              <Image
                src="/images/optimized/ecom-hosting/grid6.png"
                height={156}
                width={150}
                alt="99% Uptime Guaranteed"
                className="object-contain"
              />
            </div>{" "}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Functionality;
