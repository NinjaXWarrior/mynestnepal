import Image from "next/image";
import React from "react";

const CustomersHappy = () => {
  return (
    <div className="bg-[#F9F9F9]">
      <div className="container py-16">
        <div className="flex flex-row flex-wrap items-center justify-center">
          <div className="basis-full md:basis-1/6 flex flex-row items-center justify-around">
            <di className="flex flex-col items-center justify-center">
              <div
                className="text-[#0073EC] font-[700] text-3xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Customer
              </div>
              <div
                className="font-[700] text-3xl text-black"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Happiness
              </div>
            </di>
            <div className="hidden md:block">
              <Image
                src="/images/home/cust-line.png"
                width={7}
                height={7}
                alt="border"
              />
            </div>
          </div>
          <div className="basis-full md:basis-5/6 ps-8 mt-10 md:mt-0">
            <div className="grid md:grid-cols-6 grid-cols-2 gap-6 md:gap-0">
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/glogo.png"
                    width={50}
                    height={50}
                    alt="google logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-between w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center"
                    >
                      <Image
                        src="/images/home/star.png"
                        width={15}
                        height={15}
                        className="me-[4px]"
                        alt="star"
                      />
                      4.9/5
                    </div>
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] text-[#4A4A4A]"
                    >
                      7680 reviews
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/trustpilot-2.svg"
                    width={50}
                    height={50}
                    alt="trustpilot logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-between w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center"
                    >
                      <Image
                        src="/images/home/star.png"
                        width={15}
                        height={15}
                        className="me-[4px]"
                        alt="star"
                      />
                      4.6/5
                    </div>
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] text-[#4A4A4A]"
                    >
                      7680 reviews
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/fb.png"
                    width={50}
                    height={50}
                    alt="facebook logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-between w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center"
                    >
                      <Image
                        src="/images/home/star.png"
                        width={15}
                        height={15}
                        className="me-[4px]"
                        alt="star"
                      />
                      4.9/5
                    </div>
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] text-[#4A4A4A]"
                    >
                      7680 reviews
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/ms.png"
                    width={50}
                    height={50}
                    alt="microsoft logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-center w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center font-[500]"
                    >
                      <span className="text-[#59be73] font-[700]">
                        MS&nbsp;
                      </span>
                      Authorized Reseller
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/gcloud.png"
                    width={50}
                    height={50}
                    alt="google cloud logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-center w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center font-[500]"
                    >
                      <span className="text-[#59be73] font-[700]">
                        Google Cloud&nbsp;
                      </span>{" "}
                      Authorized
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFFFFF] rounded-[16px] p-4 flex flex-col items-center justify-center me-6 h-full">
                  <Image
                    src="/images/home/zoho.png"
                    width={50}
                    height={50}
                    alt="zoho logo"
                  />
                  <div className="flex flex-col md:flex-row items-center justify-center w-full mt-4">
                    <div
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[10px] flex items-center font-[500]"
                    >
                      <span className="text-[#59be73] font-[700]">
                        Value Added&nbsp;
                      </span>{" "}
                      Reseller
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersHappy;
