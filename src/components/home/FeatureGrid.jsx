"use client";

import { Star, Check, ZapIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function FeatureGrid() {
  return (
    <section className="container py-10 lg:py-20">
      <div className="space-y-5 text-center mb-[3rem] md:mb-[4rem] px-5">
        <h3 className="heading3 font-semibold leading-[100%]">
          We’re Not Just Another Hosting Company
        </h3>
        <p className=" text-[14px] md:text-[18px] paragraph text-center max-w-4xl mx-auto">
          We don’t just host your website, We support your growth. With fast
          servers, secure platforms, and a team that actually cares, Nest Nepal
          helps your business stay online and ahead.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-5 lg:gap-6">
        {/* ── Card 1: */}
        <div className="relative  rounded-3xl w-full p-5 lg:p-7 flex flex-col justify-between  min-h-[400px] lg:min-h-[450px] col-span-1 bg-linear-to-br from-[#044191] to-[#2F80FF]">
          <Image
            className=" object-cover rounded-3xl"
            src="/images/optimized/featuregrid/blue_flash.png"
            alt="Cost Effective Efficiency"
            fill
          />
          <div className="relative z-10 flex flex-col gap-4 justify-between h-full w-full">
            <section>
              <ZapIcon className="text-white" />

              <h3 className="text-white text-[24px] font-medium  my-3">
                Free SSL Certificates
              </h3>
              <p className="text-white text-[17px] leading-relaxed tracking-[-0.5px] ">
                Keep your website secure and build visitor trust with free web
                hosting in Nepal that includes SSL certificates in every plan.
              </p>
            </section>
            <Link href={"https://myaccount.nestwebhost.com/register.php"}>
              <button className="bg-white rounded-full px-6 py-2.5  text-[#2F80FF] w-fit font-bold  scale-95 hover:scale-100 duration-200 cursor-pointer">
                Get Started
              </button>
            </Link>
          </div>
          <Image
            width={320}
            height={320}
            className=" object-contain absolute bottom-5 right-5 2xl:right-7 2xl:bottom-7 w-[130px] h-auto"
            src="/images/optimized/featuregrid/flash_icon.png"
            alt="Cost Effective Efficiency"
          />
        </div>

        {/* ── Card 2 */}
        <div className="bg-gray-100 rounded-3xl grid grid-cols-1 lg:grid-cols-2 min-h-fit md:min-h-[400px] lg:min-h-[450px] col-span-1 lg:col-span-2 relative">
          <section className="flex flex-col gap-4 p-5 lg:p-7 col-span-1">
            <div>
              <Image
                width={25}
                height={25}
                src="/images/optimized/featuregrid/meter.png"
                className="h-auto w-[25px] z-[2]"
                alt="Chart"
              />
              <h3 className="text-[24px] font-medium leading-[100%] my-3">
                One-Click App Installations
              </h3>
              <p className="text-[#878787] text-[16px] leading-[150%]">
                Easily install WordPress, Joomla, or other popular apps with a
                single click, saving time and effort, offered by a top hosting
                provider in Nepal.
              </p>
            </div>
            <CheckList
              data={[
                "Install WordPress and more",
                "Save time and effort",
                "Simple one-click setup",
              ]}
            />
          </section>

          <div className="relative col-span-1 h-[280px] md:h-[235px] lg:h-auto">
            <Image
              width={418}
              height={382}
              src="/images/optimized/featuregrid/performance.png"
              className="absolute right-0 bottom-0 h-auto w-[250px] md:w-[220px] lg:w-[382px] z-[2]"
              alt="Cost Effective Efficiency"
            />
          </div>
        </div>

        {/* ── Card 3 */}
        <div className="bg-[#f4f4f5] rounded-3xl  gap-4 grid grid-cols-1 lg:grid-cols-2 min-h-[450px] col-span-1 lg:col-span-2 relative">
          <div className="col-span-1 flex flex-col gap-4 p-5 lg:p-7">
            <Image
              width={25}
              height={25}
              src="/images/optimized/featuregrid/chart.png"
              className="h-auto w-[25px] z-[2]"
              alt="Chart"
            />
            <h3 className="text-gray-900 text-[24px] font-medium leading-tight my-3">
              Easy Control Panel
            </h3>
            <p className="text-gray-500 text-[16px] leading-[150%] xl:max-w-[310px]">
              Manage your hosting, domains, emails, and databases effortlessly
              with an intuitive control panel, ideal for domain hosting in
              Nepal.{" "}
            </p>
            <CheckList
              data={[
                "Manage hosting and domains",
                "Control emails and databases",
                "User-friendly interface",
              ]}
            />
          </div>

          <div className="col-span-1 relative h-[280px] lg:h-auto">
            <Image
              width={380}
              height={431}
              src="/images/optimized/featuregrid/growth.png"
              className="absolute right-0 bottom-0 h-auto w-[270px] lg:w-[380px] z-[2]"
              alt="Cost Effective Efficiency"
            />
          </div>
        </div>

        {/* ── Card 4 */}
        <div className="relative  min-h-[428px] rounded-3xl   flex flex-col justify-between overflow-hidden col-span-1 bg-[#001329] ">
          <Image
            className="object-cover"
            src="/images/optimized/featuregrid/rev_bg.png"
            alt="Cost Effective Efficiency"
            fill
          />

          <div className="relative z-10 p-5 lg:p-7">
            <Star className=" text-white" />

            <h3 className="text-white text-[24px] font-medium leading-tight my-4">
              Daily Backups
            </h3>
            <p className="text-[#D6D6D6] text-[16px] leading-[150%] ">
              Automatic daily backups ensure your website data is safe and can
              be quickly restored in case of issues, making us one of the best
              hosting company in Nepal.
            </p>
          </div>
          <Image
            width={355}
            height={192}
            className="object-contain mx-auto w-[300px] xl:w-[345px] h-auto z-10 2xl:w-[375px]"
            src="/images/optimized/featuregrid/rev.png"
            alt="Cost Effective Efficiency"
          />
        </div>
      </div>
    </section>
  );
}

const CheckList = ({ data }) => {
  return (
    <ul className="space-y-2">
      {data?.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2.5 text-[16px]  font-[400]"
        >
          <Check
            className="w-4 h-4  flex-shrink-0 text-green-400"
            strokeWidth={2.5}
          />
          {item}
        </li>
      ))}
    </ul>
  );
};
