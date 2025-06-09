//international VPS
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
          All International VPS plan consists of
        </h2>
        <h3
          className={
            "font-[400] sm:text-xl text-sm sm:leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          All of our International VPS Hosting plans have the following
          features.
        </h3>
      </div>
      <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-2 bg-[#F9F9FA] rounded-2xl flex flex-col justify-between">
          <div className="flex justify-center items-center rounded-t-2xl h-full">
            <Image
              src="/images/optimized/international-vps/grid1.png"
              height={216}
              width={250}
              alt="VPS Management Interface"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#242424] leading-6 lg:text-center " +
                  poppinsfont
                }
              >
                Global Data Centers
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#242424] leading-6 max-w-md pt-2 lg:text-center " +
                  dmsansfont
                }
              >
                Deploy your VPS in strategically located data centers across
                Europe, the USA, and Asia
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#F3F3FF] rounded-2xl flex flex-col justify-between">
          <div className="flex justify-center items-center rounded-t-2xl h-full">
            <Image
              src="/images/optimized/international-vps/grid2.png"
              height={216}
              width={380}
              alt="Resources"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col lg:items-center justify-end">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#242424] leading-6 lg:text-center " +
                  poppinsfont
                }
              >
                Resources
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#242424] leading-6 max-w-md pt-2 lg:text-center " +
                  dmsansfont
                }
              >
                VPS hosting allocates exclusive resources like RAM, CPU, and
                storage to your virtual server.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 lg:row-span-2 bg-[#FAFAFA] rounded-2xl flex flex-col justify-between">
          <div className="flex justify-center items-center rounded-t-2xl h-full">
            <Image
              src="/images/optimized/international-vps/grid3.png"
              height={216}
              width={500}
              alt="Root Access"
              className="rounded-t-2xl"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col lg:items-center justify-end">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#242424] leading-6 lg:text-center " +
                  poppinsfont
                }
              >
                Root Access
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#242424] leading-6 max-w-md pt-2 lg:text-center " +
                  dmsansfont
                }
              >
                VPS hosting grants server control, letting you manage and
                customize your hosting environment efficiently.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#D7F7D0] rounded-2xl flex flex-col lg:flex-row">
          <div className="flex items-end  rounded-t-2xl h-full">
            <Image
              src="/images/optimized/international-vps/grid4.png"
              height={216}
              width={500}
              alt="Backups and Recovery"
            />
          </div>
          <div className="p-6 flex flex-col justify-end lg:justify-center items-end h-full ">
            <div className="flex flex-col w-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#242424] leading-6 " +
                  poppinsfont
                }
              >
                Backups and Recovery
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#242424] leading-6 pt-2 max-w-xs " +
                  dmsansfont
                }
              >
                Keep your data safe with regular automated backups and one-click
                recovery options with minimal downtime.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 grid lg:grid-cols-2 bg-[#E0F5F6] rounded-2xl flex-col lg:flex-row">
          <div className="flex justify-center items-center rounded-t-2xl h-full">
            <Image
              src="/images/optimized/international-vps/grid5.png"
              height={216}
              width={222}
              alt="vCores"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col  justify-center h-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#242424] leading-6 " +
                  poppinsfont
                }
              >
                vCores
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#242424] leading-6 max-w-md pt-2 " +
                  dmsansfont
                }
              >
                Allocate virtual CPU cores (vCores) with VPS hosting for
                efficient application performance and resource handling.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#42596D] rounded-2xl flex flex-col-reverse xl:flex-row relative">
          <div className="rounded-t-2xl flex items-end ">
            <Image
              src="/images/optimized/international-vps/grid6.png"
              //   fill
              //   objectFit="cover"
              //   alt="vCores"
              height={550}
              width={550}
              alt="Optimized for High Traffic"
              //   className="max-w-[550px] max-h-[500px]"
            />
          </div>
          <div className="p-6 flex flex-col justify-center lg:items-end w-full h-full xl:absolute">
            <div className="">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-white leading-6 " +
                  poppinsfont
                }
              >
                Optimized for High Traffic
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-white leading-6 pt-2 max-w-xs " +
                  dmsansfont
                }
              >
                Effortlessly handles sudden traffic surges to ensure websites or
                apps stay fast, stable, and responsive during peak demand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
