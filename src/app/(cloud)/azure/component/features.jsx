"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { useState } from "react";

const plan = () => {
  const [Selected, setSelected] = useState("anually");

  const datas = [
    {
      title: "Starter",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 390",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
    },
    {
      title: "Powerful",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 390",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      extra: ["<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span>"],
    },
    {
      title: "Extreme",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 390",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      extra: [
        "Free .COM/.NET.ORG Domain",
        "<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span><br />   (Rs. 4999.00/yr value) - 1 year",
      ],
    },
    {
      title: "Ultimate",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: "390",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay You pay ₹ 10,764.00 today today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      recommended: true,
      extra: [
        "Free .COM/.NET.ORG Domain",
        "Free SSL",
        "<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span>",
      ],
    },
  ];

  const data2 = [
    {
      title: "Starter",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 200",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
    },
    {
      title: "Powerful",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 200",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      extra: ["<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span>"],
    },
    {
      title: "Extreme",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: " 200",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay ₹ 10,764.00 today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      extra: [
        "Free .COM/.NET.ORG Domain",
        "<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span><br /> (Rs. 4999.00/yr value) - 1 year",
      ],
    },
    {
      title: "Ultimate",
      description:
        "Empower Your Business with Cloud Hosting. Lorem Ipsum dipsum sitsum.",
      price: "200",
      term: "With a 3-yr term (50% savings)",
      upfront: "You pay You pay ₹ 10,764.00 today today",
      renewal: " Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)",
      features: [
        "<span class='font-[500]'>Boosted</span> Performance",
        "<span class='font-[500]'>Unlimited</span> nvme-SSD Storage",
        "<span class='font-[500]'>Anycast</span> Nameservers",
        "<span class='font-[500]'>Unlimited</span> E-mail Accounts",
        "<span class='font-[500]'>Unlimited</span> Bandwidth",
        "<span class='font-[500]'>Unlimited MySQL</span> Databases",
        "<span class='font-[500]'>Anycast</span> Nameservers",
      ],
      recommended: true,
      extra: [
        "Free .COM/.NET.ORG Domain",
        "Free SSL",
        "<span class='bg-[#BBFFAA]'>Free .COM/.NET.ORG Domain</span>",
      ],
    },
  ];
  return (
    <div className="container mt-12">
      <div>
        <div className="flex flex-col items-center">
          <p
            className={
              "font-bold text-4xl leading-[48.76px] text-center mb-2 " +
              montserratfont
            }
          >
            Choose Your <span className="text-[#1818B3]"> Microsoft Azure</span>{" "}
            Plan
          </p>
          <p className={"  text-sm  text-[#393939] " + poppinsfont}>
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence
          </p>
        </div>
        <div className={" flex justify-center items-center my-7 " + dmsansfont}>
          <div className="flex justify-center items-center my-5">
            <div className="relative w-max">
              <div
                className={`absolute top-0 left-0 h-full w-1/2 rounded-full bg-black transition-transform duration-300 ${
                  Selected === "tri-anually"
                    ? "translate-x-full"
                    : "translate-x-0"
                }`}
              ></div>
              <div className="rounded-full border-[1px]  px-1 flex relative z-10">
                <button
                  onClick={() => setSelected("anually")}
                  className={`relative rounded-full px-3 md:px-7 lg:px-10 py-2 z-10 ${
                    Selected === "anually" ? "text-white" : "text-black"
                  }`}
                >
                  <p className=" font-[700] text-xs md:text-sm lg:text-lg leading-5 tracking-wide items-center">
                    Annual Term
                  </p>
                  <p className=" font-[300] text-[7.89px] md:text-[9.89px] lg:text-xs leading-5 tracking-wide items-center hidden lg:flex">
                    A balanced choice for steady progress.
                  </p>
                </button>
                <button
                  onClick={() => setSelected("tri-anually")}
                  className={`relative rounded-full px-3 md:px-7 lg:px-10 py-2 z-10 ${
                    Selected === "tri-anually" ? "text-white" : "text-black"
                  }`}
                >
                  <p className="font-dmsans font-bold text-xs md:text-sm lg:text-lg leading-5 tracking-wide items-center">
                    Tri-annually
                  </p>
                  <p className="font-dmsans font-[300] text-[7.89px] md:text-[9.89px] lg:text-xs leading-lg tracking-wide items-center hidden lg:flex">
                    Great for long-term value and growth
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {Selected === "anually" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
            {datas.map((data, index) => (
              <div className="relative border-[1px] px-4" key={index}>
                {data.recommended && (
                  <div className="absolute top-0 left-0 w-full text-center bg-[#5D6DFF] text-white py-2 font-dmsans font-[500] text-sm leading-5">
                    RECOMMENDED
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-blue-500"></div>
                  </div>
                )}
                <p
                  className={
                    " font-[600] text-lg leading-6 tracking-wide pt-[71px]  " +
                    dmsansfont
                  }
                >
                  {data.title}
                </p>
                <p
                  className={
                    " font-[300] text-xs leading-4 pt-3 text-[#393939] " +
                    dmsansfont
                  }
                >
                  {data.description}
                </p>
                <p
                  className={
                    " font-[700] text-4xl leading-[38.88px] pt-9 pb-2 " +
                    dmsansfont
                  }
                >
                  <span className=" font-semibold text-base leading-[21.09px] ">
                    Rs.{" "}
                  </span>
                  {data.price}
                  <span className=" font-[400] text-lg leading-[23.44px] text-[#242424]">
                    /mo
                  </span>
                </p>
                <span
                  className={
                    " bg-[#BBFFAA]  font-[500] text-sm leading-[15.12px] text-[#242424] px-2 mt-[13.2px] " +
                    dmsansfont
                  }
                >
                  {data.term}
                </span>
                <p className={"  text-[10.8px] leading-3 text-[#707070] pt-3 "+ dmsansfont}>
                  {data.upfront}
                </p>
                <p className={" text-[10.8px] leading-3 text-[#707070] "+ dmsansfont}>
                  {data.renewal}
                </p>

                <div className={"flex justify-center mt-5 border-2 border-[#0F0F0F] hover:bg-black hover:text-white hover:scale-105 duration-300 ease-in-out "+ dmsansfont}>
                  <button className=" px-16 py-2 rounded-sm">Buy Now</button>
                </div>
                <ul className=" flex flex-col gap-6 py-6 ">
                  {data.features.map((features, index) => (
                    <li
                      className=" flex font-dmsans  text-xs leading-4 tracking-wide text-[#393939] pl-8 "
                      key={index}
                    >
                      <span className="text-[#00A871] ">&#10003; </span>
                      <div className="pl-2">
                        <span dangerouslySetInnerHTML={{ __html: features }} />
                      </div>
                    </li>
                  ))}
                  <div className="border-[1px] mx-12"></div>
                </ul>
                <div className={" mb-[71px]"+ dmsansfont}>
                  {data.extra &&
                    data.extra.map((extra, index) => (
                      <div
                        className="py-2 px-8 flex items-start font-dmsans text-xs tracking-wider"
                        key={index}
                      >
                        <span className="text-green-500 mr-2 font-dmsans text-sm font-light">
                          &#10004;
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: extra }} />
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className={
              "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 " +
              dmsansfont
            }
          >
            {data2.map((data, index) => (
              <div className="relative border-[1px] px-4" key={index}>
                {data.recommended && (
                  <div className="absolute top-0 left-0 w-full text-center bg-[#5D6DFF] text-white py-2 font-dmsans font-[500] text-sm leading-5">
                    RECOMMENDED
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-blue-500"></div>
                  </div>
                )}
                <p
                  className={
                    " font-[600] text-lg leading-6 tracking-wide pt-[71px]  " +
                    dmsansfont
                  }
                >
                  {data.title}
                </p>
                <p
                  className={
                    " font-[300] text-xs leading-4 pt-3 text-[#393939] " +
                    dmsansfont
                  }
                >
                  {data.description}
                </p>
                <p className=" font-bold text-4xl leading-9 pt-9 pb-2">
                  <span className=" font-semibold text-base leading-5 ">Rs. </span>
                  {data.price}
                  <span className="font-dmsans font-[400] text-lg leading-6 text-[#242424]">
                    /mo
                  </span>
                </p>
                <span
                  className={
                    " bg-[#BBFFAA]  font-[500] text-sm leading-[15.12px] text-[#242424] px-2 mt-[13.2px] " +
                    dmsansfont
                  }
                >
                  {data.term}
                </span>
                <p className={"  text-[10.8px] leading-3 text-[#707070] pt-3 "+ dmsansfont}>
                  {data.upfront}
                </p>
                <p className={"  text-[10.8px] leading-3 text-[#707070] "+ dmsansfont}>
                  {data.renewal}
                </p>

                <div className={"flex justify-center mt-5 border-2 border-[#0F0F0F] hover:bg-black hover:text-white hover:scale-105 duration-300 ease-in-out "+ dmsansfont}>
                  <button className=" px-16 py-2 rounded-sm ">Buy Now</button>
                </div>
                <ul className=" flex flex-col gap-6 py-6 ">
                  {data.features.map((features, index) => (
                    <li
                      className=" flex  font-[400] text-xs leading-4 tracking-wide text-[#393939] pl-8 "
                      key={index}
                    >
                      <span className="text-[#00A871] ">&#10003; </span>
                      <div className="pl-2">
                        <span dangerouslySetInnerHTML={{ __html: features }} />
                      </div>
                    </li>
                  ))}
                  <div className="border-[1px] mx-12"></div>
                </ul>
                <div className={" mb-[71px] "+ dmsansfont}>
                  {data.extra &&
                    data.extra.map((extra, index) => (
                      <div
                        className="py-2 px-8 flex items-start  text-xs tracking-wider"
                        key={index}
                      >
                        <span className="text-green-500 mr-2 font-dmsans text-sm font-light">
                          &#10004;
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: extra }} />
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default plan;
