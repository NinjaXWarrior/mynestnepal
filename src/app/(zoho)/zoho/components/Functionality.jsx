import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl lg:text-4xl leading-[44px] lg:leading-[50px] text-[#242424] text-center max-w-5xl " +
            montserratfont
          }
        >
          What’s So Great about our Zoho Workplace plans?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] " +
            poppinsfont
          }
        >
          Get all these features with our Zoho Workplace Plans.
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
          <div className="flex justify-center items-center pt-6">
            <p
              className={
                "text-center px-4 py-1 bg-[#F35D50] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                poppinsfont
              }
            >
              Cross-Device Accessibility
            </p>
          </div>
          <div className="flex justify-center items-center py-6">
            <Image
              src="/images/optimized/zoho/grid1.png"
              height={251}
              width={340}
              alt="Cross-Device Accessibility"
            />
          </div>
          <p
            className={
              "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 " +
              dmsansfont
            }
          >
            Work from desktop, mobile, or tablet with a seamless experience.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center pt-6">
              <p
                className={
                  "text-center px-4 py-1 bg-[#41A536] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                  poppinsfont
                }
              >
                Advanced Security
              </p>
            </div>
            <div className="flex justify-center items-center py-10">
              <Image
                src="/images/optimized/zoho/grid2.png"
                height={159}
                width={266}
                alt="Advanced Security"
              />
            </div>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 " +
                dmsansfont
              }
            >
              Enterprise-grade security with role-based access and encryption.
            </p>
          </div>
          <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center pt-6">
              <p
                className={
                  "text-center px-4 py-1 bg-[#4799EC] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                  poppinsfont
                }
              >
                Seamless Team Collaboration
              </p>
            </div>
            <div className="flex justify-center items-end py-6">
              <Image
                src="/images/optimized/zoho/grid3.png"
                height={182}
                width={282}
                alt="Seamless Team Collaboration"
              />
            </div>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 " +
                dmsansfont
              }
            >
              Real-time co-editing and task management for smooth workflow.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center pt-6">
              <p
                className={
                  "text-center px-4 py-1 bg-[#E8B66C] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                  poppinsfont
                }
              >
                Online Document Collboration
              </p>
            </div>
            <div className="flex justify-center items-center py-6">
              <Image
                src="/images/optimized/zoho/grid4.png"
                height={233}
                width={281}
                alt="Online Document Collboration"
              />
            </div>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 " +
                dmsansfont
              }
            >
              Create, edit, and share files seamlessly with the Zoho ecosystem.
            </p>
          </div>
          <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center pt-6">
              <p
                className={
                  "text-center px-4 py-1 bg-[#4799EC] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                  poppinsfont
                }
              >
                Cloud Storage & Management
              </p>
            </div>
            <div className="flex justify-center items-center py-6">
              <Image
                src="/images/optimized/zoho/grid5.png"
                height={233}
                width={283}
                alt="Cloud Storage & Management"
              />
            </div>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 " +
                dmsansfont
              }
            >
              Store and manage business files securely with Zoho WorkDrive.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
          <div className="flex justify-center items-center pt-6">
            <p
              className={
                "text-center px-4 py-1 bg-[#41A536] rounded-full font-[700] text-sm sm:text-base leading-8 text-white " +
                poppinsfont
              }
            >
              Integrated Communication
            </p>
          </div>
          <div className="flex justify-center items-center py-6">
            <Image
              src="/images/optimized/zoho/grid6.png"
              height={240}
              width={579}
              alt="Integrated Communication"
            />
          </div>
          <p
            className={
              "font-[300] text-sm sm:text-base text-[#393939] text-center py-6 px-4 max-w-[560px] mx-auto " +
              dmsansfont
            }
          >
            Secure business email with Zoho Mail, plus chat and video calls via
            Zoho Cliq & Zoho Meeting.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
