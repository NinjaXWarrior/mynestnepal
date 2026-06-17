import Image from "next/image";
import React from "react";

const RootedTrust = () => {
  const stats = [
    {
      num: "12,000+",
      title: "Happy Clients",
      content:
        "Successfully hosted over 15,000 websites with reliable performance.",
    },
    {
      num: "20,000+",
      title: "Domains Managed ",
      content: "Safe and secure domain registration in Nepal.",
    },
    {
      num: "99.99% ",
      title: "Uptime ",
      content: "Hosting you can rely on.",
    },
    {
      num: "7+",
      title: "Years of Expertise",
      content: " Local knowledge for your online presence",
    },
  ];
  return (
    <section className="container py-10 lg:py-20 lg:pt-0">
      <h3 className="font-semibold text-[36px] lg:text-[48px] leading-[110%] tracking-normal block md:hidden mb-8">
        Rooted in Trust, <br />
        Crafted for the World
      </h3>
      <section className="  gap-8 sm:gap-10 lg:gap-14 2xl:gap-22 flex flex-col-reverse xl:flex-row justify-between items-end  ">
        <div className=" flex-1 space-y-10">
          <h3 className=" font-semibold text-[36px] lg:text-[48px]  leading-[110%] tracking-normal hidden  md:block">
            Rooted in Trust, <br />
            Crafted for the World
          </h3>
          <div className=" grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`flex flex-col p-6 rounded-3xl bg-[#f3f3f3] gap-4 ${index === 1 && "bg-linear-to-r from-[#1B4DAA] to-[#438de2] text-white"}`}
              >
                <h3 className=" font-medium text-[44px] leading-[100%] tracking-normal ">
                  {stat.num}
                </h3>
                <p className="font-medium text-[24px] leading-[100%] tracking-normal">
                  {stat.title}
                </p>
                <p className="font-[300] text-[16px] leading-[100%] tracking-normal">
                  {stat.content}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-full xl:w-[540px] space-y-5">
          <Image
            className="object-contain w-full h-auto"
            height={348}
            width={540}
            alt="phone"
            src={"/images/optimized/about/phone_call.png"}
          />
          <p className="font-normal text-[16px] sm:text-[18px] text-[#6F6F6F] leading-6 tracking-normal ">
            Turn your words into a new website or web app with Nest Nepal. All
            it takes is a simple AI prompt. No code, no technical jargon –
            instant results.
          </p>
        </div>
      </section>
    </section>
  );
};

export default RootedTrust;
