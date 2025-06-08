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
            "font-[700] text-2xl sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] " +
            montserratfont
          }
        >
          Why Choose our Nepali VPS Hosting?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base md:text-xl leading-6 sm:leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          All of our Nepali VPS Hosting plans have the following features
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-4 bg-[#C0DEFF] rounded-2xl flex flex-col lg:flex-row justify-between items-center">
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/nepal-vps/grid1.png"
              height={300}
              width={550}
              alt="Effortless Migration"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0146AB] leading-6 " +
                  poppinsfont
                }
              >
                Effortless Migration{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#0146AB] leading-6 lg:max-w-[219px] pt-2 " +
                  dmsansfont
                }
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#FFF0C0] rounded-2xl lg:p-6 flex lg:flex-col flex-col-reverse justify-between">
          <div>
            <div className="flex flex-col p-6 lg:p-0 lg:pb-6">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#CD8907] lg:text-center leading-6 " +
                  poppinsfont
                }
              >
                Linux Operating Systems{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#CD8907] leading-6 lg:text-center pt-2 " +
                  dmsansfont
                }
              >
                Support various Linux distributions, catering to different
                application requirements.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center ">
            <Image
              src="/images/optimized/nepal-vps/grid2.png"
              height={246}
              width={246}
              alt="Linux Operating Systems"
            />
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#FFF0C0] rounded-2xl flex justify-between flex-col-reverse lg:flex-row">
          {" "}
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#2B2B2B] leading-6 " +
                poppinsfont
              }
            >
              Branded Email Services{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 max-w-[266px] pt-2 " +
                dmsansfont
              }
            >
              Options to set up professional email addresses associated with
              your domain.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/nepal-vps/grid3.png"
              height={285}
              width={356}
              alt="Branded Email Services"
            />
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#FAFAFA] rounded-2xl flex justify-between flex-col lg:flex-row">
          {" "}
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/nepal-vps/grid4.png"
              height={131}
              width={350}
              alt="Scalable Plans & Resources"
            />
          </div>
          <div className="p-6 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#2B2B2B] lg:text-right leading-6 " +
                poppinsfont
              }
            >
              Scalable Plans & Resources{" "}
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 lg:text-right max-w-[278px] pt-2 " +
                dmsansfont
              }
            >
              Offers a range of plans to accommodate varying resource needs,
              allowing for easy upgrades as your requirements grow.
            </p>
          </div>
        </div>
        <div className="lg:col-span-4 bg-[#6B62E7] rounded-2xl grid lg:grid-cols-2">
          {" "}
          <div className="flex justify-center items-center p-6">
            <Image
              src="/images/optimized/nepal-vps/grid5.png"
              height={300}
              width={393}
              alt="Local Data Centers"
            />
          </div>
          <div className="p-6 flex flex-col justify-center lg:items-center h-full">
            <div>
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#FFFFFF] leading-6 " +
                  poppinsfont
                }
              >
                Local Data Centers{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#FFFFFF] leading-6 lg:max-w-[219px] pt-2 " +
                  dmsansfont
                }
              >
                Nepal-based servers to ensure low latency and faster access for
                local users.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[#FAFAFA] rounded-2xl p-6 flex lg:flex-col flex-col-reverse justify-between">
          {" "}
          <div>
            <div className="flex flex-col lg:pb-6">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#2B2B2B] lg:text-center leading-6 " +
                  poppinsfont
                }
              >
                Generous Bandwidth{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 lg:text-center pt-2 " +
                  dmsansfont
                }
              >
                20TB Bandwidth per month, suitable for websites with moderate to
                high traffic.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/nepal-vps/grid6.png"
              height={189}
              width={331}
              alt="Generous Bandwidth"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
