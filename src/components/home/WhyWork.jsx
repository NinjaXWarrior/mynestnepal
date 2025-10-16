import Image from "next/image";
// import Image from "../CloudflareImage";
import { dmsansfont } from "../font/dmsans";
import { montserratfont } from "../font/montserrat";
import { poppinsfont } from "../font/poppins";

const WhyWork = () => {
  return (
    <div className="container py-12">
      <div
        className={
          "font-[700] text-[21px] md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>We’re Not Just Another Hosting Company</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base lg:text-xl text-center leading-[22px] text-[#242424] pt-3 sm:pt-5 max-w-4xl mx-auto " +
            dmsansfont
          }
        >
          Trusted by 15,000+ customers and powering 10,000+ websites, we drive
          business growth with reliable hosting, email, and security solutions.
        </h3>
      </div>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-8 rounded-2xl">
        <div className="col-span-1 sm:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 p-6 bg-[#FCFDFD] rounded-2xl shadow-[0px_4px_21px_2px_#00000014] overflow-hidden">
          <div className="flex items-center md:justify-center h-full w-full">
            <div>
              <p
                className={
                  "font-[600] text-lg md:text-xl leading-[130%] max-w-[300px] " +
                  poppinsfont
                }
              >
                Local Partner for Google, Microsoft, Zoho, Zoom & Adobe.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center h-full p-4 lg:p-0">
            <Image
              src="/images/optimized/home/why1.png"
              width={600}
              height={324}
              alt="Local Partner"
              className="w-full"
            />
          </div>
        </div>
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2 grid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-12 gap-4 md:gap-6 lg:gap-8">
            <div
              className={
                "lg:row-span-3 rounded-2xl bg-gradient-to-r from-[#2368EF] to-[#4A98F7] border-[1px] border-[#F0F0F0] shadow-[0px_4px_21px_2px_#00000014] items-center justify-center " +
                poppinsfont
              }
            >
              <div className="flex items-center justify-between h-full ">
                <div className="p-6 flex flex-col items-center justify-center">
                  <div>
                    <p className="font-[700] text-lg sm:text-3xl md:text-4xl text-white">
                      10,000 +
                    </p>
                    <p className="text-white font-[500] text-base md:text-lg ">
                      Websites Hosted
                    </p>
                  </div>
                </div>
                <div className="flex items-start justify-end">
                  <Image
                    src="/images/optimized/home/why2.png"
                    width={140}
                    height={124}
                    alt="website hosted"
                    className="w-full max-w-[100px] md:max-w-[170px]"
                  />
                </div>
              </div>
            </div>
            <div className="lg:row-span-9 bg-[#4697FE] rounded-2xl shadow-[0px_4px_21px_2px_#00000014] flex items-center justify-center">
              <div className="flex items-end h-full">
                <Image
                  src="/images/optimized/home/why3.png"
                  width={400}
                  height={524}
                  alt="girl"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 sm:col-span-1 lg:col-span-2 bg-gradient-to-l from-[#4CCFFA] to-[#2A70CF] shadow-[0px_4px_21px_2px_#00000014] rounded-2xl flex">
          <div
            className={
              "flex items-end h-full w-full justify-center text-white p-6 lg:min-h-[350px] font-[600] text-lg md:text-xl leading-[130%] " +
              poppinsfont
            }
          >
            <p className="md:p-6 lg:max-w-[210px]">
              Your trusted partner for websites, emails & more.
            </p>
          </div>
          <div className="flex items-end justify-end w-full overflow-hidden">
            <Image
              src="/images/optimized/home/why4.png"
              width={230}
              height={524}
              alt="trusted partner"
              className="rounded-2xl max-w-[120px] md:max-w-[230px] overflow-hidden"
            />
          </div>
        </div>
        <div className="col-span-1 sm:col-span-1 lg:col-span-2 min-h-[250px] lg:min-h-[350px] bg-[linear-gradient(131.88deg,_#2368EF_32.21%,_#274AF0_99.96%)] shadow-[0px_4px_21px_2px_#00000014] rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-center h-full w-full">
            <Image
              src="/images/optimized/home/why5.png"
              width={250}
              height={524}
              alt="nestnepal"
              className="max-w-[150px] md:max-w-[250px]"
            />
          </div>
        </div>
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 relative min-h-[200px] lg:min-h-[390px] rounded-2xl h-full w-full shadow-[0px_4px_21px_2px_#00000014] bg-[#4697FE] overflow-hidden">
          <Image
            src="/images/optimized/home/why6.png"
            alt="Cloud solutions and VPS illustration"
            fill
            loading="lazy"
            className="hidden lg:block object-cover"
          />
          <p
            className={
              "font-[600] text-lg md:text-xl leading-[130%] text-white flex items-center h-full max-w-[350px] md:mx-auto w-full p-6 relative z-[1] " +
              poppinsfont
            }
          >
            Everything your business needs first — cloud solutions, domains, VPS
            and more.
          </p>
        </div>

        <div className="col-span-1 sm:col-span-2 lg:col-span-4 relative bg-[#FCFDFD] shadow-[0px_4px_21px_2px_#00000014] rounded-2xl flex flex-col md:flex-row sm:p-4 md:p-6">
          <div>
            <p
              className={
                "font-[600] text-lg md:text-xl leading-[130%] text-[#060606] p-6 max-w-md flex items-center " +
                poppinsfont
              }
            >
              Free SSL, daily backups, DDoS protection, and industry-grade
              security measures to keep your data safe.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="/images/optimized/home/why7.png"
              width={600}
              height={324}
              alt="Free SSL"
              className="w-full max-w-[300px] md:max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyWork;
