import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const benifits = () => {
  return (
    <div className="container  px-4 sm:px-6 md:px-8">
      <div className="text-center">
        <p
          className={
            "font-bold text-3xl md:text-4xl leading-[40px] md:leading-[48.76px] tracking-wide items-center mt-8 " +
            montserratfont
          }
        >
          Benifits of web Hosting
        </p>
        <div
          className={
            "  leading-6 sm:leading-[24px] items-center text-[#707070] mt-8 sm:mt-6 lg:px-36 " +
            poppinsfont
          }
        >
          Maximize your website's efficiency, security, and flexibility with our
          innovative cloud hosting solutions. Designed for optimal performance
          and reliability, tailored to your specific needs.
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 rounded-lg mt-8 sm:mt-12 mb-8 sm:mb-12 container">
        <div className="bg-[#F5E6FF] px-6 sm:px-8 py-20 sm:py-32 rounded-lg">
          <div className="items-center">
            <Image
              src="/images/web-hosting/infinity.svg"
              height={30}
              width={60}
              className="pb-3"
              alt="Infinity Icon"
            />
            <p className={"text-[#3A0A5A] font-medium tracking-wide " + dmsansfont}>
              Focus on growing business
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="bg-[url('/images/web-hosting/tree.svg')] w-[450px] h-[400px] bg-cover ">
            <div className="absolute top-[50px] sm:top-[80px] w-full h-full flex justify-center ">
              <p className={"text-xl text-[#2F4F2F] "+ dmsansfont}>
                Cost-Effective Efficiency
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#FFF9E6] rounded-lg">
          <div className={"font-[500] text-[18px] sm:text-[20px] leading-[22px] sm:leading-[25px] tracking-wide text-[#5A4B00] px-12 sm:px-16 py-10 sm:py-12 "+ dmsansfont}>
            Enhanced Security and Protection
          </div>
          <div className="bg-white ml-6 sm:ml-12 text-start rounded-3xl h-3/5 w-full pl-8 sm:pl-16 flex relative">
            <div className="absolute left-[-24px] sm:left-[-32px] top-5 sm:top-7">
              <Image
                src="/images/web-hosting/security.svg"
                width={83}
                height={83}
                alt="Security Icon"
              />
            </div>
            <div className={"flex flex-col justify-center "+ poppinsfont}>
              <p className=" font-medium leading-4 sm:leading-5 pt-4">
                Secure your e-commerce
              </p>
              <button className="bg-[#0D0D0D] text-[#FFFFFF] font-bold  leading-4 sm:leading-5 items-center py-[10px] sm:py-[14px] px-10 sm:px-12 rounded-lg my-2">
                Activate Now
              </button>
              <p className="  leading-4 sm:leading-5">
                Our Services
              </p>
              <div className=" py-2  leading-4 sm:leading-5">
                <p>✅ SSL Certificate</p>
                <p>✅ Firewall</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative ">
          <div className="w-[440px] h-[400px] bg-[url('/images/web-hosting/laptop.svg')] bg-cover rounded-lg">
            {/* <Image
              src="/images/web-hosting/laptop.svg"
              alt="Laptop"
              width={400}
              height={450}
              className="object-cover "
            /> */}
            <div className="absolute top-[50px] sm:top-[41px] w-full h-full flex justify-center ">
              <div>
                <Image
                  src="/images/web-hosting/sett.svg"
                  height={32}
                  width={32}
                  alt="Settings Icon"
                />
              </div>
              <div className={"text-[#2F4F2F] font-medium text-lg sm:leading-6 items-center tracking-wide pl-4 sm:pl-5 "+ dmsansfont}>
                <span>Optimized </span>
                <span className="text-[#DD5931]">Performance</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 sm:col-span-2 bg-gradient-to-r from-[#B4CCE7] to-[#E4F1FF] grid grid-cols-1 sm:grid-cols-2 rounded-lg">
          <div className={"text-[#000076] font-semibold sm:text-xl leading-5 sm:leading-6 tracking-wide flex justify-center items-center px-10 sm:px-20 py-6 lg:max-w-7"+ dmsansfont}>
            Reliable Uptime. Guarantee.**
          </div>
          <div className="relative">
            <Image
              className="absolute h-[95px] w-[98px] top-16 left-[-20px]"
              src="/images/web-hosting/clock.svg"
              alt="Clock Icon"
              width={81}
              height={85}
            />
            <Image
              src="/images/web-hosting/magnolia.svg"
              alt="Magnolia Icon"
              width={447}
              height={321}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default benifits;
