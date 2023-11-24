import Image from "next/image";
import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";

function HostingPlans() {
  return (
    <div className="container">
      <div className="w-full flex flex-col items-center justify-center my-20">
        <div
          className={"font-[700] text-5xl text-center " + sourceserifprofont}
        >
          Nest Nepal: Best Web Hosting in Nepal to Ever Exist.
        </div>
        <div
          className={
            "mt-4 text-[#000000] font-[400] text-[18px] max-w-[800px] text-center " +
            poppinsfont
          }
        >
          Nest Nepal is &#35;1 Best web hosting in Nepal packed with unlimited
          nvme-SSD Disk Space and bandwidth with free domain, SSL & Email
          accounts.
        </div>
      </div>
      {/* <div>
        <div className="box-group">
          <div className="box box1">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/vps.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">VPS Hosting</div>

              <div className="box-text">
                Supercharge your website with our high-performance VPS hosting
                solutions.
                <button className="learn-more">Learn more</button>
              </div>
            </div>
          </div>

          <div className="box box2">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/group.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">Cloud Hosting</div>

              <div className="box-text">
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
                <button className="learn-more learn-more2">Learn more</button>
              </div>
            </div>
          </div>

          <div className="box box3">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/wordpress.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">VPS Hosting</div>

              <div className="box-text">
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
                <button className="learn-more learn-more2">Learn more</button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="flex w-full items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-10 max-w-[1300px]">
          <div>
            <div className="bg-[#706AB0] rounded-[16px] p-8 text-white flex flex-col items-center justify-center h-full">
              <Image
                src="/images/home/Vps.png"
                width={100}
                height={100}
                alt="VPS logo"
              />
              <div
                className={
                  "font-[600] text-[18px] text-center mt-4 " + poppinsfont
                }
              >
                VPS hosting
              </div>
              <div className={"font-[400] text-center mt-2 " + poppinsfont}>
                Supercharge your website with our high-performance VPS hosting
                solutions.
              </div>
              <div className="flex items-center justify-center w-full mt-6">
                <Link
                  href="vps-hosting"
                  className="bg-white text-black rounded-[4px] px-10 py-3 hover:scale-[1.04] transition-all duration-300 ease-in-out"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div className="bg-[#1D4191] rounded-[16px] p-8 text-white flex flex-col items-center justify-center h-full">
              <Image
                src="/images/home/webh.png"
                width={100}
                height={100}
                alt="web hosting logo"
              />
              <div
                className={
                  "font-[600] text-[18px] text-center mt-4 " + poppinsfont
                }
              >
                Cloud hosting
              </div>
              <div className={"font-[400] text-center mt-2 " + poppinsfont}>
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
              </div>
              <div className="flex items-center justify-center w-full mt-6">
                <Link
                  href="cloud-hosting"
                  className="bg-white text-black rounded-[4px] px-10 py-3 hover:scale-[1.04] transition-all duration-300 ease-in-out"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div className="bg-[#445D48] rounded-[16px] p-8 text-white flex flex-col items-center justify-center h-full">
              <Image
                src="/images/home/wordph.png"
                width={100}
                height={100}
                alt="wordpress logo"
              />
              <div
                className={
                  "font-[600] text-[18px] text-center mt-4 " + poppinsfont
                }
              >
                Wordpress hosting
              </div>
              <div className={"font-[400] text-center mt-2 " + poppinsfont}>
                Unleash the power of WordPress with our state-of-the-art
                WordPress hosting in Nepal.
              </div>
              <div className="flex items-center justify-center w-full mt-6">
                <Link
                  href="wordpress-hosting-in-nepal"
                  className="bg-white text-black rounded-[4px] px-10 py-3 hover:scale-[1.04] transition-all duration-300 ease-in-out"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HostingPlans;
