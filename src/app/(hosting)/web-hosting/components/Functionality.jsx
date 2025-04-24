import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="container py-12">
      <h1 className={"text-center font-[700] text-4xl leading-[50.4px] text-[#242424] pb-12 "+ dmsansfont} >
        All Web Hosting Plans consist of
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-rows-2 gap-6">
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/webhosting/grid1.png"
                height={95}
                width={106}
                alt=""
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-xl leading-8 text-[#0E0E0E] " + poppinsfont
                  }
                >
                  Lightspeed network server
                </p>
                <p
                  className={
                    "font-[300] text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.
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
                alt=""
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-xl leading-8 text-[#0E0E0E] " + poppinsfont
                  }
                >
                  Free SSL certificate
                </p>
                <p
                  className={
                    "font-[300] text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.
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
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center">
              <p
                className={
                  "font-[600] text-xl leading-8 text-[#0E0E0E] text-left  sm:text-center " +
                  poppinsfont
                }
              >
                User-Friendly Tools
              </p>
              <p
                className={
                  "font-[300] text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px] " +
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
                alt=""
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-xl leading-8 text-[#0E0E0E] text-left sm:text-center pt-1 " +
                    poppinsfont
                  }
                >
                  Daily automated backups
                </p>
                <p
                  className={
                    "font-[300] text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px] " +
                    dmsansfont
                  }
                >
                  Stay connected with Zoho Mail’s mobile apps and offline email
                  access.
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
                alt=""
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-xl leading-8 text-[#0E0E0E] " + poppinsfont
                  }
                >
                  Easy Upgrade Option
                </p>
                <p
                  className={
                    "font-[300] text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Use Streams for email-based discussions.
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
                alt=""
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-xl leading-8 text-[#0E0E0E] " + poppinsfont
                  }
                >
                  24/7 network security
                </p>
                <p
                  className={
                    "font-[300] text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
