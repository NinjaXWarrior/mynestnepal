"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";

const domainPricing = {
  xyz: {
    original: 400,
    discounted: 300,
    image: "/images/optimized/domains/xyz.png",
  },
  net: {
    original: 2299,
    discounted: 2099,
    image: "/images/optimized/domains/net.png",
  },
  com: {
    original: 1899,
    discounted: 1799,
    image: "/images/optimized/domains/com.svg",
  },
  in: {
    original: 1499,
    discounted: 1199,
    image: "/images/optimized/domains/in.svg",
  },
  biz: {
    original: 999,
    discounted: 799,
    image: "/images/optimized/domains/biz.svg",
  },
  org: {
    original: 2000,
    discounted: 1799,
    image: "/images/optimized/domains/org.webp",
  },
  info: {
    original: 999,
    discounted: 799,
    image: "/images/optimized/domains/info.avif",
  },
  me: {
    original: 1499,
    discounted: 1275,
    image: "/images/optimized/domains/me.avif",
  },
};

const calculateSavings = (original, discounted) => {
  const savings = original - discounted;
  const percentage = Math.round((savings / original) * 100);
  return percentage;
};
function NewDomainNames() {
  return (
    <div className="container my-12">
      <div className="">
        <div className="bg-[#F4F5F7] py-12 rounded-2xl sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-10 gap-8">
            <div className="lg:col-span-4 flex flex-col lg:px-0 px-4">
              <h2
                className={
                  "text-[22px] sm:text-4xl lg:text-[40px] font-[700] sm:leading-[44px] md:leading-[48px] text-[#242424] text-start max-w-[412px] " +
                  montserratfont
                }
              >
                Domain Names – Register, Renew & Transfer !
              </h2>
              <h3
                className={
                  "font-[400] text-base md:text-lg leading-7 text-start text-[#707070] mt-2 sm:mt-4 " +
                  poppinsfont
                }
              >
                Start Your Website & Flourish Your Business Online with the Best
                Domain Registrar in Nepal
              </h3>
            </div>
            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300 w-full">
              <div className="w-full">
                <Image
                  src={domainPricing.xyz.image}
                  alt="xyz domain"
                  width={73}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex items-center gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.xyz.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.xyz.original,
                        domainPricing.xyz.discounted
                      )}
                      %
                    </p>
                  </div>

                  <div className="flex items-center my-2">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.xyz.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    aria-label="Add domain to cart"
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    aria-label="Add domain to cart"
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                    variant="pricing"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2 " +
                      dmsansfont
                    }
                  >
                    Renews at <span className="font-[700]">Rs.1999/year</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="w-full">
                <Image
                  src={domainPricing.net.image}
                  alt="net domain"
                  width={75}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex items-center gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.net.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.net.original,
                        domainPricing.net.discounted
                      )}
                      %
                    </p>
                  </div>
                  <div className="flex items-center my-3">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.net.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    variant="pricing"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2  " +
                      dmsansfont
                    }
                  >
                    Renews at{" "}
                    <span className="font-[700]">
                      Rs.{domainPricing.net.discounted}/year
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-4 flex flex-col justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="absolute -top-3 left-8 bg-[#EEFFF1] text-[#54813E] py-1 px-3 rounded-lg">
                <p className={"font-[600] text-base " + montserratfont}>
                  Recommended
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="flex items-center md:justify-center">
                  <Image
                    src={domainPricing.com.image}
                    alt="com domain"
                    width={172}
                    height={50}
                    className="mb-4"
                  />
                </div>
                <div className="flex items-center justify-center w-full">
                  <div className="w-full">
                    <div className="flex items-center gap-3">
                      <p
                        className={
                          "text-lg line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                          dmsansfont
                        }
                      >
                        Rs. {domainPricing.com.original}/ yr
                      </p>
                      <p
                        className={
                          "bg-[#D5E7FF] font-[600] text-base w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                          montserratfont
                        }
                      >
                        Save{" "}
                        {calculateSavings(
                          domainPricing.com.original,
                          domainPricing.com.discounted
                        )}
                        %
                      </p>
                    </div>

                    <div className="flex items-center my-3">
                      <span className="font-[700] text-[20px] leading-5 pt-2">
                        &#x930;&#x941;.
                      </span>
                      <p
                        className={
                          "text-4xl leading-[48px] font-[700] " + dmsansfont
                        }
                      >
                        {domainPricing.com.discounted}
                      </p>
                      <span
                        className={
                          "font-[400] text-base leading-7 text-[#242424] " +
                          dmsansfont
                        }
                      >
                        /yr
                      </span>
                    </div>
                    {/* <Link
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                      aria-label="Add domain to cart"
                      className={
                        "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white lg:text-nowrap font-medium text-lg py-2.5 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                        dmsansfont
                      }
                    >
                      <span>Add to cart</span>
                    </Link> */}
                    <Button
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                      aria-label="Add domain to cart"
                      variant="pricing"
                      className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                    >
                      Add to cart
                    </Button>
                    <p
                      className={
                        "text-center md:text-left text-[#707070] font-[500] text-[16px] leading-6 mt-4  " +
                        dmsansfont
                      }
                    >
                      Renews at{" "}
                      <span className="font-[700]">
                        Rs.{domainPricing.com.discounted}/year
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="w-full">
                <Image
                  src={domainPricing.in.image}
                  alt="in domain"
                  width={41}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.in.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.in.original,
                        domainPricing.in.discounted
                      )}
                      %
                    </p>
                  </div>

                  <div className="flex items-center my-3">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.in.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    variant="pricing"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2 " +
                      dmsansfont
                    }
                  >
                    Renews at{" "}
                    <span className="font-[700]">
                      Rs.{domainPricing.in.discounted}/year
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="w-full">
                <Image
                  src={domainPricing.biz.image}
                  alt="biz domain"
                  width={78}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.biz.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.biz.original,
                        domainPricing.biz.discounted
                      )}
                      %
                    </p>
                  </div>
                  <div className="flex items-center my-3">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.biz.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    variant="pricing"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2  " +
                      dmsansfont
                    }
                  >
                    Renews at <span className="font-[700]">Rs.2250/year</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="relative bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-4 flex flex-col justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="absolute -top-3 left-8 bg-[#EEFFF1] text-[#54813E] py-1 px-3 rounded-lg">
                <p className={"font-[600] text-base " + montserratfont}>
                  Recommended
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="flex items-center md:justify-center">
                  <Image
                    src={domainPricing.org.image}
                    alt="org domain"
                    width={114}
                    height={50}
                    className="mb-4"
                  />
                </div>
                <div className="flex items-center justify-center w-full ">
                  <div className="w-full">
                    <div className="flex items-center gap-3">
                      <p
                        className={
                          "text-lg line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                          dmsansfont
                        }
                      >
                        Rs. {domainPricing.org.original}/ yr
                      </p>
                      <p
                        className={
                          "bg-[#D5E7FF] font-[600] text-base w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                          montserratfont
                        }
                      >
                        Save{" "}
                        {calculateSavings(
                          domainPricing.org.original,
                          domainPricing.org.discounted
                        )}
                        %
                      </p>
                    </div>
                    <div className="flex items-center my-3">
                      <span className="font-[700] text-[20px] leading-5 pt-1">
                        &#x930;&#x941;.
                      </span>
                      <p
                        className={
                          "text-4xl leading-[48px] font-[700] " + dmsansfont
                        }
                      >
                        {domainPricing.org.discounted}
                      </p>
                      <span
                        className={
                          "font-[400] text-base leading-7 text-[#242424] " +
                          dmsansfont
                        }
                      >
                        /yr
                      </span>
                    </div>
                    {/* <Link
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                      aria-label="Add domain to cart"
                      className={
                        "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white lg:text-nowrap font-medium text-lg py-2.5 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                        dmsansfont
                      }
                    >
                      <span>Add to cart</span>
                    </Link> */}
                    <Button
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                      aria-label="Add domain to cart"
                      variant="pricing"
                      className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                    >
                      Add to cart
                    </Button>
                    <p
                      className={
                        "text-center md:text-left  text-[#707070] font-[500] text-base leading-6 mt-4 " +
                        dmsansfont
                      }
                    >
                      Renews at{" "}
                      <span className="font-[700]">
                        Rs.{domainPricing.org.discounted}/year
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="w-full">
                <Image
                  src={domainPricing.info.image}
                  alt="info domain"
                  width={84}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.info.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.info.original,
                        domainPricing.info.discounted
                      )}
                      %
                    </p>
                  </div>
                  <div className="flex items-center my-3">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.info.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    variant="pricing"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2 " +
                      dmsansfont
                    }
                  >
                    Renews at <span className="font-[700]">Rs.3500/year</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white shadow-[0px_4px_12px_0px_#0000000A] lg:col-span-3 flex flex-col items-center justify-center rounded-2xl px-6 py-3 hover:-translate-y-2 transition-all ease-in-out duration-300">
              <div className="w-full">
                <Image
                  src={domainPricing.me.image}
                  alt="com domain"
                  width={45}
                  height={50}
                  className="mb-3"
                />
                <div className="">
                  <div className="flex gap-3">
                    <p
                      className={
                        "text-sm line-through text-[#707070] leading-6 tracking-wide font-[500] " +
                        dmsansfont
                      }
                    >
                      Rs. {domainPricing.me.original}/ yr
                    </p>
                    <p
                      className={
                        "bg-[#D5E7FF] font-[600] text-xs w-fit px-2 py-1 text-[#4A8CDA] rounded-md " +
                        montserratfont
                      }
                    >
                      Save{" "}
                      {calculateSavings(
                        domainPricing.me.original,
                        domainPricing.me.discounted
                      )}
                      %
                    </p>
                  </div>

                  <div className="flex items-center my-3">
                    <span className="font-[700] text-[20px] leading-5 pt-1">
                      &#x930;&#x941;.
                    </span>
                    <p
                      className={
                        "text-[30px] leading-[48px] font-[700] " + dmsansfont
                      }
                    >
                      {domainPricing.me.discounted}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  {/* <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#4698FE] to-[#4B83F1]  text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link> */}
                  <Button
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    aria-label="Add domain to cart"
                    variant="pricing"
                    className="bg-gradient-to-r from-[#4698FE] to-[#4B83F1] text-white"
                  >
                    Add to cart
                  </Button>
                  <p
                    className={
                      "text-center text-[#707070] font-[500] text-xs leading-6 mt-2 " +
                      dmsansfont
                    }
                  >
                    Renews at <span className="font-[700]">Rs.2,499/year</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewDomainNames;
