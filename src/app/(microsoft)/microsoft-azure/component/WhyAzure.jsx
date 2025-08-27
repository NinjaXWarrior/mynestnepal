import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const WhyAzure = () => {
  return (
    <div className="container my-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="flex flex-col h-full">
          <div className="space-y-2">
            <p
              className={
                "font-bold text-[22px] md:text-2xl lg:text-[36px] !leading-[130%] text-[#303030] " +
                montserratfont
              }
            >
              Why Azure is Nepal’s choice for the cloud
            </p>
            <p
              className={
                "pb-6 font-normal text-sm sm:text-base md:text-lg leading-[140%] text-[#202020] " +
                poppinsfont
              }
            >
              Transforming how Nepali businesses operate
            </p>
          </div>
          <div className="bg-[#FAFDFE] rounded-2xl border border-[#E8F6FB] flex flex-col flex-1">
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/microsoft-azure/azure1.png"
                alt="Azure"
                width={410}
                height={310}
                className="rounded-2xl p-2 w-full h-full"
              />
            </div>
            <div className="space-y-2 p-6">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl leading-[100%] text-[#303030] " +
                  poppinsfont
                }
              >
                Startups & SMEs in Nepal
              </p>
              <p
                className={
                  "font-medium text-sm md:text-base leading-[140%] text-[#565656] " +
                  dmsansfont
                }
              >
                Launch your business with affordable Azure hosting in Nepal,
                while scaling on demand with Azure Virtual Machines and cloud
                storage.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 h-full">
          <div className="bg-[#FAFDFE] rounded-2xl border border-[#E8F6FB] flex flex-col flex-1">
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/microsoft-azure/azure2.png"
                alt="Azure"
                width={302}
                height={310}
                className="rounded-2xl px-2 w-full h-full"
              />
            </div>
            <div className="space-y-2 p-6">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl leading-[100%] text-[#303030] " +
                  poppinsfont
                }
              >
                Enterprises in Nepal
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base leading-[140%] text-[#565656] " +
                  dmsansfont
                }
              >
                Connect on-premises systems with the Azure Hybrid Cloud and
                strengthen operations with Azure Standards and Compliance.
              </p>
            </div>
          </div>
          <div className="bg-[#FAFDFE] rounded-2xl border border-[#E8F6FB] flex flex-col flex-1">
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/microsoft-azure/azure3.png"
                alt="Azure"
                width={302}
                height={310}
                className="rounded-2xl px-2 w-full h-full"
              />
            </div>
            <div className="space-y-2 p-6">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl leading-[100%] text-[#303030] " +
                  poppinsfont
                }
              >
                E-commerce Businesses
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base leading-[140%] text-[#565656] " +
                  dmsansfont
                }
              >
                Deliver seamless shopping experiences to your customers with
                Azure cloud hosting, as well as ensuring fast load times w Azure
                load balancing.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 h-full">
          <div className="bg-[#FAFDFE] rounded-2xl border border-[#E8F6FB] flex flex-col flex-1">
            <div className="flex items-center gap-2 px-6 pt-6">
              <div className="hidden lg:flex justify-center items-center bg-white rounded-2xl p-2 shadow-[0px_4px_21px_0px_#00000014;] ">
                <Image
                  src="/images/optimized/microsoft-azure/azure11.png"
                  alt="Azure"
                  width={38}
                  height={38}
                  className="rounded-2xl "
                />
              </div>
              <div className="hidden lg:flex justify-center items-center bg-white rounded-2xl p-2 shadow-[0px_4px_21px_0px_#00000014;]">
                <Image
                  src="/images/optimized/microsoft-azure/azure12.png"
                  alt="Azure"
                  width={38}
                  height={38}
                  className="rounded-2xl "
                />
              </div>
            </div>
            <div className="space-y-2 p-6">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl leading-[100%] text-[#303030] " +
                  poppinsfont
                }
              >
                Fintech & Digital Payments
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base leading-[140%] text-[#565656] " +
                  dmsansfont
                }
              >
                Safeguard transactions with Azure advanced security and
                encryption & meet compliance standards for Nepali banks &
                fintech companies.
              </p>
            </div>
          </div>
          <div className="bg-[#FAFDFE] rounded-2xl border border-[#E8F6FB] flex flex-col flex-1">
            <div className="flex items-center gap-2 px-6 pt-6">
              <div className="hidden lg:flex justify-center items-center bg-white rounded-2xl p-2 shadow-[0px_4px_21px_0px_#00000014;]">
                {" "}
                <Image
                  src="/images/optimized/microsoft-azure/azure13.png"
                  alt="Azure"
                  width={38}
                  height={38}
                  className="rounded-2xl "
                />
              </div>
              <div className="hidden lg:flex justify-center items-center bg-white rounded-2xl p-2 shadow-[0px_4px_21px_0px_#00000014;]">
                {" "}
                <Image
                  src="/images/optimized/microsoft-azure/azure14.png"
                  alt="Azure"
                  width={38}
                  height={38}
                  className="rounded-2xl "
                />
              </div>
            </div>
            <div className="space-y-2 p-6">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl leading-[100%] text-[#303030] " +
                  poppinsfont
                }
              >
                NGOs & INGOs
              </p>
              <p
                className={
                  "font-medium text-sm sm:text-base leading-[140%] text-[#565656] " +
                  dmsansfont
                }
              >
                Protect critical data with Azure backup and recovery to provide
                24/7 access to online learning and telemedicine platforms.
              </p>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <Image
              src="/images/optimized/microsoft-azure/azure6.png"
              alt="Azure"
              width={400}
              height={310}
              className="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyAzure;
