import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  return (
    <div className="container py-12">
      <h2
        className={
          "text-center font-[700] text-[22px] sm:text-3xl md:text-4xl leading-[44px] md:leading-[50.4px] text-[#242424] pb-12 " +
          dmsansfont
        }
      >
        All Web Hosting Plans consist of
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-rows-2 gap-6">
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/webhosting/grid1.png"
                height={95}
                width={106}
                alt="Lightspeed Network Server"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Lightspeed Network Server
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] mt-2 " +
                    dmsansfont
                  }
                >
                  Experience ultra-fast site speeds and seamless performance
                  with our Lightspeed-powered infrastructure.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/webhosting/grid2.png"
                height={108}
                width={106}
                alt="Free SSL Certificate"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Free SSL Certificate
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] mt-2 " +
                    dmsansfont
                  }
                >
                  Encrypt your site with free SSL—boost trust, security, and
                  search engine rankings.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
          <div className="flex flex-col justify-center items-start gap-3 sm:items-center p-6">
            <div>
              <Image
                src="/images/optimized/webhosting/grid3.png"
                height={253}
                width={340}
                alt="User-Friendly Tools"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] text-left sm:text-center " +
                  poppinsfont
                }
              >
                User-Friendly Tools
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px] mt-2 " +
                  dmsansfont
                }
              >
                Get cPanel, SitePad website builder, and one-click installers
                for ease of use.
              </p>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col justify-center items-start gap-3 sm:items-center p-6">
              <Image
                src="/images/optimized/webhosting/grid4.png"
                height={363}
                width={350}
                alt="Daily Automated Backups"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] text-left sm:text-center " +
                    poppinsfont
                  }
                >
                  Daily Automated Backups
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px]  mt-2 " +
                    dmsansfont
                  }
                >
                  Automatic daily backups keep your data safe, restorable, and
                  always within reach.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-rows-2 gap-6">
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/webhosting/grid5.png"
                height={101}
                width={98}
                alt="Easy Upgrade Option"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Easy Upgrade Option
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] mt-2 " +
                    dmsansfont
                  }
                >
                  Seamlessly scale your hosting plan anytime—no downtime, no
                  hassle, just growth.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/webhosting/grid6.png"
                height={129}
                width={105}
                alt="24/7 Network Security"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  24/7 Network Security
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] mt-2 " +
                    dmsansfont
                  }
                >
                  Stay protected around the clock with real-time monitoring and
                  advanced threat defense.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
