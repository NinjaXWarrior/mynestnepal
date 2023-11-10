"use client";

import Image from "next/image";
import Script from "next/script";
import React, { useEffect } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";

const NewHero = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");
  const [tdl, setTdl] = React.useState(".com");

  useEffect(() => {
    console.log(actionQuery);
    console.log(domain);
    setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain +
        tdl
    );
  }, [domain, tdl]);

  return (
    <section class="bg-[#3166C2] text-[rgb(255,255,255)] bg-gradient-to-r from-[#1a2b84] to-[#283c98] relative mb-28 md:mb-16">
      <div className="px-8 lg:px-16 pt-14 pb-14 md:pb-28 lg:py-0">
        <div className="md:container grid grid-cols-1 xl:grid-cols-2 w-full items-end">
          <div className="flex flex-col items-start justify-center lg:ms-16 lg:pt-16 lg:pb-28">
            <p class="uppercase font-medium text-[15] tracking-wider lg:text-left">
              web hosting
            </p>
            <p
              class={
                "w-full mt-3 mb-3 font-[600] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic " +
                sourceserifprofont
              }
            >
              Faster, Secure & Powerful Web Hosting Services
            </p>
            <p class={"mt-2 text-sm w-full lg:w-4/5 lg:text-left md:text-left leading-7 " + poppinsfont}>
              Enjoy faster page load times, bulletproof security and 24/7
              friendly support. Join over 50000+ customers who rely on us for a
              robust online foundation.
            </p>
            <div className="flex mt-8">
              <button className="bg-[#1DFFFF] rounded-lg py-[12px] px-[24px] text-black hover:bg-[#4fe1e1] transition-all duration-200 ease-in-out">
                Host Your Site
              </button>
              <button className="ms-6 bg-transparent rounded-lg py-[12px] px-[24px] text-white border border-[#1DFFFF] transition-all duration-200 ease-in-out hover:bg-[#1DFFFF] hover:text-black">
                Learn More
              </button>
            </div>
          </div>
          <div className="xl:flex items-center justify-center hidden relative ps-20">
            <Image
              src="/images/hero/main.png"
              width={525}
              height={525}
              className="z-[1]"
            />
            <Image
              src="/images/hero/sphere.png"
              width={750}
              height={750}
              className="mix-blend-color-burn absolute top-16 left-7"
            />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-[160px] md:-bottom-[100px] flex items-center justify-center w-full z-[2]">
        <div className="bg-white text-black rounded-2xl px-[24px] md:px-[56px] py-[40px] shadow flex flex-col items-start w-full md:w-[75%] xl:w-[60%]">
          <div className="flex w-full">
            <form method="post" action={actionQuery} className="flex w-full">
              <div className="flex relative w-full">
                <span className="absolute -top-[10px] left-6 bg-white px-2 text-[14px] text-[#1C3796]">
                  search for your next brand
                </span>
                <input
                  onChange={(e) => setDomain(e.target.value)}
                  type="text"
                  placeholder="eg. susX.com"
                  className="border border-[#1C3796] w-full me-6 px-5 outline-none rounded-2xl focus-within:border-2 transition-all duration-200 ease-in-out"
                  required
                />
                <select
                  className="absolute right-10 top-4 border-none outline-none pe-1 me-2"
                  onChange={(e) => {
                    setTdl(e.target.value);
                  }}
                >
                  <option value=".com">.com</option>
                  <option value=".net">.net</option>
                  <option value=".org">.org</option>
                  <option value=".xyz">.xyz</option>
                </select>
              </div>

              <button className="bg-[#1C3796] text-white rounded-[32px] w-[168px] h-[52px] transition-all duration-200 ease-in-out hover:bg-[#283872]">
                Search
              </button>
            </form>
          </div>
          <div class="mt-5 flex flex-row gap-8 text-[#5F5F5F] w-auto items-center justify-center">
            <div>
              <p class="text-[17] font-bold leading-loose">
                .com
                <span class="ml-2 text-[14] align-bottom text-sm font-light">
                  Rs.1,499
                  <Script
                    strategy="afterInteractive"
                    type="text/javascript"
                    src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.com&type=register&regperiod=1&format=1"
                  ></Script>
                </span>
              </p>
            </div>
            <div>
              <p class="text-[17] font-bold leading-loose">
                .net
                <span class="ml-2 text-[14] align-bottom text-sm font-light">
                  Rs.1,799
                  <Script
                    strategy="beforeInteractive"
                    type="text/javascript"
                    src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.net&type=register&regperiod=1&format=1"
                  ></Script>
                </span>
              </p>
            </div>
            <div>
              <p class="text-[17] font-bold leading-loose">
                .org
                <span class="ml-2 text-[14] align-bottom text-sm font-light">
                  Rs.1,799
                  <Script
                    strategy="beforeInteractive"
                    type="text/javascript"
                    src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.org&type=register&regperiod=1&format=1"
                  ></Script>
                </span>
              </p>
            </div>
            <div>
              <p class="text-[17] font-bold leading-loose">
                .xyz
                <span class="ml-2 text-[14] align-bottom text-sm font-light">
                  Rs.249
                  <Script
                    strategy="beforeInteractive"
                    type="text/javascript"
                    src="https://myaccount.nestwebhost.com/feeds/domainprice.php?tld=.xyz&type=register&regperiod=1&format=1"
                  ></Script>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
