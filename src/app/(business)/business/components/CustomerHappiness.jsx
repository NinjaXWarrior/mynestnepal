import { interfont } from "@/components/font/inter";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const CustomerHappiness = () => {
  return (
    <div className="container">
      <div className="my-8 rounded-[24px] bg-[#F5F5F5] w-full">
        <div className="w-full grid grid-cols-12 py-8 px-8">
          <div className="col-span-12 lg:col-span-2 flex items-center justify-center gap-4">
            <h3
              className={
                "font-[700] text-[28px] leading-[34px] text-center " +
                poppinsfont
              }
            >
              <span className="text-primaryBlue">Customer</span> Happiness
            </h3>
            <Image
              src="/images/business/bar.png"
              width={8}
              height={140}
              className="lg:block hidden"
            />
          </div>
          <div className="col-span-12 lg:col-span-10 md:ps-8 flex items-center justify-center mt-8 lg:mt-0">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 items-center justify-center">
              <div className="bg-white rounded-[16px] flex flex-col items-center justify-center py-4 px-4">
                <Image
                  src="/images/business/google.png"
                  alt="Google Logo"
                  width={40}
                  height={40}
                />
                <div className={"font-[500] text-[16px] mt-1 " + poppinsfont}>
                  Google
                </div>
                <div className="w-full mt-3 flex items-center justify-between">
                  <div className="flex items-center justify-center gap-1">
                    <Image
                      src="/images/business/star.png"
                      alt="Star review"
                      width={16}
                      height={16}
                    />
                    <div
                      className={
                        "font-[400] text-[12px] text-black leading-0 " +
                        interfont
                      }
                    >
                      4.5/5
                    </div>
                  </div>
                  <div
                    className={
                      "font-[400] text-[10px] text-[#4A4A4A] " + interfont
                    }
                  >
                    123 reviews
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[16px] flex flex-col items-center justify-center py-4 px-4">
                <Image
                  src="/images/business/trustpilot.png"
                  alt="Trustpilot Logo"
                  width={40}
                  height={40}
                />
                <div className={"font-[500] text-[16px] mt-1 " + poppinsfont}>
                  Trustpilot
                </div>
                <div className="w-full mt-3 flex items-center justify-between">
                  <div className="flex items-center justify-center gap-1">
                    <Image
                      src="/images/business/star.png"
                      alt="Star review"
                      width={16}
                      height={16}
                    />
                    <div
                      className={
                        "font-[400] text-[12px] text-black leading-0 " +
                        interfont
                      }
                    >
                      4.7/5
                    </div>
                  </div>
                  <div
                    className={
                      "font-[400] text-[10px] text-[#4A4A4A] " + interfont
                    }
                  >
                    100 reviews
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[16px] flex flex-col items-center justify-center py-4 px-4">
                <Image
                  src="/images/business/facebook.png"
                  alt="Facebook Logo"
                  width={40}
                  height={40}
                />
                <div className={"font-[500] text-[16px] mt-1 " + poppinsfont}>
                  Facebook
                </div>
                <div className="w-full mt-3 flex items-center justify-between">
                  <div className="flex items-center justify-center gap-1">
                    <Image
                      src="/images/business/star.png"
                      alt="Star review"
                      width={16}
                      height={16}
                    />
                    <div
                      className={
                        "font-[400] text-[12px] text-black leading-0 " +
                        interfont
                      }
                    >
                      4.5/5
                    </div>
                  </div>
                  <div
                    className={
                      "font-[400] text-[10px] text-[#4A4A4A] " + interfont
                    }
                  >
                    51 reviews
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[16px] flex flex-col items-center justify-center py-4 px-4">
                <Image
                  src="/images/business/linkedin.png"
                  alt="Linkedin Logo"
                  width={40}
                  height={40}
                />
                <div className={"font-[500] text-[16px] mt-1 " + poppinsfont}>
                  LinkedIn
                </div>
                <div className="w-full mt-3 flex items-center justify-between">
                  <div className="flex items-center justify-center gap-1">
                    <Image
                      src="/images/business/star.png"
                      alt="Star review"
                      width={16}
                      height={16}
                    />
                    <div
                      className={
                        "font-[400] text-[12px] text-black leading-0 " +
                        interfont
                      }
                    >
                      4.6/5
                    </div>
                  </div>
                  <div
                    className={
                      "font-[400] text-[10px] text-[#4A4A4A] " + interfont
                    }
                  >
                    162 reviews
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[16px] flex flex-col items-center justify-center py-4 px-4">
                <Image
                  src="/images/business/zoho.webp"
                  alt="Zoho Mail Logo"
                  width={40}
                  height={40}
                />
                <div className={"font-[500] text-[16px] mt-1 " + poppinsfont}>
                  Zoho
                </div>
                <div
                  className={
                    "w-ful mt-3 font-[400] text-[12px] text-black leading-0 " +
                    interfont
                  }
                >
                  <b className="text-[#00b77a]">authorized</b> reseller
                </div>
                {/* <div className="w-full mt-3 flex items-center justify-between">
                  <div className="flex items-center justify-center gap-1">
                    <Image
                      src="/images/business/star.png"
                      width={16}
                      height={16}
                    />
                    <div
                      className={
                        "font-[400] text-[12px] text-black leading-0 " +
                        interfont
                      }
                    >
                      4.9/5
                    </div>
                  </div>
                  <div
                    className={
                      "font-[400] text-[10px] text-[#4A4A4A] " + interfont
                    }
                  >
                    7680 reviews
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerHappiness;
