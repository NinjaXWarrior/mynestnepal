import { dmsansfont } from '@/components/font/dmsans';
import { montserratfont } from '@/components/font/montserrat'
import { poppinsfont } from '@/components/font/poppins'
import Image from 'next/image';
import React from 'react'

const YourWebsite = () => {
  return (
    <div className="container my-12">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>Handled With Care—Migrated With Confidence</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
            poppinsfont
          }
        >
          Expert Solutions for Smooth and Hassle-Free Transfers
        </h3>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#FAFAFA] w-full rounded-2xl p-6 md:p-8">
          <div className="flex">
            <Image
              src="/images/optimized/migration/grid4.png"
              alt="Your Wordpress Site"
              width={800}
              height={500}
              className=""
            />
          </div>
          <div className="flex flex-col justify-end  pt-6">
            <div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl sm:leading-9 " +
                  poppinsfont
                }
              >
                Your WordPress Site, Fully Preserved
              </p>
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-2xl " +
                  dmsansfont
                }
              >
                Whether its from host to host or domain to domain, we handle
                your WordPress migration with all plugins, themes, and settings
                perfectly intact.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#FAFAFA] w-full rounded-2xl p-6 md:p-8">
          <div className="flex">
            <Image
              src="/images/optimized/migration/grid5.png"
              alt="Flawless Transfers"
              width={800}
              height={500}
              className=""
            />
          </div>
          <div className="flex flex-col justify-end pt-6">
            <div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl sm:leading-9 " +
                  poppinsfont
                }
              >
                Flawless Transfers, Every Time
              </p>
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-2xl " +
                  dmsansfont
                }
              >
                We transition your site between platforms — preserving every bit
                of content, design, and functionality so your visitors won’t
                feel a difference.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full grid lg:grid-rows-2 gap-8">
          <div className="bg-[#FAFAFA] rounded-2xl flex flex-col justify-center p-8">
            <div className="sm:flex items-center gap-5">
              <div className="flex items-start">
                <Image
                  src="/images/optimized/migration/grid11.png"
                  alt="Your Data"
                  width={89}
                  height={80}
                  className=""
                />
              </div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl mt-3 sm:mt-0 sm:leading-10 sm:max-w-[250px] " +
                  poppinsfont
                }
              >
                Your Data, Safely Delivered
              </p>
            </div>
            <div className="sm:mt-3">
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-[540px] " +
                  dmsansfont
                }
              >
                Whether it’s MySQL or beyond, we ensure secure, error-free
                database transfers with full integrity, minimal disruption, and
                enterprise-level security.
              </p>
            </div>
          </div>
          <div className="bg-[#FAFAFA] rounded-2xl flex flex-col justify-center p-8">
            <div className="sm:flex items-center gap-5">
              <div>
                <Image
                  src="/images/optimized/migration/grid12.png"
                  alt="Changing Hosts"
                  width={90}
                  height={80}
                  className=""
                />
              </div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl mt-3 sm:mt-0 sm:leading-10 sm:max-w-[290px] " +
                  poppinsfont
                }
              >
                Changing Hosts? No Problem
              </p>
            </div>
            <div className="sm:mt-3">
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-[540px] " +
                  dmsansfont
                }
              >
                We migrate everything from one cPanel to another — files,
                emails, databases, and settings — ensuring a smooth and complete
                transfer without missing a beat.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#FAFAFA] w-full rounded-2xl p-6 md:p-8">
          <div className="flex">
            <Image
              src="/images/optimized/migration/grid2.png"
              alt="Scale Up, Stress Down"
              width={800}
              height={500}
              className=""
            />
          </div>
          <div className="flex flex-col justify-end pt-6">
            <div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl sm:leading-9 " +
                  poppinsfont
                }
              >
                Scale Up, Stress Down
              </p>
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-xl " +
                  dmsansfont
                }
              >
                Upgrade your hosting, not your headaches. Move to a faster, more
                scalable VPS setup with expert migration and near-zero downtime.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#FAFAFA] w-full rounded-2xl p-6 md:p-8">
          <div className="flex">
            <Image
              src="/images/optimized/migration/newgrid3.png"
              alt="Redesign. Rebuild. Reimagine."
              width={700}
              height={500}
              className=""
            />
          </div>
          <div className="flex flex-col justify-end pt-6">
            <div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl sm:leading-9 " +
                  poppinsfont
                }
              >
                Redesign. Rebuild. Reimagine.
              </p>
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-xl " +
                  dmsansfont
                }
              >
                From WordPress to any platform or server, we handle full CMS
                migrations, including design, structure, and domain — a fresh
                start done flawlessly.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full grid lg:grid-rows-2 gap-8">
          <div className="bg-[#FAFAFA] rounded-2xl flex flex-col justify-center p-6 md:p-8">
            <div className="sm:flex items-center gap-5">
              <div>
                <Image
                  src="/images/optimized/migration/grid13.png"
                  alt="Your Website"
                  width={102}
                  height={80}
                  className=""
                />
              </div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl mt-3 sm:mt-0 sm:leading-10 sm:max-w-[270px] " +
                  poppinsfont
                }
              >
                Stress-free Server Switching
              </p>
            </div>
            <div className="sm:mt-3">
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-[500px] " +
                  dmsansfont
                }
              >
                We’ll move your entire website — files, databases, and
                configurations, with zero downtime and zero data loss. Reliable,
                secure, and done right.
              </p>
            </div>
          </div>
          <div className="bg-[#FAFAFA] rounded-2xl flex flex-col justify-center p-6 md:p-8">
            <div className="sm:flex items-center gap-5">
              <div>
                <Image
                  src="/images/optimized/migration/grid14.png"
                  alt="Keep Your SEO & Traffic Intact"
                  width={102}
                  height={80}
                  className=""
                />
              </div>
              <p
                className={
                  "text-[#091329] font-[600] text-lg sm:text-xl md:text-2xl lg:text-3xl mt-3 sm:mt-0 sm:leading-10 sm:max-w-[250px] " +
                  poppinsfont
                }
              >
                Keep Your SEO & Traffic Intact
              </p>
            </div>
            <div className="sm:mt-3">
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#091329CC] leading-6 mt-2 max-w-[500px] " +
                  dmsansfont
                }
              >
                Changing domains? We’ll redirect everything the right way —
                links, search rankings, and visitors to ensure a smooth and
                lossless switch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default YourWebsite